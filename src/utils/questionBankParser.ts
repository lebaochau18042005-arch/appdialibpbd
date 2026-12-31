/**
 * questionBankParser.ts
 * Bộ phân tích ngân hàng câu hỏi Địa lí (Word .docx / HTML / Text / PDF text)
 * Hỗ trợ đầy đủ:
 *  - Phân loại theo Bài học chuẩn SGK Kết nối tri thức với cuộc sống (tự nhận diện hoặc theo bài giáo viên chọn)
 *  - Phân loại tự động 3 dạng thức chuẩn CT GDPT 2018:
 *      + Phần I: Trắc nghiệm nhiều lựa chọn (multiple_choice)
 *      + Phần II: Trắc nghiệm Đúng/Sai (true_false - cả dạng bảng Word lẫn dạng đoạn văn a/b/c/d)
 *      + Phần III: Trả lời ngắn (short_answer - tự tách đáp số & đơn vị)
 *  - Giữ nguyên bảng số liệu (chuyển thành Markdown table trong context) và hình ảnh nhúng (imageUrl)
 *  - Tự động ghép đáp án & lời giải chi tiết từ: file đáp án riêng, bảng đáp án cuối file, đáp án nội tuyến, hoặc gạch chân/in đậm trong Word.
 */

import { Question, QuestionType, MultipleChoiceQuestion, TrueFalseQuestion, ShortAnswerQuestion } from '../types';
import { KNTT_PARTS, KNTT_LESSONS, remapQuestionToKNTT } from './knttCurriculum';

export interface ParseBankOptions {
  /** 'auto' để tự nhận diện theo tiêu đề trong file, hoặc tên bài học chuẩn trong KNTT_LESSONS */
  defaultLesson: string;
  /** 'auto' để tự nhận diện cả 3 dạng thức, hoặc ép toàn bộ file về 1 dạng thức cụ thể */
  defaultFormat: 'auto' | QuestionType;
  /** File đáp án riêng (HTML từ mammoth hoặc text thuần) - tùy chọn */
  answerHtml?: string;
  answerText?: string;
  /** Tiền tố ID để đảm bảo không trùng lặp */
  idPrefix?: string;
}

export interface ParsedBankResult {
  questions: Question[];
  warnings: string[];
  stats: {
    total: number;
    multiple_choice: number;
    true_false: number;
    short_answer: number;
    byLesson: Record<string, number>;
    matchedAnswers: number;
    missingAnswers: number;
  };
}

// ── Lesson / Topic helpers ───────────────────────────────────────────────────

export function getTopicForLesson(lesson: string): string {
  if (!lesson) return 'Địa lí tự nhiên';
  if (lesson.includes('Đông Nam Á')) return 'Khu vực Đông Nam Á (Lớp 11)';
  for (const part of KNTT_PARTS) {
    if (part.lessons.includes(lesson)) {
      if (part.id === 'part_1') return 'Địa lí tự nhiên';
      if (part.id === 'part_2') return 'Địa lí dân cư';
      if (part.id === 'part_3') return 'Địa lí các ngành kinh tế';
      if (part.id === 'part_4') return 'Địa lí các vùng kinh tế - xã hội';
      if (part.id === 'part_5') return 'Địa lí các vùng kinh tế - xã hội';
    }
  }
  return 'Địa lí tự nhiên';
}

function normalizeVietnamese(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Nhận diện tiêu đề bài học từ 1 dòng văn bản (vd: "BÀI 1. VỊ TRÍ ĐỊA LÍ...", "Bài 7: Dân số", "THIÊN TAI VÀ CÁC BIỆN PHÁP PHÒNG TRÁNH")
 */
export function matchLessonHeading(line: string): string | null {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 160) return null;

  // Bỏ qua dòng liệt kê nhiều bài cùng lúc (vd: "BÀI 1, BÀI 2, BÀI 3, BÀI 5 VÀ THIÊN TAI")
  if (/bài\s+\d+\s*,\s*bài\s+\d+/i.test(trimmed)) return null;

  // Khớp theo số bài: "BÀI 12. ..." hoặc "Bài 12: ..." hoặc "Bài 12 - ..."
  const numMatch = trimmed.match(/^(?:chương\s+\d+\s*[-:.]?\s*)?bài\s+(\d{1,2})\s*(?:[.:–—-]|$)/i);
  if (numMatch) {
    const num = parseInt(numMatch[1], 10);
    const exact = KNTT_LESSONS.find(l => l.startsWith(`Bài ${num}:`));
    if (exact) return exact;
  }

  // Khớp chuyên đề Thiên tai -> Bài 5
  const norm = normalizeVietnamese(trimmed);
  if (
    /^thien tai\b/.test(norm) ||
    /^(?:chuyen de\s*)?thien tai va (?:cac )?bien phap phong tranh/.test(norm)
  ) {
    return 'Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường';
  }

  // Khớp Đông Nam Á (Địa lí 11)
  if (/^(?:chuyen de\s*|khu vuc\s*)?dong nam a\b/.test(norm)) {
    return 'Khu vực Đông Nam Á (Địa lí 11 - Kết nối tri thức)';
  }

  return null;
}

/**
 * Nhận diện tiêu đề dạng thức câu hỏi:
 *  - "I. Trắc nghiệm nhiều lựa chọn" / "PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn"
 *  - "II. Trắc nghiệm Đúng/Sai" / "PHẦN II. Câu trắc nghiệm đúng sai"
 *  - "III. Trả lời ngắn" / "PHẦN III. Câu trắc nghiệm yêu cầu trả lời ngắn"
 */
