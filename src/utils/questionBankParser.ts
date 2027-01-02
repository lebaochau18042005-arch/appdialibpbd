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
import { KNTT_PARTS, KNTT_LESSONS, GradeLevel, getTopicForKnttLesson, remapQuestionToKNTT } from './knttCurriculum';

export interface ParseBankOptions {
  /** 'auto' để tự nhận diện theo tiêu đề trong file, hoặc tên bài học chuẩn trong KNTT_LESSONS */
  defaultLesson: string;
  /** 'auto' để tự nhận diện cả 3 dạng thức, hoặc ép toàn bộ file về 1 dạng thức cụ thể */
  defaultFormat: 'auto' | QuestionType;
  /** Khối lớp ưu tiên khi nhận diện tiêu đề "Bài N." (10 | 11 | 12 | 'auto') */
  preferredGrade?: GradeLevel | 'auto';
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
  return getTopicForKnttLesson(lesson);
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
 * Chuẩn hóa văn bản trích xuất từ PDF khi bị chèn khoảng trắng lỗi giữa các âm tiết/dấu tiếng Việt
 * (ví dụ: "B À I 2 4", "trữ lượ ng", "Đồ ng b ằ ng")
 */
export function normalizeBrokenPdfText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\r/g, '')
    // Nối ký tự tách rời ở chữ "B À I" / "C Â U" / "P H Ầ N"
    .replace(/\bB\s*À\s*I\s+(\d)\s+(\d)\b/gi, 'BÀI $1$2')
    .replace(/\bB\s*À\s*I\s+(\d)\b/gi, 'BÀI $1')
    .replace(/\bC\s*Â\s*U\s+(\d)\s+(\d)\b/gi, 'Câu $1$2')
    .replace(/\bC\s*Â\s*U\s+(\d)\b/gi, 'Câu $1')
    .replace(/\bP\s*H\s*Ầ\s*N\s+([IVX1-3]+)\b/gi, 'PHẦN $1')
    .replace(/[ \t]{2,}/g, ' ');
}

function findLessonByGradeAndNumber(grade: GradeLevel, num: number): string | null {
  if (grade === 10) {
    return KNTT_LESSONS.find(l => l.startsWith(`Địa 10 - Bài ${num}:`)) || null;
  }
  if (grade === 11) {
    return KNTT_LESSONS.find(l => l.startsWith(`Địa 11 - Bài ${num}:`)) || null;
  }
  return KNTT_LESSONS.find(l => l.startsWith(`Bài ${num}:`)) || null;
}

/**
 * Nhận diện tiêu đề bài học từ 1 dòng văn bản (hỗ trợ cả 3 khối 10, 11, 12)
 */