export function matchFormatHeading(line: string): QuestionType | null {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 140) return null;
  const lower = trimmed.toLowerCase();

  // Tránh nhầm dòng câu hỏi bắt đầu bằng "Câu 1..."
  if (/^câu\s+\d+/i.test(trimmed)) return null;

  const isHeaderLike = /^(?:phần\s+)?(?:[ivx1-3]+)\s*[.:–—-]/i.test(trimmed) ||
    /^(?:trắc nghiệm|dạng\s*\d|phần\s+)/i.test(trimmed);

  if (!isHeaderLike) return null;

  if (
    lower.includes('đúng/sai') ||
    lower.includes('đúng - sai') ||
    lower.includes('đúng sai') ||
    /^(?:phần\s*)?(?:ii|2)\s*[.:]/i.test(trimmed) && (lower.includes('đúng') || lower.includes('sai') || lower.includes('mệnh đề'))
  ) {
    return 'true_false';
  }

  if (
    lower.includes('trả lời ngắn') ||
    lower.includes('điền khuyết') ||
    lower.includes('tự luận ngắn') ||
    /^(?:phần\s*)?(?:iii|3)\s*[.:]/i.test(trimmed) && (lower.includes('ngắn') || lower.includes('điền'))
  ) {
    return 'short_answer';
  }

  if (
    lower.includes('nhiều lựa chọn') ||
    lower.includes('nhiều phương án') ||
    lower.includes('khách quan') ||
    lower.includes('trắc nghiệm 4') ||
    /^(?:phần\s*)?(?:i|1)\s*[.:]/i.test(trimmed) && lower.includes('trắc nghiệm')
  ) {
    return 'multiple_choice';
  }

  return null;
}

// ── HTML / Entity utilities ──────────────────────────────────────────────────

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripTags(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(?:p|div|li|h[1-6]|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
  )
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .trim();
}

function htmlTableToMarkdown(tableHtml: string): string {
  const rowMatches = tableHtml.match(/<tr[\s\S]*?<\/tr>/gi) || [];
  const rows: string[][] = [];
  for (const rowHtml of rowMatches) {
    const cellMatches = rowHtml.match(/<(?:th|td)[\s\S]*?<\/(?:th|td)>/gi) || [];
    const cells = cellMatches.map(cell =>
      decodeHtmlEntities(cell.replace(/<[^>]+>/g, ''))
        .replace(/\s+/g, ' ')
        .trim() || ' '
    );
    if (cells.length > 0) rows.push(cells);
  }
  if (rows.length < 2) return '';
  const colCount = Math.max(...rows.map(r => r.length));
  const padded = rows.map(row => {
    const copy = [...row];
    while (copy.length < colCount) copy.push(' ');
    return copy;
  });
  const header = `| ${padded[0].join(' | ')} |`;
  const separator = `| ${Array(colCount).fill('---').join(' | ')} |`;
  const body = padded.slice(1).map(row => `| ${row.join(' | ')} |`);
  return [header, separator, ...body].join('\n');
}

function isTrueFalseTable(tableHtml: string): boolean {
  const plain = stripTags(tableHtml).toLowerCase();
  const hasHeader = (plain.includes('nhận định') || plain.includes('phát biểu') || plain.includes('mệnh đề') || plain.includes('nội dung')) &&
    (plain.includes('đúng') && plain.includes('sai'));
  if (hasHeader) return true;
  // Hoặc bảng có các dòng bắt đầu bằng a), b), c), d)
  const rows = tableHtml.match(/<tr[\s\S]*?<\/tr>/gi) || [];
  const abcdRows = rows.filter(r => /^\s*[a-d]\s*[).]/i.test(stripTags(r)));
  return abcdRows.length >= 3;
}

function extractTfTableStatements(tableHtml: string): Array<{ text: string; isTrue: boolean | null }> {
  const rows = tableHtml.match(/<tr[\s\S]*?<\/tr>/gi) || [];
  const result: Array<{ text: string; isTrue: boolean | null }> = [];

  for (const rowHtml of rows) {
    const cells = (rowHtml.match(/<(?:th|td)[\s\S]*?<\/(?:th|td)>/gi) || []).map(c =>
      decodeHtmlEntities(c.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
    );
    if (cells.length === 0) continue;

    // Bỏ qua dòng tiêu đề ("Nhận định | Đúng | Sai")
    const firstLower = cells[0].toLowerCase();
    if (
      firstLower === 'nhận định' ||
      firstLower === 'phát biểu' ||
      firstLower === 'mệnh đề' ||
      firstLower === 'nội dung' ||
      firstLower === 'stt' ||
      firstLower === 'ý'
    ) {
      continue;
    }

    // Nếu cột 0 là "a)" / "a" và cột 1 là nội dung mệnh đề
    let stmtText = cells[0];
    let answerColStart = 1;
    if (/^[a-d]\s*[).]?$/i.test(cells[0]) && cells[1]) {
      stmtText = `${cells[0].replace(/[).]/g, '').toLowerCase()}) ${cells[1]}`;
      answerColStart = 2;
    }

    if (!stmtText || stmtText.length < 4) continue;

    // Kiểm tra xem có đánh dấu Đúng / Sai trong các cột sau không
    let isTrue: boolean | null = null;
    if (cells.length >= answerColStart + 2) {
      const colTrue = cells[answerColStart].toLowerCase();
      const colFalse = cells[answerColStart + 1].toLowerCase();
      if (/^[x✓✔đd1]$/.test(colTrue) && !colFalse) isTrue = true;
      else if (/^[x✓✔s0]$/.test(colFalse) && !colTrue) isTrue = false;
    } else if (cells.length === answerColStart + 1) {
      const ansCell = cells[answerColStart].toLowerCase();
      if (ansCell === 'đ' || ansCell === 'đúng' || ansCell === 'true') isTrue = true;
      else if (ansCell === 's' || ansCell === 'sai' || ansCell === 'false') isTrue = false;
    }

    // Kiểm tra marker nội tuyến cuối câu: "(Đ)" hoặc "(S)"
    const inlineMark = stmtText.match(/\s*\(\s*(Đ|S|Đúng|Sai)\s*\)\s*$/i);
    if (inlineMark) {
      const m = inlineMark[1].toLowerCase();
      isTrue = m === 'đ' || m === 'đúng';
      stmtText = stmtText.replace(/\s*\(\s*(Đ|S|Đúng|Sai)\s*\)\s*$/i, '').trim();
    }

    result.push({ text: stmtText, isTrue });
  }
  return result;
}

/**
 * Tách đáp số và đơn vị từ chuỗi đáp án ngắn (vd: "14 giờ" -> { value: "14", unit: "giờ" }, "90,1%" -> { value: "90,1", unit: "%" }, "2 275 m" -> { value: "2275", unit: "m" })
 */
export function splitShortAnswerValueAndUnit(raw: string): { value: string; unit?: string } {
  const cleaned = raw.trim().replace(/^(?:[:–—]\s*|-\s+)/, '');
  if (!cleaned) return { value: '' };

  // Khớp số ở đầu chuỗi (hỗ trợ dấu âm, dấu phẩy/chấm thập phân, khoảng trắng phân cách hàng nghìn như "2 275")
  const match = cleaned.match(/^(-?\d+(?:\s+\d{3})*(?:[.,]\d+)?)\s*(.*)$/);
  if (match) {
    const value = match[1].replace(/\s+/g, '');
    const unitRaw = match[2].trim().replace(/^[()\[\]]+|[()\[\].;]+$/g, '').trim();
    return unitRaw ? { value, unit: unitRaw } : { value };
  }
  return { value: cleaned };
}

// ── Answer Key Parser (supports separate file or bottom section) ─────────────

interface ParsedAnswerBank {
  // Key = `${lessonKey}::${format}::${qNum}` OR `global::${format}::${qNum}`
  mc: Record<string, number>;
  tf: Record<string, boolean[]>;
  sa: Record<string, { value: string; unit?: string }>;
  explanations: Record<string, string>;
}

function getLessonKey(lesson: string | null): string {
  if (!lesson) return 'global';
  const m = lesson.match(/^Bài\s+(\d+):/i);
  if (m) return `b${m[1]}`;
  if (lesson.includes('Đông Nam Á')) return 'dna';
  return normalizeVietnamese(lesson).slice(0, 24);
}