export function matchLessonHeading(line: string, preferredGrade: GradeLevel | 'auto' = 'auto'): string | null {
  const trimmed = normalizeBrokenPdfText(line).trim();
  if (!trimmed || trimmed.length > 160) return null;

  // Bỏ qua dòng câu hỏi hoặc phương án trắc nghiệm / mệnh đề
  if (/^(?:câu\s+\d+|[A-D]\s*[.)]|[a-d]\s*[.)])/i.test(trimmed)) return null;
  if (trimmed.endsWith('?')) return null;

  // Bỏ qua dòng liệt kê nhiều bài cùng lúc (vd: "BÀI 1, BÀI 2, BÀI 3, BÀI 5 VÀ THIÊN TAI")
  if (/bài\s+\d+\s*,\s*bài\s+\d+/i.test(trimmed)) return null;

  const norm = normalizeVietnamese(trimmed);

  // 1. Tiêu đề có ghi rõ Khối lớp: "Địa 10 - Bài 9...", "Lớp 11 - Bài 19..."
  const explicitGradeMatch = trimmed.match(/^(?:địa\s*(?:lí\s*)?|lớp\s*)(10|11|12)\s*[-–—:.]?\s*bài\s+(\d)\s*(\d)?\s*(?:[.:–—-]|$)/i);
  if (explicitGradeMatch) {
    const grade = parseInt(explicitGradeMatch[1], 10) as GradeLevel;
    const num = parseInt(`${explicitGradeMatch[2]}${explicitGradeMatch[3] || ''}`, 10);
    const exact = findLessonByGradeAndNumber(grade, num);
    if (exact) return exact;
  }

  // 2. Nếu có chữ "Bài N", ưu tiên đoán khối theo từ khóa đặc trưng của lớp 10 / 11 trước khi dùng preferredGrade
  const numMatch = trimmed.match(/^(?:(?:chương|chủ\s*đề|chuyên\s*đề)\s+\d*\s*[-:.]?\s*)?bài\s+(\d)\s*(\d)?\s*(?:[.:–—-]|$)/i);
  if (numMatch) {
    const num = parseInt(`${numMatch[1]}${numMatch[2] || ''}`, 10);
    const isLikelyG11 = /(toan cau hoa|khu vuc hoa|my la tinh|lien minh chau au|tay nam a|hoa ky|hoa ki|lien bang nga|nhat ban|trung quoc|o xtray li a|nam phi|asean|nhom nuoc|kinh te tri thuc|bra xin|duc)/.test(norm);
    const isLikelyG10 = /(ban do|gps|trai dat|thach quyen|kien tao mang|noi luc|ngoai luc|dong dat|nui lua|khi quyen|thuy quyen|nuoc bien va dai duong|sinh quyen|vo dia li|dia doi|phi dia doi|nguon luc phat trien|tong thu nhap quoc gia|tang truong xanh|phat trien ben vung)/.test(norm);

    const targetGrade: GradeLevel = isLikelyG11
      ? 11
      : isLikelyG10
        ? 10
        : preferredGrade === 'auto'
          ? 12
          : preferredGrade;

    const exact = findLessonByGradeAndNumber(targetGrade, num);
    if (exact) return exact;
    if (targetGrade !== 12) {
      const fallback = findLessonByGradeAndNumber(12, num);
      if (fallback) return fallback;
    }
  }

  // 3. Khớp chuyên đề Thiên tai -> Bài 5 (Lớp 12)
  if (
    /^thien tai\b/.test(norm) ||
    /^(?:chuyen de\s*)?thien tai va (?:cac )?bien phap phong tranh/.test(norm)
  ) {
    return 'Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường';
  }

  // 4. Khớp tiêu đề chuyên đề / vùng kinh tế / quốc gia đứng độc lập (cả 3 khối)
  const isShortHeading = trimmed.length <= 120 && !trimmed.endsWith('.');
  if (isShortHeading) {
    const headingPatterns: Array<[RegExp, string]> = [
      // Lớp 12
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?vi tri dia li va pham vi lanh tho\b/, 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?thien nhien nhiet doi am gio mua\b/, 'Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?su phan hoa da dang cua thien nhien\b/, 'Bài 3: Sự phân hoá đa dạng của thiên nhiên'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?van de su dung hop li tai nguyen thien nhien\b/, 'Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?dan so viet nam\b/, 'Bài 7: Dân số Việt Nam'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?lao dong va viec lam\b/, 'Bài 8: Lao động và việc làm'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?do thi hoa\b/, 'Bài 9: Đô thị hoá'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?chuyen dich co cau kinh te\b/, 'Bài 11: Chuyển dịch cơ cấu kinh tế'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:van de phat trien )?nganh nong nghiep\b/, 'Bài 12: Vấn đề phát triển ngành nông nghiệp'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:van de phat trien )?(?:nganh )?lam nghiep va thuy san\b/, 'Bài 13: Vấn đề phát triển ngành lâm nghiệp và thuỷ sản'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?to chuc lanh tho nong nghiep\b/, 'Bài 14: Tổ chức lãnh thổ nông nghiệp'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?chuyen dich co cau nganh cong nghiep\b/, 'Bài 16: Chuyển dịch cơ cấu ngành công nghiệp'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?mot so nganh cong nghiep\b/, 'Bài 17: Một số ngành công nghiệp'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:mot so hinh thuc )?to chuc lanh tho cong nghiep\b/, 'Bài 18: Một số hình thức tổ chức lãnh thổ công nghiệp'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:giao thong van tai|nganh giao thong van tai)\b/, 'Bài 21: Giao thông vận tải và bưu chính viễn thông'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?thuong mai va du lich\b/, 'Bài 22: Thương mại và du lịch'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*|vung\s*)?(?:khai thac the manh o )?trung du va mien nui (?:bac bo|phia bac)\b/, 'Bài 24: Khai thác thế mạnh ở Trung du và miền núi Bắc Bộ'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*|vung\s*)?(?:phat trien kinh te xa hoi o )?dong bang song hong\b/, 'Bài 25: Phát triển kinh tế - xã hội ở Đồng bằng sông Hồng'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*|vung\s*)?(?:phat trien kinh te xa hoi o )?bac trung bo\b/, 'Bài 27: Phát triển kinh tế - xã hội ở Bắc Trung Bộ'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*|vung\s*)?(?:phat trien kinh te xa hoi o )?(?:duyen hai nam trung bo|nam trung bo|tay nguyen)\b/, 'Bài 28: Phát triển kinh tế - xã hội ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*|vung\s*)?(?:phat trien kinh te xa hoi o )?dong nam bo\b/, 'Bài 30: Phát triển kinh tế - xã hội ở Đông Nam Bộ'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*|vung\s*)?(?:su dung hop li tu nhien.*)?dong bang song cuu long\b/, 'Bài 31: Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:phat trien kinh te.*)?bien dong va cac dao\b/, 'Bài 33: Phát triển kinh tế và đảm bảo quốc phòng an ninh ở Biển Đông và các đảo, quần đảo'],

      // Lớp 11
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?toan cau hoa va khu vuc hoa\b/, 'Địa 11 - Bài 2: Toàn cầu hóa và khu vực hóa kinh tế'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:khu vuc )?my la tinh\b/, 'Địa 11 - Bài 6: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Mỹ La tinh'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?lien minh chau au\b/, 'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:khu vuc )?tay nam a\b/, 'Địa 11 - Bài 15: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Tây Nam Á'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:kinh te )?hoa k[yi]\b/, 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:kinh te )?lien bang nga\b/, 'Địa 11 - Bài 21: Kinh tế Liên bang Nga'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:kinh te )?nhat ban\b/, 'Địa 11 - Bài 24: Kinh tế Nhật Bản'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:kinh te )?trung quoc\b/, 'Địa 11 - Bài 27: Kinh tế Trung Quốc'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:kinh te )?o xtray li a\b/, 'Địa 11 - Bài 29: Thực hành: Tìm hiểu về kinh tế của Ô-xtrây-li-a'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?(?:kinh te )?cong hoa nam phi\b/, 'Địa 11 - Bài 31: Kinh tế Cộng hòa Nam Phi'],

      // Lớp 10
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?he qua dia li cac chuyen dong cua trai dat\b/, 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?thach quyen\b/, 'Địa 10 - Bài 6: Thạch quyển, thuyết kiến tạo mảng'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?noi luc va ngoai luc\b/, 'Địa 10 - Bài 7: Nội lực và ngoại lực'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?khi quyen\b/, 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?thuy quyen\b/, 'Địa 10 - Bài 11: Thủy quyển, nước trên lục địa'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?nuoc bien va dai duong\b/, 'Địa 10 - Bài 12: Nước biển và đại dương'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?quy luat dia doi\b/, 'Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới'],
      [/^(?:chu de\s*\d*\s*|chuyen de\s*\d*\s*)?phat trien ben vung va tang truong xanh\b/, 'Địa 10 - Bài 40: Phát triển bền vững và tăng trưởng xanh'],
    ];
    for (const [re, targetLesson] of headingPatterns) {
      if (re.test(norm)) return targetLesson;
    }
  }

  // 5. Khớp Đông Nam Á (Địa lí 11) — chỉ khớp khi dòng ngắn, không phải câu hỏi vùng Đông Nam Bộ
  if (
    trimmed.length <= 100 &&
    !norm.includes('dong nam bo') &&
    /^(?:chuyen de\s*|chu de\s*|khu vuc\s*)?dong nam a\b/.test(norm)
  ) {
    return preferredGrade === 11
      ? 'Địa 11 - Bài 11: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Đông Nam Á'
      : 'Khu vực Đông Nam Á (Địa lí 11 - Kết nối tri thức)';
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
 * Nhận diện bảng Word chứa 4 phương án trắc nghiệm (A. ... | B. ... / C. ... | D. ...)
 */
function isMcOptionTable(tableHtml: string): boolean {
  const cellMatches = tableHtml.match(/<(?:th|td)[\s\S]*?<\/(?:th|td)>/gi) || [];
  if (cellMatches.length < 2 || cellMatches.length > 8) return false;
  const cells = cellMatches.map(c => stripTags(c).replace(/\s+/g, ' ').trim()).filter(Boolean);
  const optCells = cells.filter(c => /^[A-D]\s*[.):]\s*\S/i.test(c));
  return optCells.length >= 3;
}