function parseAnswerKeyFromHtmlOrText(html?: string, plainText?: string): ParsedAnswerBank {
  const bank: ParsedAnswerBank = { mc: {}, tf: {}, sa: {}, explanations: {} };
  if (!html && !plainText) return bank;

  // Chuyển HTML thành danh sách block (paragraph hoặc table) theo đúng thứ tự
  type Block = { kind: 'text'; text: string } | { kind: 'table'; rows: string[][] };
  const blocks: Block[] = [];

  if (html) {
    const tokenRegex = /<table[\s\S]*?<\/table>|<p[\s\S]*?<\/p>|<h[1-6][\s\S]*?<\/h[1-6]>|<li[\s\S]*?<\/li>/gi;
    let m: RegExpExecArray | null;
    while ((m = tokenRegex.exec(html)) !== null) {
      const token = m[0];
      if (/^<table/i.test(token)) {
        const rowMatches = token.match(/<tr[\s\S]*?<\/tr>/gi) || [];
        const rows: string[][] = [];
        for (const r of rowMatches) {
          const cells = (r.match(/<(?:th|td)[\s\S]*?<\/(?:th|td)>/gi) || []).map(c =>
            decodeHtmlEntities(c.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
          );
          if (cells.some(Boolean)) rows.push(cells);
        }
        if (rows.length > 0) blocks.push({ kind: 'table', rows });
      } else {
        const t = stripTags(token);
        if (t) {
          for (const line of t.split('\n').map(s => s.trim()).filter(Boolean)) {
            blocks.push({ kind: 'text', text: line });
          }
        }
      }
    }
  } else if (plainText) {
    for (const line of plainText.replace(/\r/g, '').split('\n').map(s => s.trim()).filter(Boolean)) {
      blocks.push({ kind: 'text', text: line });
    }
  }

  let currentLessonKey = 'global';
  let currentFormat: QuestionType | null = null;
  let inDetailSection = false;
  let activeDetailKey: string | null = null;

  const setMc = (lKey: string, num: number, idx: number) => {
    bank.mc[`${lKey}::${num}`] = idx;
    if (lKey === 'global' || !( `global::${num}` in bank.mc )) {
      bank.mc[`global::${num}`] = idx;
    }
  };
  const setTf = (lKey: string, num: number, arr: boolean[]) => {
    bank.tf[`${lKey}::${num}`] = arr;
    if (lKey === 'global' || !(`global::${num}` in bank.tf)) {
      bank.tf[`global::${num}`] = arr;
    }
  };
  const setSa = (lKey: string, num: number, val: { value: string; unit?: string }) => {
    bank.sa[`${lKey}::${num}`] = val;
    if (lKey === 'global' || !(`global::${num}` in bank.sa)) {
      bank.sa[`global::${num}`] = val;
    }
  };

  for (const block of blocks) {
    if (block.kind === 'text') {
      const line = block.text;
      const lower = line.toLowerCase();

      if (/^phần\s*b\b|lời giải chi tiết|hướng dẫn giải chi tiết/i.test(line)) {
        inDetailSection = true;
        activeDetailKey = null;
        continue;
      }

      // Kiểm tra dòng tiêu đề dạng "Bài 1 - Trắc nghiệm nhiều lựa chọn" / "Bài 2 - Đúng/Sai" / "Thiên tai - Trắc nghiệm..."
      const matchedLesson = matchLessonHeading(line);
      if (matchedLesson) {
        currentLessonKey = getLessonKey(matchedLesson);
        activeDetailKey = null;
      }
      if (lower.includes('trắc nghiệm nhiều lựa chọn') || lower.includes('nhiều phương án') || /^phần\s*i\b/i.test(line)) {
        currentFormat = 'multiple_choice';
        activeDetailKey = null;
        continue;
      }
      if (lower.includes('đúng/sai') || lower.includes('đúng - sai') || lower.includes('đúng sai') || /^phần\s*ii\b/i.test(line)) {
        currentFormat = 'true_false';
        activeDetailKey = null;
        continue;
      }
      if (lower.includes('trả lời ngắn') || /^phần\s*iii\b/i.test(line)) {
        currentFormat = 'short_answer';
        activeDetailKey = null;
        continue;
      }

      // Trong phần lời giải chi tiết: "Câu 1 (C): ..." hoặc "Câu 1: ..."
      if (inDetailSection) {
        const detailMatch = line.match(/^Câu\s+(\d+)\s*(?:\(([A-D])\))?\s*[:.]\s*(.*)$/i);
        if (detailMatch && currentFormat) {
          const num = parseInt(detailMatch[1], 10);
          activeDetailKey = `${currentLessonKey}::${currentFormat}::${num}`;
          const rest = detailMatch[3].trim();
          if (detailMatch[2] && currentFormat === 'multiple_choice') {
            setMc(currentLessonKey, num, 'ABCD'.indexOf(detailMatch[2].toUpperCase()));
          }
          bank.explanations[activeDetailKey] = rest;
          continue;
        }
        if (activeDetailKey) {
          bank.explanations[activeDetailKey] = (bank.explanations[activeDetailKey] ? bank.explanations[activeDetailKey] + '\n' : '') + line;
        }
        continue;
      }

      // Parse inline TF answer: "Câu 1: a-Đ, b-S, c-Đ, d-S" hoặc "1. Đ - S - Đ - S"
      const tfLineMatch = line.match(/^(?:Câu\s+)?(\d+)\s*[:.)-]?\s*(?:a\s*[-:.)]?\s*)?(Đ|S|Đúng|Sai)[\s,;/-]+(?:b\s*[-:.)]?\s*)?(Đ|S|Đúng|Sai)[\s,;/-]+(?:c\s*[-:.)]?\s*)?(Đ|S|Đúng|Sai)[\s,;/-]+(?:d\s*[-:.)]?\s*)?(Đ|S|Đúng|Sai)\b/i);
      if (tfLineMatch) {
        const num = parseInt(tfLineMatch[1], 10);
        const vals = [tfLineMatch[2], tfLineMatch[3], tfLineMatch[4], tfLineMatch[5]].map(v =>
          v.toLowerCase().startsWith('đ')
        );
        setTf(currentLessonKey, num, vals);
        continue;
      }

      // Parse inline MC answers: "1.C 2.B 3.D" hoặc "Câu 1: C"
      if (!currentFormat || currentFormat === 'multiple_choice') {
        const mcMatches = [...line.matchAll(/(?:^|[\s;,|])(?:Câu\s+)?(\d{1,3})\s*[:.\-–)]\s*([A-D])(?=$|[\s;,|.])/gi)];
        if (mcMatches.length > 0) {
          for (const mm of mcMatches) {
            setMc(currentLessonKey, parseInt(mm[1], 10), 'ABCD'.indexOf(mm[2].toUpperCase()));
          }
          continue;
        }
      }

      // Parse inline Short Answer: "Câu 1: 14 giờ" hoặc "1. 90,1%"
      if (currentFormat === 'short_answer') {
        const saLine = line.match(/^(?:Câu\s+)?(\d{1,3})\s*[:.\-–)]\s*(.+)$/i);
        if (saLine) {
          const parsed = splitShortAnswerValueAndUnit(saLine[2]);
          if (parsed.value) setSa(currentLessonKey, parseInt(saLine[1], 10), parsed);
        }
      }
    } else if (block.kind === 'table') {
      const rows = block.rows;
      if (rows.length < 2) continue;
      const headerLower = rows[0].map(c => c.toLowerCase());

      // Dạng bảng Đúng/Sai: [Câu, a, b, c, d]
      const isTfAnsTable =
        currentFormat === 'true_false' ||
        (headerLower.includes('a') && headerLower.includes('b') && headerLower.includes('c') && headerLower.includes('d'));

      if (isTfAnsTable) {
        for (let r = 1; r < rows.length; r++) {
          const row = rows[r];
          const num = parseInt(row[0].replace(/[^0-9]/g, ''), 10);
          if (isNaN(num) || row.length < 5) continue;
          const vals = row.slice(1, 5).map(v => v.trim().toLowerCase().startsWith('đ'));
          setTf(currentLessonKey, num, vals);
        }
        continue;
      }

      // Dạng bảng Trả lời ngắn: [Câu, Đáp số] hoặc [Câu, Đáp án]
      const isSaAnsTable =
        currentFormat === 'short_answer' ||
        headerLower.some(h => h.includes('đáp số') || h.includes('kết quả'));

      if (isSaAnsTable) {
        for (let r = 1; r < rows.length; r++) {
          const row = rows[r];
          // Hỗ trợ bảng 2 cột hoặc nhiều cặp cột [Câu, Đáp số, Câu, Đáp số]
          for (let c = 0; c + 1 < row.length; c += 2) {
            const num = parseInt(row[c].replace(/[^0-9]/g, ''), 10);
            const ansRaw = row[c + 1]?.trim();
            if (!isNaN(num) && ansRaw) {
              const parsed = splitShortAnswerValueAndUnit(ansRaw);
              if (parsed.value) setSa(currentLessonKey, num, parsed);
            }
          }
        }
        continue;
      }

      // Dạng bảng Trắc nghiệm nhiều lựa chọn: [Câu, ĐA, Câu, ĐA, ...]
      for (let r = 1; r < rows.length; r++) {
        const row = rows[r];
        for (let c = 0; c + 1 < row.length; c += 2) {
          const num = parseInt(row[c].replace(/[^0-9]/g, ''), 10);
          const letter = row[c + 1]?.trim().toUpperCase();
          if (!isNaN(num) && /^[A-D]$/.test(letter)) {
            setMc(currentLessonKey, num, 'ABCD'.indexOf(letter));
          }
        }
      }
    }
  }

  return bank;
}

// ── Detect highlighted/underlined/bold answer letter inside Word HTML ────────

function detectMarkedOptionIndex(rawHtml: string): number | null {
  // Tìm trường hợp A./B./C./D. được bọc bởi <u>, <strong>, <b>, hoặc màu đỏ
  const patterns = [
    /<u[^>]*>\s*(?:<(?:strong|b|span)[^>]*>\s*)*([A-D])\s*[.)]/gi,
    /<(?:strong|b)[^>]*>\s*<u[^>]*>\s*([A-D])\s*[.)]/gi,
    /<span[^>]*color\s*:\s*(?:red|#(?:ff0000|c00000|e00|d00|f00))[^>]*>\s*([A-D])\s*[.)]/gi,
  ];
  for (const re of patterns) {
    const matches = [...rawHtml.matchAll(re)];
    if (matches.length === 1) {
      return 'ABCD'.indexOf(matches[0][1].toUpperCase());
    }
  }
  return null;
}

// ── Question block parser ────────────────────────────────────────────────────

interface RawQuestionChunk {
  qNum: number;
  lesson: string | null;
  sectionFormat: QuestionType | null;
  textLines: string[];
  rawHtml: string;
  tables: string[]; // Markdown tables (data tables, non-TF)
  tfTableStatements: Array<{ text: string; isTrue: boolean | null }>;
  imageUrl?: string;
}

function extractInlineOptions(lines: string[]): {
  stem: string;
  options: string[];
  inlineAnswerIdx: number | null;
  inlineExplanation?: string;
} {
  let inlineAnswerIdx: number | null = null;
  let inlineExplanation: string | undefined;

  const filteredLines: string[] = [];
  for (const line of lines) {
    const ansMatch = line.match(/^(?:Đáp án|ĐA|Chọn)\s*[:.-]?\s*([A-D])\b/i);
    if (ansMatch) {
      inlineAnswerIdx = 'ABCD'.indexOf(ansMatch[1].toUpperCase());
      continue;
    }
    const expMatch = line.match(/^(?:Lời giải|Giải thích|Hướng dẫn(?:\s+giải)?)\s*[:.-]\s*(.+)$/i);
    if (expMatch) {
      inlineExplanation = expMatch[1].trim();
      continue;
    }
    filteredLines.push(line);
  }

  const joined = filteredLines.join('\n');

  // Tách 4 phương án A. B. C. D. (cả dạng mỗi phương án 1 dòng lẫn cùng 1 dòng)
  const optionRegex = /(?:^|\n|\s{2,})([A-D])\s*[.)]\s+/g;
  const markers: Array<{ letter: string; index: number; contentStart: number }> = [];
  let m: RegExpExecArray | null;
  while ((m = optionRegex.exec(joined)) !== null) {
    const letter = m[1].toUpperCase();
    // Bảo đảm thứ tự A -> B -> C -> D liên tiếp
    const expected = 'ABCD'[markers.length];
    if (letter === expected) {
      markers.push({
        letter,
        index: m.index,
        contentStart: m.index + m[0].length,
      });
      if (markers.length === 4) break;
    }
  }

  if (markers.length < 4) {
    // Fallback: tìm từng dòng bắt đầu bằng A. / B. / C. / D.
    const fallbackMarkers: Array<{ letter: string; index: number; contentStart: number }> = [];
    const lineOptRe = /(?:^|\s)([A-D])\.\s+/g;
    while ((m = lineOptRe.exec(joined)) !== null) {
      const letter = m[1].toUpperCase();
      const expected = 'ABCD'[fallbackMarkers.length];
      if (letter === expected) {
        fallbackMarkers.push({
          letter,
          index: m.index,
          contentStart: m.index + m[0].length,
        });
        if (fallbackMarkers.length === 4) break;
      }
    }
    if (fallbackMarkers.length === 4) {
      markers.splice(0, markers.length, ...fallbackMarkers);
    }
  }

  if (markers.length >= 2) {
    const stem = joined.slice(0, markers[0].index).trim();
    const options = markers.map((mk, idx) => {
      const end = idx + 1 < markers.length ? markers[idx + 1].index : joined.length;
      return joined.slice(mk.contentStart, end).replace(/\s+/g, ' ').trim();
    });
    while (options.length < 4) options.push('');
    return { stem, options: options.slice(0, 4), inlineAnswerIdx, inlineExplanation };
  }

  return { stem: joined.trim(), options: [], inlineAnswerIdx, inlineExplanation };
}

function extractParagraphTfStatements(lines: string[]): {
  stem: string;
  contextLines: string[];
  statements: Array<{ text: string; isTrue: boolean | null }>;
  inlineExplanation?: string;
} {
  let inlineExplanation: string | undefined;
  const statements: Array<{ text: string; isTrue: boolean | null }> = [];
  const beforeStmtLines: string[] = [];

  for (const line of lines) {
    const expMatch = line.match(/^(?:Lời giải|Giải thích|Hướng dẫn)\s*[:.-]\s*(.+)$/i);
    if (expMatch) {
      inlineExplanation = expMatch[1].trim();
      continue;
    }

    const stmtMatch = line.match(/^([a-d])\s*[).]\s+(.+)$/i);
    if (stmtMatch && statements.length < 4) {
      const letter = stmtMatch[1].toLowerCase();
      let body = stmtMatch[2].trim();
      let isTrue: boolean | null = null;
      const inlineMark = body.match(/\s*\(\s*(Đ|S|Đúng|Sai)\s*\)\s*$/i);
      if (inlineMark) {
        const mk = inlineMark[1].toLowerCase();
        isTrue = mk === 'đ' || mk === 'đúng';
        body = body.replace(/\s*\(\s*(Đ|S|Đúng|Sai)\s*\)\s*$/i, '').trim();
      }
      statements.push({ text: `${letter}) ${body}`, isTrue });
      continue;
    }

    if (statements.length === 0) {
      beforeStmtLines.push(line);
    } else if (!/^đáp án/i.test(line)) {
      // Nối dòng tiếp theo vào mệnh đề cuối cùng nếu bị xuống dòng
      statements[statements.length - 1].text += ' ' + line;
    }
  }

  // Nếu có nhiều dòng trước a), dòng đầu là câu dẫn, các dòng sau là ngữ cảnh (đoạn tư liệu)
  let stem = 'Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:';
  let contextLines: string[] = [];
  if (beforeStmtLines.length === 1) {
    if (beforeStmtLines[0].length > 140) {
      contextLines = [beforeStmtLines[0]];
    } else {
      stem = beforeStmtLines[0];
    }
  } else if (beforeStmtLines.length > 1) {
    if (/cho thông tin|đọc đoạn|dựa vào|căn cứ vào|cho bảng|cho biểu đồ/i.test(beforeStmtLines[0])) {
      stem = beforeStmtLines[0];
      contextLines = beforeStmtLines.slice(1);
    } else {
      contextLines = beforeStmtLines;
    }
  }

  return { stem, contextLines, statements, inlineExplanation };
}