function extractMcTableOptionLines(tableHtml: string): string[] {
  const cellMatches = tableHtml.match(/<(?:th|td)[\s\S]*?<\/(?:th|td)>/gi) || [];
  return cellMatches
    .map(c => stripTags(c).replace(/\s+/g, ' ').trim())
    .filter(c => /^[A-D]\s*[.):]\s*\S/i.test(c));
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
  const g10 = lesson.match(/^Địa\s*10\s*-\s*Bài\s*(\d+):/i);
  if (g10) return `g10_b${g10[1]}`;
  const g11 = lesson.match(/^Địa\s*11\s*-\s*Bài\s*(\d+):/i);
  if (g11) return `g11_b${g11[1]}`;
  const m = lesson.match(/^Bài\s+(\d+):/i);
  if (m) return `b${m[1]}`;
  if (lesson.includes('Đông Nam Á')) return 'dna';
  return normalizeVietnamese(lesson).slice(0, 24);
}

function parseAnswerKeyFromHtmlOrText(html?: string, plainText?: string, preferredGrade: GradeLevel | 'auto' = 'auto'): ParsedAnswerBank {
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
      const matchedLesson = matchLessonHeading(line, preferredGrade);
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

  // Tách 4 phương án A. B. C. D. (hỗ trợ cả mỗi phương án 1 dòng, cùng 1 dòng cách 1/2 dấu cách, A. / A) / A:)
  const tryMatchOptions = (re: RegExp) => {
    const found: Array<{ letter: string; index: number; contentStart: number }> = [];
    let match: RegExpExecArray | null;
    while ((match = re.exec(joined)) !== null) {
      const letter = match[1].toUpperCase();
      const expected = 'ABCD'[found.length];
      if (letter === expected) {
        found.push({
          letter,
          index: match.index,
          contentStart: match.index + match[0].length,
        });
        if (found.length === 4) break;
      }
    }
    return found;
  };

  let markers = tryMatchOptions(/(?:^|\n|\s{2,})([A-D])\s*[.)]\s+/g);
  if (markers.length < 4) {
    const fb1 = tryMatchOptions(/(?:^|\s)([A-D])\s*[.)]\s+/g);
    if (fb1.length > markers.length) markers = fb1;
  }
  if (markers.length < 4) {
    // Fallback cho trường hợp không có khoảng trắng sau dấu chấm/ngoặc (vd: "A.Hà Nội" hoặc "A)Hà Nội")
    const fb2 = tryMatchOptions(/(?:^|\n|\s)([A-D])[.)](?=\s*[^\s.)])/g);
    if (fb2.length > markers.length) markers = fb2;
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

  // Tách trường hợp PDF gộp nhiều ý a) ... b) ... c) ... d) ... vào cùng 1 dòng
  const expandedLines: string[] = [];
  for (const rawLine of lines) {
    const splitParts = rawLine
      .replace(/\s+(?=[b-d]\s*[).]\s*\S)/g, '\n')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    expandedLines.push(...splitParts);
  }

  for (const line of expandedLines) {
    const expMatch = line.match(/^(?:Lời giải|Giải thích|Hướng dẫn)\s*[:.-]\s*(.+)$/i);
    if (expMatch) {
      inlineExplanation = expMatch[1].trim();
      continue;
    }

    // Hỗ trợ: "a) ...", "a. ...", "a)Không có cách", "a: ...", "a/ ..."
    const stmtMatch = line.match(/^([a-d])\s*[).:/-]\s*(.+)$/i);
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

/**
 * Tìm vị trí tách phần BẢNG ĐÁP ÁN CUỐI FILE một cách an toàn:
 * - Bỏ qua dòng đáp án nội tuyến ("Đáp án: A", "Đáp án đúng: B")
 * - KHÔNG bao giờ cắt ngang file nếu phía sau tiêu đề vẫn còn nhiều câu hỏi đầy đủ (tránh mất 180/200 câu khi file có đáp án sau từng chuyên đề!)
 */
function findTrailingAnswerSectionIndex(content: string, isHtml: boolean): number {
  const re = isHtml
    ? /<(?:p|h[1-6])[^>]*>\s*(?:<(?:strong|b|u|span)[^>]*>\s*)*(?:ĐÁP ÁN|BẢNG ĐÁP ÁN|HƯỚNG DẪN CHẤM|PHẦN\s*ĐÁP ÁN)(?:\s+VÀ\s+LỜI GIẢI|\s+CHI TIẾT|\s+NHANH|\s+THAM KHẢO)?\s*(?:<\/(?:strong|b|u|span)>\s*)*<\/(?:p|h[1-6])>/gi
    : /(?:^|\n)[ \t]*(?:ĐÁP ÁN|BẢNG ĐÁP ÁN|HƯỚNG DẪN CHẤM|PHẦN\s*ĐÁP ÁN)(?:\s+VÀ\s+LỜI GIẢI|\s+CHI TIẾT|\s+NHANH|\s+THAM KHẢO)?[ \t]*(?=\n|$)/gi;

  const candidates: number[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    if (m.index > content.length * 0.25) {
      candidates.push(m.index);
    }
  }

  // Duyệt từ cuối lên để lấy đúng phần đáp án tổng ở cuối file (nếu có)
  for (let i = candidates.length - 1; i >= 0; i--) {
    const idx = candidates[i];
    const tail = isHtml ? stripTags(content.slice(idx)) : content.slice(idx);
    // Nếu phần đuôi vẫn chứa từ 2 bộ phương án A/B/C/D trở lên thì đó là chuyên đề tiếp theo, KHÔNG cắt!
    const mcBlocksInTail = (tail.match(/(?:^|\n)\s*A\s*[.)]\s+\S/g) || []).length;
    const tfBlocksInTail = (tail.match(/(?:^|\n)\s*a\s*[).]\s+\S/g) || []).length;
    if (mcBlocksInTail >= 2 || tfBlocksInTail >= 4) {
      continue;
    }
    return idx;
  }
  return -1;
}

/**
 * Nhận diện dòng bắt đầu 1 câu hỏi theo nhiều quy ước phổ biến của giáo viên Việt Nam:
 * - "Câu 1.", "Câu 1:", "Câu 1)", "Câu 1/", "Câu 1 Nội dung...", "Câu hỏi 1.", "[Câu 1]"
 * - "Bài tập 1." hoặc "Bài 1." khi không phải tiêu đề bài học (hoặc đã cố định bài học)
 * - "1. ...", "1) ..." khi chế độ allowPlainNumber bật (file đánh số thuần 1..200 không có chữ "Câu")
 */