// ── Main Entry Points ────────────────────────────────────────────────────────

/**
 * Phân tích file câu hỏi ở định dạng HTML (từ mammoth.convertToHtml cho .docx)
 */
export function parseQuestionBankFromHtml(html: string, options: ParseBankOptions): ParsedBankResult {
  // Tách phần ĐÁP ÁN ở cuối file (nếu giáo viên để đáp án chung 1 file)
  let questionHtml = html;
  let embeddedAnswerHtml = '';

  const answerSplitRe = /<(?:p|h[1-6])[^>]*>\s*(?:<(?:strong|b|u)[^>]*>\s*)*(?:ĐÁP ÁN|BẢNG ĐÁP ÁN|HƯỚNG DẪN CHẤM|PHẦN\s*ĐÁP ÁN)(?:\s+VÀ\s+LỜI GIẢI|\s+CHI TIẾT|\s+NHANH)?\b/i;
  const splitMatch = answerSplitRe.exec(html);
  if (splitMatch && splitMatch.index > html.length * 0.25) {
    questionHtml = html.slice(0, splitMatch.index);
    embeddedAnswerHtml = html.slice(splitMatch.index);
  }

  const answerBank = parseAnswerKeyFromHtmlOrText(
    options.answerHtml || embeddedAnswerHtml || undefined,
    options.answerText
  );

  // Duyệt từng block phần tử trong questionHtml: table, p, h1-h6, li
  const tokenRegex = /<table[\s\S]*?<\/table>|<p[\s\S]*?<\/p>|<h[1-6][\s\S]*?<\/h[1-6]>|<li[\s\S]*?<\/li>/gi;
  const chunks: RawQuestionChunk[] = [];

  let currentLesson: string | null = options.defaultLesson === 'auto' ? null : options.defaultLesson;
  let currentFormat: QuestionType | null = options.defaultFormat === 'auto' ? null : options.defaultFormat;
  let currentChunk: RawQuestionChunk | null = null;

  const pushChunk = () => {
    if (currentChunk) {
      chunks.push(currentChunk);
      currentChunk = null;
    }
  };

  let m: RegExpExecArray | null;
  while ((m = tokenRegex.exec(questionHtml)) !== null) {
    const token = m[0];

    if (/^<table/i.test(token)) {
      if (currentChunk) {
        if (isTrueFalseTable(token)) {
          const stmts = extractTfTableStatements(token);
          if (stmts.length > 0) {
            currentChunk.tfTableStatements.push(...stmts);
          }
        } else {
          const md = htmlTableToMarkdown(token);
          if (md) currentChunk.tables.push(md);
        }
        currentChunk.rawHtml += '\n' + token;
      }
      continue;
    }

    // Kiểm tra ảnh nhúng trong đoạn <p>
    const imgMatch = token.match(/<img[^>]+src=["']([^"']+)["']/i);
    const imgSrc = imgMatch ? imgMatch[1] : undefined;

    const text = stripTags(token);
    if (!text && imgSrc && currentChunk) {
      if (!currentChunk.imageUrl) currentChunk.imageUrl = imgSrc;
      continue;
    }
    if (!text) continue;

    // Kiểm tra tiêu đề Bài học (chỉ đổi khi chế độ defaultLesson === 'auto')
    const detectedLesson = matchLessonHeading(text);
    if (detectedLesson) {
      pushChunk();
      if (options.defaultLesson === 'auto') {
        currentLesson = detectedLesson;
      }
      continue;
    }

    // Kiểm tra tiêu đề Dạng thức (chỉ đổi khi chế độ defaultFormat === 'auto')
    const detectedFormat = matchFormatHeading(text);
    if (detectedFormat) {
      pushChunk();
      if (options.defaultFormat === 'auto') {
        currentFormat = detectedFormat;
      }
      continue;
    }

    // Kiểm tra bắt đầu 1 câu hỏi mới: "Câu 1." / "Câu 1:"
    const qStartMatch = text.match(/^Câu\s+(\d{1,3})\s*[.:–—-]\s*([\s\S]*)$/i);
    if (qStartMatch) {
      pushChunk();
      const qNum = parseInt(qStartMatch[1], 10);
      const restLines = qStartMatch[2]
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);
      currentChunk = {
        qNum,
        lesson: currentLesson,
        sectionFormat: currentFormat,
        textLines: restLines,
        rawHtml: token,
        tables: [],
        tfTableStatements: [],
        imageUrl: imgSrc,
      };
      continue;
    }

    // Nội dung tiếp theo của câu hỏi hiện tại
    if (currentChunk) {
      if (imgSrc && !currentChunk.imageUrl) {
        currentChunk.imageUrl = imgSrc;
      }
      const subLines = text.split('\n').map(s => s.trim()).filter(Boolean);
      currentChunk.textLines.push(...subLines);
      currentChunk.rawHtml += '\n' + token;
    }
  }
  pushChunk();

  return buildQuestionsFromChunks(chunks, answerBank, options);
}

/**
 * Phân tích file câu hỏi ở định dạng văn bản thuần (từ .txt hoặc text trích xuất từ PDF)
 */