function matchQuestionStart(
  text: string,
  opts: { allowPlainNumber: boolean; allowBaiAsQuestion: boolean }
): { qNum: number; rest: string } | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  // 1. Chuẩn "Câu 1.", "Câu 1:", "Câu 1)", "Câu 1/", "Câu hỏi 1.", "[Câu 1]", "(Câu 1)"
  const cauMatch = trimmed.match(/^(?:[\[(]\s*)?Câu(?:\s+hỏi)?\s+(\d{1,4})\s*(?:[\])]\s*)?(?:[.:–—\/)-]\s*|\s+(?=[^\d]))([\s\S]*)$/i);
  if (cauMatch) {
    return { qNum: parseInt(cauMatch[1], 10), rest: cauMatch[2].trim() };
  }

  // 2. "Bài tập 1." hoặc "Bài 1." khi nội dung là 1 câu hỏi (hoặc đã chọn cố định bài học)
  const baiMatch = trimmed.match(/^Bài(?:\s+tập)?\s+(\d{1,4})\s*[.:–—)-]\s*([\s\S]+)$/i);
  if (baiMatch) {
    const rest = baiMatch[2].trim();
    const looksLikeQuestion =
      opts.allowBaiAsQuestion ||
      rest.endsWith('?') ||
      rest.length > 95 ||
      /(?:cho bảng|cho biểu đồ|tính|bao nhiêu|làm tròn|căn cứ vào|dựa vào)/i.test(rest);
    if (looksLikeQuestion) {
      return { qNum: parseInt(baiMatch[1], 10), rest };
    }
  }

  // 3. Đánh số thuần "1. Nội dung..." hoặc "1) Nội dung..." (tránh nhầm năm như "2024.")
  if (opts.allowPlainNumber) {
    const plainMatch = trimmed.match(/^(\d{1,3})\s*[.)]\s+([\s\S]+)$/);
    if (plainMatch) {
      const qNum = parseInt(plainMatch[1], 10);
      const rest = plainMatch[2].trim();
      if (qNum >= 1 && qNum <= 500 && rest.length >= 8 && !/^(?:năm|tháng|ngày)\b/i.test(rest)) {
        return { qNum, rest };
      }
    }
  }

  return null;
}

// ── Main Entry Points ────────────────────────────────────────────────────────

/**
 * Phân tích file câu hỏi ở định dạng HTML (từ mammoth.convertToHtml cho .docx)
 */