export function parseQuestionBankFromText(text: string, options: ParseBankOptions): ParsedBankResult {
  const normalized = text.replace(/\r/g, '');
  let questionText = normalized;
  let embeddedAnswerText = '';

  const answerSplitRe = /\n\s*(?:ĐÁP ÁN|BẢNG ĐÁP ÁN|HƯỚNG DẪN CHẤM|PHẦN\s*ĐÁP ÁN)\b/i;
  const splitMatch = answerSplitRe.exec(normalized);
  if (splitMatch && splitMatch.index > normalized.length * 0.25) {
    questionText = normalized.slice(0, splitMatch.index);
    embeddedAnswerText = normalized.slice(splitMatch.index);
  }

  const answerBank = parseAnswerKeyFromHtmlOrText(
    options.answerHtml,
    options.answerText || embeddedAnswerText || undefined
  );

  const lines = questionText.split('\n').map(l => l.trim()).filter(Boolean);
  const chunks: RawQuestionChunk[] = [];

  let currentLesson: string | null = options.defaultLesson === 'auto' ? null : options.defaultLesson;
  let currentFormat: QuestionType | null = options.defaultFormat === 'auto' ? null : options.defaultFormat;
  let currentChunk: RawQuestionChunk | null = null;

  const pushChunk = () => {
    if (currentChunk) {
      chunks.push(currentChunk);
      currentChunk = null;
    }
  };

  for (const line of lines) {
    const detectedLesson = matchLessonHeading(line);
    if (detectedLesson) {
      pushChunk();
      if (options.defaultLesson === 'auto') currentLesson = detectedLesson;
      continue;
    }

    const detectedFormat = matchFormatHeading(line);
    if (detectedFormat) {
      pushChunk();
      if (options.defaultFormat === 'auto') currentFormat = detectedFormat;
      continue;
    }

    const qStartMatch = line.match(/^Câu\s+(\d{1,3})\s*[.:–—-]\s*(.*)$/i);
    if (qStartMatch) {
      pushChunk();
      const qNum = parseInt(qStartMatch[1], 10);
      const rest = qStartMatch[2].trim();
      currentChunk = {
        qNum,
        lesson: currentLesson,
        sectionFormat: currentFormat,
        textLines: rest ? [rest] : [],
        rawHtml: line,
        tables: [],
        tfTableStatements: [],
      };
      continue;
    }

    if (currentChunk) {
      // Nếu là dòng bảng Markdown (| ... |)
      if (line.startsWith('|') && line.endsWith('|')) {
        if (currentChunk.tables.length === 0) currentChunk.tables.push(line);
        else currentChunk.tables[currentChunk.tables.length - 1] += '\n' + line;
      } else {
        currentChunk.textLines.push(line);
      }
    }
  }
  pushChunk();

  return buildQuestionsFromChunks(chunks, answerBank, options);
}

// ── Assemble final Question[] ────────────────────────────────────────────────

function buildQuestionsFromChunks(
  chunks: RawQuestionChunk[],
  answerBank: ParsedAnswerBank,
  options: ParseBankOptions
): ParsedBankResult {
  const prefix = options.idPrefix || `custom_${Date.now()}`;
  const questions: Question[] = [];
  const warnings: string[] = [];
  const byLesson: Record<string, number> = {};
  let matchedAnswers = 0;
  let missingAnswers = 0;

  chunks.forEach((chunk, idx) => {
    // 1. Xác định dạng thức của câu
    let qType: QuestionType;
    if (options.defaultFormat !== 'auto') {
      qType = options.defaultFormat;
    } else if (chunk.sectionFormat) {
      qType = chunk.sectionFormat;
    } else if (chunk.tfTableStatements.length >= 2) {
      qType = 'true_false';
    } else {
      const joined = chunk.textLines.join('\n');
      const hasABCD = /(?:^|\s)A\s*[.)]\s+/.test(joined) && /(?:^|\s)B\s*[.)]\s+/.test(joined) && /(?:^|\s)C\s*[.)]\s+/.test(joined);
      const hasAbcdLower = /^a\s*[).]\s+/im.test(joined) && /^b\s*[).]\s+/im.test(joined) && /^c\s*[).]\s+/im.test(joined);
      if (hasABCD) qType = 'multiple_choice';
      else if (hasAbcdLower) qType = 'true_false';
      else qType = 'short_answer';
    }

    // 2. Xác định bài học & chủ đề
    let lesson = chunk.lesson || (options.defaultLesson !== 'auto' ? options.defaultLesson : '');
    let topic = lesson ? getTopicForLesson(lesson) : '';

    if (!lesson) {
      const probe: Question = {
        id: 'probe',
        type: 'multiple_choice',
        text: chunk.textLines.join(' '),
        options: ['', '', '', ''],
        correctAnswerIndex: 0,
        topic: '',
      };
      const mapped = remapQuestionToKNTT(probe);
      lesson = mapped.lesson;
      topic = mapped.topic;
    }

    const lKey = getLessonKey(lesson);
    const id = `${prefix}_${lKey}_${qType === 'multiple_choice' ? 'mc' : qType === 'true_false' ? 'tf' : 'sa'}_${chunk.qNum}_${idx + 1}`;
    const bankExplanation =
      answerBank.explanations[`${lKey}::${qType}::${chunk.qNum}`] ||
      answerBank.explanations[`global::${qType}::${chunk.qNum}`];

    const tableContext = chunk.tables.length > 0 ? chunk.tables.join('\n\n') : undefined;

    // 3. Tạo đối tượng câu hỏi theo từng dạng thức
    if (qType === 'multiple_choice') {
      const { stem, options: opts, inlineAnswerIdx, inlineExplanation } = extractInlineOptions(chunk.textLines);
      if (!stem || opts.filter(Boolean).length < 2) {
        warnings.push(`Câu ${chunk.qNum} (${lesson.slice(0, 20)}...): không đủ phương án A/B/C/D, đã bỏ qua.`);
        return;
      }

      const markedIdx = detectMarkedOptionIndex(chunk.rawHtml);
      const bankIdx =
        answerBank.mc[`${lKey}::${chunk.qNum}`] !== undefined
          ? answerBank.mc[`${lKey}::${chunk.qNum}`]
          : answerBank.mc[`global::${chunk.qNum}`];

      let correctAnswerIndex = 0;
      if (bankIdx !== undefined) {
        correctAnswerIndex = bankIdx;
        matchedAnswers++;
      } else if (inlineAnswerIdx !== null) {
        correctAnswerIndex = inlineAnswerIdx;
        matchedAnswers++;
      } else if (markedIdx !== null) {
        correctAnswerIndex = markedIdx;
        matchedAnswers++;
      } else {
        missingAnswers++;
      }

      const q: MultipleChoiceQuestion = {
        id,
        type: 'multiple_choice',
        text: stem,
        options: opts,
        correctAnswerIndex,
        topic,
        lesson,
        cognitiveLevel: 'Nhận biết',
        ...(tableContext ? { context: tableContext } : {}),
        ...(chunk.imageUrl ? { imageUrl: chunk.imageUrl } : {}),
        ...(inlineExplanation || bankExplanation ? { explanation: inlineExplanation || bankExplanation } : {}),
      };
      questions.push(q);
      byLesson[lesson] = (byLesson[lesson] || 0) + 1;
      return;
    }

    if (qType === 'true_false') {
      let stem = 'Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:';
      let contextText = '';
      let rawStatements: Array<{ text: string; isTrue: boolean | null }> = [];
      let inlineExplanation: string | undefined;

      if (chunk.tfTableStatements.length > 0) {
        rawStatements = chunk.tfTableStatements.slice(0, 4);
        const nonEmptyLines = chunk.textLines.filter(l => !/^nhận định$/i.test(l));
        if (nonEmptyLines.length > 0) {
          contextText = nonEmptyLines.join('\n');
        }
      } else {
        const parsed = extractParagraphTfStatements(chunk.textLines);
        stem = parsed.stem;
        contextText = parsed.contextLines.join('\n');
        rawStatements = parsed.statements;
        inlineExplanation = parsed.inlineExplanation;
      }

      if (rawStatements.length === 0) {
        warnings.push(`Câu ${chunk.qNum} Đúng/Sai (${lesson.slice(0, 20)}...): không tìm thấy mệnh đề a/b/c/d, đã bỏ qua.`);
        return;
      }

      const bankTf = answerBank.tf[`${lKey}::${chunk.qNum}`] || answerBank.tf[`global::${chunk.qNum}`];
      const hasInlineAll = rawStatements.every(s => s.isTrue !== null);
      if (bankTf || hasInlineAll) matchedAnswers++;
      else missingAnswers++;

      const combinedContext = [contextText, tableContext].filter(Boolean).join('\n\n') || undefined;

      const q: TrueFalseQuestion = {
        id,
        type: 'true_false',
        text: stem,
        statements: rawStatements.map((s, sIdx) => ({
          id: `${id}_${['a', 'b', 'c', 'd'][sIdx] || sIdx + 1}`,
          text: s.text,
          isTrue: bankTf ? Boolean(bankTf[sIdx]) : (s.isTrue ?? true),
        })),
        topic,
        lesson,
        cognitiveLevel: 'Thông hiểu',
        ...(combinedContext ? { context: combinedContext } : {}),
        ...(chunk.imageUrl ? { imageUrl: chunk.imageUrl } : {}),
        ...(inlineExplanation || bankExplanation ? { explanation: inlineExplanation || bankExplanation } : {}),
      };
      questions.push(q);
      byLesson[lesson] = (byLesson[lesson] || 0) + 1;
      return;
    }

    // Short answer
    let inlineSaVal = '';
    let inlineSaUnit: string | undefined;
    let inlineExplanation: string | undefined;
    const cleanTextLines: string[] = [];

    for (const line of chunk.textLines) {
      const saInline = line.match(/^(?:Đáp số|Đáp án|ĐA|Kết quả)\s*[:.-]\s*(.+)$/i);
      if (saInline) {
        const parsed = splitShortAnswerValueAndUnit(saInline[1]);
        inlineSaVal = parsed.value;
        inlineSaUnit = parsed.unit;
        continue;
      }
      const expMatch = line.match(/^(?:Lời giải|Giải thích|Hướng dẫn)\s*[:.-]\s*(.+)$/i);
      if (expMatch) {
        inlineExplanation = expMatch[1].trim();
        continue;
      }
      cleanTextLines.push(line);
    }

    const stem = cleanTextLines.join('\n').trim();
    if (!stem) return;

    const bankSa = answerBank.sa[`${lKey}::${chunk.qNum}`] || answerBank.sa[`global::${chunk.qNum}`];
    let correctAnswer = '';
    let unit: string | undefined;

    if (bankSa && bankSa.value) {
      correctAnswer = bankSa.value;
      unit = bankSa.unit;
      matchedAnswers++;
    } else if (inlineSaVal) {
      correctAnswer = inlineSaVal;
      unit = inlineSaUnit;
      matchedAnswers++;
    } else {
      missingAnswers++;
    }

    const q: ShortAnswerQuestion = {
      id,
      type: 'short_answer',
      text: stem,
      correctAnswer,
      ...(unit ? { unit } : {}),
      topic,
      lesson,
      cognitiveLevel: 'Vận dụng',
      ...(tableContext ? { context: tableContext } : {}),
      ...(chunk.imageUrl ? { imageUrl: chunk.imageUrl } : {}),
      ...(inlineExplanation || bankExplanation ? { explanation: inlineExplanation || bankExplanation } : {}),
    };
    questions.push(q);
    byLesson[lesson] = (byLesson[lesson] || 0) + 1;
  });

  if (missingAnswers > 0) {
    warnings.push(
      `Có ${missingAnswers} câu chưa nhận diện được đáp án tự động — thầy/cô có thể tải kèm File đáp án hoặc chọn đáp án trực tiếp ở khung xem trước bên dưới.`
    );
  }

  return {
    questions,
    warnings,
    stats: {
      total: questions.length,
      multiple_choice: questions.filter(q => q.type === 'multiple_choice').length,
      true_false: questions.filter(q => q.type === 'true_false').length,
      short_answer: questions.filter(q => q.type === 'short_answer').length,
      byLesson,
      matchedAnswers,
      missingAnswers,
    },
  };
}