export function parseQuestionBankFromHtml(html: string, options: ParseBankOptions): ParsedBankResult {
  // Tách phần ĐÁP ÁN ở cuối file an toàn (không cắt ngang nếu sau đó vẫn còn câu hỏi)
  let questionHtml = html;
  let embeddedAnswerHtml = '';

  const splitIdx = findTrailingAnswerSectionIndex(html, true);
  if (splitIdx > 0) {
    questionHtml = html.slice(0, splitIdx);
    embeddedAnswerHtml = html.slice(splitIdx);
  }

  const answerBank = parseAnswerKeyFromHtmlOrText(
    options.answerHtml || embeddedAnswerHtml || undefined,
    options.answerText,
    options.preferredGrade
  );

  // Kiểm tra xem tài liệu có dùng chữ "Câu N" hay dùng đánh số thuần "1. 2. 3." / Word <ol><li>
  const plainPreview = stripTags(questionHtml);
  const explicitCauCount = (plainPreview.match(/(?:^|\n)\s*(?:[\[(]\s*)?Câu(?:\s+hỏi)?\s+\d{1,4}\b/gi) || []).length;
  const allowPlainNumber = explicitCauCount < 3;

  // Duyệt từng block phần tử trong questionHtml: table, p, h1-h6, li
  const tokenRegex = /<table[\s\S]*?<\/table>|<p[\s\S]*?<\/p>|<h[1-6][\s\S]*?<\/h[1-6]>|<li[\s\S]*?<\/li>/gi;
  const chunks: RawQuestionChunk[] = [];

  let currentLesson: string | null = options.defaultLesson === 'auto' ? null : options.defaultLesson;
  let currentFormat: QuestionType | null = options.defaultFormat === 'auto' ? null : options.defaultFormat;
  let currentChunk: RawQuestionChunk | null = null;
  let autoListQNum = 0;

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
        } else if (isMcOptionTable(token)) {
          // Bảng chứa 4 phương án A. B. C. D. (rất hay gặp trong file Word của giáo viên!)
          const optLines = extractMcTableOptionLines(token);
          currentChunk.textLines.push(...optLines);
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

    // Kiểm tra tiêu đề Bài học (tránh ăn nhầm "Bài 1. Cho bảng số liệu..." khi đã cố định bài học)
    if (options.defaultLesson === 'auto') {
      const detectedLesson = matchLessonHeading(text, options.preferredGrade);
      if (detectedLesson) {
        pushChunk();
        currentLesson = detectedLesson;
        continue;
      }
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

    // Kiểm tra bắt đầu 1 câu hỏi mới
    const qStartMatch = matchQuestionStart(text, {
      allowPlainNumber,
      allowBaiAsQuestion: options.defaultLesson !== 'auto',
    });
    if (qStartMatch) {
      pushChunk();
      const restLines = qStartMatch.rest
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);
      currentChunk = {
        qNum: qStartMatch.qNum,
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

    // Hỗ trợ danh sách tự đánh số của Word (<ol><li>...</li></ol>) khi không có chữ "Câu 1."
    if (
      /^<li\b/i.test(token) &&
      allowPlainNumber &&
      !/^[A-D]\s*[.)]/i.test(text) &&
      !/^[a-d]\s*[).]/i.test(text) &&
      (text.length >= 18 || text.includes('?') || /(?:^|\s)A\s*[.)]/.test(text))
    ) {
      pushChunk();
      autoListQNum++;
      const restLines = text.split('\n').map(s => s.trim()).filter(Boolean);
      currentChunk = {
        qNum: autoListQNum,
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
  const normalized = normalizeBrokenPdfText(text).replace(/\r/g, '');
  let questionText = normalized;
  let embeddedAnswerText = '';

  const splitIdx = findTrailingAnswerSectionIndex(normalized, false);
  if (splitIdx > 0) {
    questionText = normalized.slice(0, splitIdx);
    embeddedAnswerText = normalized.slice(splitIdx);
  }

  const answerBank = parseAnswerKeyFromHtmlOrText(
    options.answerHtml,
    options.answerText || embeddedAnswerText || undefined,
    options.preferredGrade
  );

  // Tách trường hợp PDF dính câu tiếp theo vào cuối dòng trước (vd: "... D. Nam Bộ. Câu 21. Vùng nào...")
  const preparedText = questionText.replace(/([.?!:;])\s+(Câu(?:\s+hỏi)?\s+\d{1,4}\s*[.:–—)/])/gi, '$1\n$2');
  const lines = preparedText.split('\n').map(l => l.trim()).filter(Boolean);
  const explicitCauCount = lines.filter(l => /^(?:[\[(]\s*)?Câu(?:\s+hỏi)?\s+\d{1,4}\b/i.test(l)).length;
  const allowPlainNumber = explicitCauCount < 3;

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
    if (options.defaultLesson === 'auto') {
      const detectedLesson = matchLessonHeading(line, options.preferredGrade);
      if (detectedLesson) {
        pushChunk();
        currentLesson = detectedLesson;
        continue;
      }
    }

    const detectedFormat = matchFormatHeading(line);
    if (detectedFormat) {
      pushChunk();
      if (options.defaultFormat === 'auto') currentFormat = detectedFormat;
      continue;
    }

    const qStartMatch = matchQuestionStart(line, {
      allowPlainNumber,
      allowBaiAsQuestion: options.defaultLesson !== 'auto',
    });
    if (qStartMatch) {
      pushChunk();
      currentChunk = {
        qNum: qStartMatch.qNum,
        lesson: currentLesson,
        sectionFormat: currentFormat,
        textLines: qStartMatch.rest ? [qStartMatch.rest] : [],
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
      let hasMatchedMc = false;
      if (bankIdx !== undefined) {
        correctAnswerIndex = bankIdx;
        matchedAnswers++;
        hasMatchedMc = true;
      } else if (inlineAnswerIdx !== null) {
        correctAnswerIndex = inlineAnswerIdx;
        matchedAnswers++;
        hasMatchedMc = true;
      } else if (markedIdx !== null) {
        correctAnswerIndex = markedIdx;
        matchedAnswers++;
        hasMatchedMc = true;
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
        ...(!hasMatchedMc ? { needsAnswerReview: true } : {}),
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
      const hasMatchedTf = Boolean(bankTf || hasInlineAll);
      if (hasMatchedTf) matchedAnswers++;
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
        ...(!hasMatchedTf ? { needsAnswerReview: true } : {}),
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
    let hasMatchedSa = false;

    if (bankSa && bankSa.value) {
      correctAnswer = bankSa.value;
      unit = bankSa.unit;
      matchedAnswers++;
      hasMatchedSa = true;
    } else if (inlineSaVal) {
      correctAnswer = inlineSaVal;
      unit = inlineSaUnit;
      matchedAnswers++;
      hasMatchedSa = true;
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
      ...(!hasMatchedSa ? { needsAnswerReview: true } : {}),
      ...(tableContext ? { context: tableContext } : {}),
      ...(chunk.imageUrl ? { imageUrl: chunk.imageUrl } : {}),
      ...(inlineExplanation || bankExplanation ? { explanation: inlineExplanation || bankExplanation } : {}),
    };
    questions.push(q);
    byLesson[lesson] = (byLesson[lesson] || 0) + 1;
  });

  if (missingAnswers > 0) {
    warnings.push(
      `Có ${missingAnswers} câu chưa nhận diện được đáp án tự động — nên lưu Bản nháp để nạp File đáp án / dán bảng đáp án hoặc chỉnh tay trước khi phát hành cho học sinh.`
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

// ── Answer Health Check & Retroactive Answer-Key Import ──────────────────────

export interface BankAnswerHealth {
  total: number;
  unverifiedCount: number;
  emptySaCount: number;
  invalidMcCount: number;
  mcDefaultASuspect: boolean;
  tfUniformSuspect: boolean;
  hasCriticalIssues: boolean;
  issues: string[];
  suspectQuestionIds: Set<string>;
}

/**
 * Kiểm tra chất lượng đáp án của một bộ câu hỏi (phát hiện câu thiếu đáp án,
 * trả lời ngắn bị trống, hoặc nghi ngờ toàn bộ trắc nghiệm bị mặc định đáp án A).
 */
export function analyzeBankAnswerHealth(questions: Question[]): BankAnswerHealth {
  const suspectQuestionIds = new Set<string>();
  let unverifiedCount = 0;
  let emptySaCount = 0;
  let invalidMcCount = 0;

  const mcList: MultipleChoiceQuestion[] = [];
  const tfList: TrueFalseQuestion[] = [];

  for (const q of questions) {
    if (!q) continue;
    if (q.needsAnswerReview) {
      unverifiedCount++;
      suspectQuestionIds.add(q.id);
    }
    if (q.type === 'multiple_choice') {
      mcList.push(q);
      if (
        typeof q.correctAnswerIndex !== 'number' ||
        Number.isNaN(q.correctAnswerIndex) ||
        q.correctAnswerIndex < 0 ||
        q.correctAnswerIndex >= (q.options?.length || 4)
      ) {
        invalidMcCount++;
        suspectQuestionIds.add(q.id);
      }
    } else if (q.type === 'true_false') {
      tfList.push(q);
    } else if (q.type === 'short_answer') {
      if (!String(q.correctAnswer ?? '').trim()) {
        emptySaCount++;
        suspectQuestionIds.add(q.id);
      }
    }
  }

  let mcDefaultASuspect = false;
  if (mcList.length >= 6) {
    const countA = mcList.filter(q => q.correctAnswerIndex === 0).length;
    if (countA / mcList.length >= 0.85) {
      mcDefaultASuspect = true;
      for (const q of mcList) {
        if (q.correctAnswerIndex === 0 && q.needsAnswerReview !== false) {
          suspectQuestionIds.add(q.id);
        }
      }
    }
  }

  let tfUniformSuspect = false;
  if (tfList.length >= 3) {
    const allTrue = tfList.every(q => (q.statements || []).length > 0 && q.statements.every(s => s.isTrue === true));
    const allFalse = tfList.every(q => (q.statements || []).length > 0 && q.statements.every(s => s.isTrue === false));
    if (allTrue || allFalse) {
      tfUniformSuspect = true;
      for (const q of tfList) {
        if (q.needsAnswerReview !== false) suspectQuestionIds.add(q.id);
      }
    }
  }

  const issues: string[] = [];
  if (mcDefaultASuspect) {
    const countA = mcList.filter(q => q.correctAnswerIndex === 0).length;
    issues.push(`Nghi mặc định đáp án A: ${countA}/${mcList.length} câu Trắc nghiệm đang có đáp án A.`);
  }
  if (invalidMcCount > 0) {
    issues.push(`${invalidMcCount} câu Trắc nghiệm chưa có đáp án hợp lệ (A/B/C/D).`);
  }
  if (tfUniformSuspect) {
    issues.push(`Nghi chưa gắn đáp án Đúng/Sai (${tfList.length} câu Đ/S có mẫu đáp án giống hệt nhau).`);
  }
  if (emptySaCount > 0) {
    issues.push(`${emptySaCount} câu Trả lời ngắn bị trống đáp số.`);
  }
  if (unverifiedCount > 0 && issues.length === 0) {
    issues.push(`${unverifiedCount} câu chưa xác nhận đáp án.`);
  }

  const hasCriticalIssues =
    unverifiedCount > 0 ||
    emptySaCount > 0 ||
    invalidMcCount > 0 ||
    mcDefaultASuspect ||
    tfUniformSuspect;

  return {
    total: questions.length,
    unverifiedCount,
    emptySaCount,
    invalidMcCount,
    mcDefaultASuspect,
    tfUniformSuspect,
    hasCriticalIssues,
    issues,
    suspectQuestionIds,
  };
}

/**
 * Nạp bổ sung File đáp án (HTML/Text) hoặc bảng đáp án dán nhanh (vd: "1.B 2.C 3.A...")
 * vào một danh sách câu hỏi đã bóc tách sẵn (trong Xem trước hoặc trong Quản lý).
 */
export function applyAnswerKeyToQuestions(
  questions: Question[],
  opts: { answerHtml?: string; answerText?: string }
): { questions: Question[]; matchedCount: number; totalCount: number } {
  const answerBank = parseAnswerKeyFromHtmlOrText(opts.answerHtml, opts.answerText);

  // Đếm thứ tự câu theo từng (lesson, type) và theo toàn cục từng type để khớp linh hoạt
  const perLessonTypeCounter: Record<string, number> = {};
  const globalTypeCounter: Record<QuestionType, number> = {
    multiple_choice: 0,
    true_false: 0,
    short_answer: 0,
  };

  let matchedCount = 0;

  const updated = questions.map((q) => {
    const lKey = getLessonKey(q.lesson || '');
    const ltKey = `${lKey}::${q.type}`;
    perLessonTypeCounter[ltKey] = (perLessonTypeCounter[ltKey] || 0) + 1;
    globalTypeCounter[q.type] += 1;

    // Ưu tiên số thứ tự câu gốc nhúng trong id (vd: gv_xxx_b1_mc_12_12 -> 12)
    const idNumMatch = q.id.match(/_(?:mc|tf|sa)_(\d+)_\d+$/);
    const idQNum = idNumMatch ? parseInt(idNumMatch[1], 10) : null;
    const lessonSeqNum = perLessonTypeCounter[ltKey];
    const globalSeqNum = globalTypeCounter[q.type];

    const candidateNums = Array.from(
      new Set([idQNum, lessonSeqNum, globalSeqNum].filter((n): n is number => typeof n === 'number' && n > 0))
    );

    const lookupExp = () => {
      for (const n of candidateNums) {
        const e = answerBank.explanations[`${lKey}::${q.type}::${n}`] || answerBank.explanations[`global::${q.type}::${n}`];
        if (e) return e;
      }
      return undefined;
    };

    if (q.type === 'multiple_choice') {
      let matchedIdx: number | undefined;
      for (const n of candidateNums) {
        if (answerBank.mc[`${lKey}::${n}`] !== undefined) {
          matchedIdx = answerBank.mc[`${lKey}::${n}`];
          break;
        }
      }
      if (matchedIdx === undefined) {
        for (const n of [globalSeqNum, idQNum, lessonSeqNum].filter((n): n is number => typeof n === 'number' && n > 0)) {
          if (answerBank.mc[`global::${n}`] !== undefined) {
            matchedIdx = answerBank.mc[`global::${n}`];
            break;
          }
        }
      }
      if (matchedIdx !== undefined) {
        matchedCount++;
        const exp = lookupExp();
        return {
          ...q,
          correctAnswerIndex: matchedIdx,
          needsAnswerReview: false,
          ...(exp ? { explanation: exp } : {}),
        };
      }
      return q;
    }

    if (q.type === 'true_false') {
      let matchedTf: boolean[] | undefined;
      for (const n of candidateNums) {
        if (answerBank.tf[`${lKey}::${n}`]) {
          matchedTf = answerBank.tf[`${lKey}::${n}`];
          break;
        }
      }
      if (!matchedTf) {
        for (const n of [globalSeqNum, idQNum, lessonSeqNum].filter((n): n is number => typeof n === 'number' && n > 0)) {
          if (answerBank.tf[`global::${n}`]) {
            matchedTf = answerBank.tf[`global::${n}`];
            break;
          }
        }
      }
      if (matchedTf) {
        matchedCount++;
        const exp = lookupExp();
        return {
          ...q,
          statements: q.statements.map((s, sIdx) => ({
            ...s,
            isTrue: matchedTf![sIdx] !== undefined ? Boolean(matchedTf![sIdx]) : s.isTrue,
          })),
          needsAnswerReview: false,
          ...(exp ? { explanation: exp } : {}),
        };
      }
      return q;
    }

    // short_answer
    let matchedSa: { value: string; unit?: string } | undefined;
    for (const n of candidateNums) {
      if (answerBank.sa[`${lKey}::${n}`]?.value) {
        matchedSa = answerBank.sa[`${lKey}::${n}`];
        break;
      }
    }
    if (!matchedSa) {
      for (const n of [globalSeqNum, idQNum, lessonSeqNum].filter((n): n is number => typeof n === 'number' && n > 0)) {
        if (answerBank.sa[`global::${n}`]?.value) {
          matchedSa = answerBank.sa[`global::${n}`];
          break;
        }
      }
    }
    if (matchedSa) {
      matchedCount++;
      const exp = lookupExp();
      return {
        ...q,
        correctAnswer: matchedSa.value,
        ...(matchedSa.unit ? { unit: matchedSa.unit } : {}),
        needsAnswerReview: false,
        ...(exp ? { explanation: exp } : {}),
      };
    }

    return q;
  });

  return {
    questions: updated,
    matchedCount,
    totalCount: questions.length,
  };
}

