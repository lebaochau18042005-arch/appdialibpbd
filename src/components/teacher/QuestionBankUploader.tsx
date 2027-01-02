import React, { useMemo, useRef, useState } from 'react';
import * as mammoth from 'mammoth';
import {
  Upload, FileText, CheckCircle2, AlertTriangle, Trash2, Sparkles,
  Database, Search, BookOpen, Filter, Save, Loader2, X, Layers, FileCheck2,
  Eye, EyeOff, ClipboardPaste, Edit3, ShieldAlert, Check
} from 'lucide-react';
import { Question, QuestionType } from '../../types';
import { KNTT_PARTS, GradeLevel, getLessonGrade, getPartsByGrade } from '../../utils/knttCurriculum';
import {
  parseQuestionBankFromHtml,
  parseQuestionBankFromText,
  getTopicForLesson,
  normalizeBrokenPdfText,
  analyzeBankAnswerHealth,
  applyAnswerKeyToQuestions,
  ParsedBankResult,
} from '../../utils/questionBankParser';
import {
  questionBankService,
  resolveBatchStatus,
  useQuestionBank,
  QuestionBankBatchStatus,
} from '../../services/questionBankService';
import { extractQuestionsFromMedia, generateExamFromContext, generateAnswersForQuestions } from '../../services/ai';
import { cn } from '../../utils/cn';
import DataTableChart from '../exam/DataTableChart';

interface QuestionBankUploaderProps {
  teacherName?: string;
  teacherEmail?: string;
}

const FORMAT_LABELS: Record<QuestionType, string> = {
  multiple_choice: 'Phần I: Trắc nghiệm',
  true_false: 'Phần II: Đúng/Sai',
  short_answer: 'Phần III: Trả lời ngắn',
};

async function readPdfText(file: File): Promise<string> {
  const pdfjs = await import('pdfjs-dist');
  // @ts-ignore - worker fallback for browser bundling
  if (!pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;
  }
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const lines: string[] = [];
    let currentLine = '';
    let lastY: number | null = null;
    let lastEndX: number | null = null;
    for (const item of content.items as any[]) {
      const str: string = item.str || '';
      const x = item.transform?.[4];
      const y = item.transform?.[5];
      const fontSize = Math.abs(item.transform?.[0] || item.height || 10);
      const width = typeof item.width === 'number' ? item.width : 0;

      if (lastY !== null && typeof y === 'number' && Math.abs(y - lastY) > Math.max(4, fontSize * 0.4)) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = str;
      } else if (!currentLine) {
        currentLine = str;
      } else if (str) {
        // Chỉ chèn khoảng trắng khi khoảng cách X thực sự lớn hơn khe giữa các chữ cái (tránh tách "trữ  lượ ng")
        const gap = typeof x === 'number' && lastEndX !== null ? x - lastEndX : null;
        const needsSpace =
          !currentLine.endsWith(' ') &&
          !str.startsWith(' ') &&
          (gap === null ? true : gap > fontSize * 0.16);
        currentLine += (needsSpace ? ' ' : '') + str;
      }
      if (typeof y === 'number') lastY = y;
      if (typeof x === 'number') lastEndX = x + width;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
    pages.push(lines.join('\n'));
  }
  return normalizeBrokenPdfText(pages.join('\n\n'));
}

function splitTextIntoAiChunks(rawText: string, maxChars = 7000): string[] {
  const cleaned = rawText.replace(/\r/g, '').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  // Tách ưu tiên theo ranh giới "Câu N." / "Bài N." để không cắt đôi 1 câu hỏi
  const blocks = cleaned.split(/\n(?=(?:[\[(]\s*)?(?:Câu(?:\s+hỏi)?|Bài(?:\s+tập)?)\s+\d{1,4}\b)/i);
  const chunks: string[] = [];
  let current = '';

  for (const block of blocks) {
    if (!block.trim()) continue;
    if (block.length > maxChars) {
      if (current.trim()) {
        chunks.push(current.trim());
        current = '';
      }
      // Fallback cắt theo dòng nếu 1 block quá dài
      const lines = block.split('\n');
      for (const line of lines) {
        if ((current + '\n' + line).length > maxChars && current.trim()) {
          chunks.push(current.trim());
          current = line;
        } else {
          current = current ? `${current}\n${line}` : line;
        }
      }
      continue;
    }

    if ((current + '\n' + block).length > maxChars && current.trim()) {
      chunks.push(current.trim());
      current = block;
    } else {
      current = current ? `${current}\n${block}` : block;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

export default function QuestionBankUploader({ teacherName, teacherEmail }: QuestionBankUploaderProps) {
  const { allQuestions, allTeacherQuestions, customQuestions, publishedCustomQuestions, batches } = useQuestionBank();
  const defaultCount = questionBankService.getDefaultQuestions().length;

  const [subTab, setSubTab] = useState<'upload' | 'manage'>('upload');

  // ── Upload Form States ──
  const [selectedGrade, setSelectedGrade] = useState<'auto' | GradeLevel>('auto');
  const [selectedLesson, setSelectedLesson] = useState<string>('auto');
  const [selectedFormat, setSelectedFormat] = useState<'auto' | QuestionType>('auto');
  const [questionFile, setQuestionFile] = useState<File | null>(null);
  const [answerFile, setAnswerFile] = useState<File | null>(null);
  const [batchTitle, setBatchTitle] = useState<string>('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseMode, setParseMode] = useState<'fast' | 'ai' | null>(null);
  const [aiParseStatus, setAiParseStatus] = useState<string>('');
  const [parseError, setParseError] = useState<string>('');

  // ── Preview States ──
  const [previewQuestions, setPreviewQuestions] = useState<Question[]>([]);
  const [previewWarnings, setPreviewWarnings] = useState<string[]>([]);
  const [previewFormatFilter, setPreviewFormatFilter] = useState<'all' | 'unverified' | QuestionType>('all');
  const [showPreviewPasteKey, setShowPreviewPasteKey] = useState(false);
  const [previewPasteKeyText, setPreviewPasteKeyText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string>('');

  // ── Manage Bank States ──
  const [manageBatchId, setManageBatchId] = useState<string>('all');
  const [manageGrade, setManageGrade] = useState<'all' | GradeLevel>('all');
  const [manageLesson, setManageLesson] = useState<string>('all');
  const [manageFormat, setManageFormat] = useState<'all' | QuestionType>('all');
  const [manageSource, setManageSource] = useState<'all' | 'custom' | 'default'>('all');
  const [manageOnlySuspect, setManageOnlySuspect] = useState<boolean>(false);
  const [manageSearch, setManageSearch] = useState<string>('');
  const [managePage, setManagePage] = useState<number>(1);
  const PAGE_SIZE = 25;

  // ── Retroactive Answer-Key Import / AI Solve / Inline Edit States ──
  const [importKeyBatchId, setImportKeyBatchId] = useState<string | null>(null);
  const [importKeyText, setImportKeyText] = useState<string>('');
  const [importKeyFile, setImportKeyFile] = useState<File | null>(null);
  const [isApplyingKey, setIsApplyingKey] = useState(false);
  const [aiSolvingBatchId, setAiSolvingBatchId] = useState<string | null>(null);
  const [aiSolveStatus, setAiSolveStatus] = useState<string>('');
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [editingExpDraft, setEditingExpDraft] = useState<string>('');
  const [saDrafts, setSaDrafts] = useState<Record<string, { val: string; unit: string }>>({});

  const qFileInputRef = useRef<HTMLInputElement>(null);
  const aFileInputRef = useRef<HTMLInputElement>(null);
  const manageSectionRef = useRef<HTMLDivElement>(null);

  // ── Bank Stats ──
  const draftCustomCount = Math.max(0, customQuestions.length - publishedCustomQuestions.length);
  const draftBatchesCount = useMemo(
    () => batches.filter(b => resolveBatchStatus(b) === 'draft').length,
    [batches]
  );

  const totalStats = useMemo(() => ({
    total: allQuestions.length,
    teacherTotal: allTeacherQuestions.length,
    defaultCount,
    customCount: customQuestions.length,
    publishedCustomCount: publishedCustomQuestions.length,
    draftCustomCount,
    mc: allQuestions.filter(q => q.type === 'multiple_choice').length,
    tf: allQuestions.filter(q => q.type === 'true_false').length,
    sa: allQuestions.filter(q => q.type === 'short_answer').length,
  }), [allQuestions, allTeacherQuestions, customQuestions, publishedCustomQuestions, draftCustomCount, defaultCount]);

  const batchHealthMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof analyzeBankAnswerHealth>>();
    for (const b of batches) {
      map.set(b.id, analyzeBankAnswerHealth(b.questions || []));
    }
    return map;
  }, [batches]);

  const allSuspectQuestionIds = useMemo(() => {
    const set = new Set<string>();
    for (const health of batchHealthMap.values()) {
      for (const id of health.suspectQuestionIds) set.add(id);
    }
    return set;
  }, [batchHealthMap]);

  const customQuestionBatchMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const b of batches) {
      for (const q of b.questions) {
        map.set(q.id, b.id);
      }
    }
    return map;
  }, [batches]);

  const lessonCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of allTeacherQuestions) {
      if (q.lesson) counts[q.lesson] = (counts[q.lesson] || 0) + 1;
    }
    return counts;
  }, [allTeacherQuestions]);

  // ── File Handlers ──
  const handleSelectQuestionFile = (file: File | null) => {
    setQuestionFile(file);
    setParseError('');
    setSaveMessage('');
    if (file && !batchTitle) {
      const cleanName = file.name.replace(/\.[^.]+$/, '');
      setBatchTitle(
        selectedLesson !== 'auto'
          ? `${selectedLesson.split(':')[0]} - ${cleanName}`
          : cleanName
      );
    }
  };

  const handleParseFast = async () => {
    if (!questionFile) {
      setParseError('Vui lòng chọn File câu hỏi (.docx, .txt hoặc .pdf) trước.');
      return;
    }
    setIsParsing(true);
    setParseMode('fast');
    setParseError('');
    setSaveMessage('');

    try {
      // Đọc file đáp án (nếu có)
      let answerHtml: string | undefined;
      let answerText: string | undefined;
      if (answerFile) {
        const aExt = answerFile.name.split('.').pop()?.toLowerCase() || '';
        if (aExt === 'docx') {
          const aBuf = await answerFile.arrayBuffer();
          const aRes = await mammoth.convertToHtml({ arrayBuffer: aBuf });
          answerHtml = aRes.value;
        } else if (aExt === 'pdf') {
          answerText = await readPdfText(answerFile);
        } else {
          answerText = await answerFile.text();
        }
      }

      // Đọc file câu hỏi
      const qExt = questionFile.name.split('.').pop()?.toLowerCase() || '';
      let parsed: ParsedBankResult;
      const opts = {
        defaultLesson: selectedLesson,
        defaultFormat: selectedFormat,
        preferredGrade: selectedGrade,
        answerHtml,
        answerText,
        idPrefix: `gv_${Date.now().toString(36)}`,
      };

      if (qExt === 'docx') {
        const qBuf = await questionFile.arrayBuffer();
        const qRes = await mammoth.convertToHtml({ arrayBuffer: qBuf });
        parsed = parseQuestionBankFromHtml(qRes.value, opts);
      } else if (qExt === 'txt' || qExt === 'md') {
        const text = await questionFile.text();
        parsed = parseQuestionBankFromText(text, opts);
      } else if (qExt === 'pdf') {
        const pdfText = await readPdfText(questionFile);
        if (!pdfText.trim()) {
          throw new Error('File PDF này là dạng ảnh scan (không có văn bản). Hãy nhấn nút "Bóc tách bằng AI (Gemini)" bên cạnh.');
        }
        parsed = parseQuestionBankFromText(pdfText, opts);
      } else {
        throw new Error('Định dạng file chưa hỗ trợ bóc tách nhanh. Hãy dùng .docx, .txt, .pdf hoặc nhấn "Bóc tách bằng AI".');
      }

      if (parsed.questions.length === 0) {
        setParseError(
          'Không tìm thấy câu hỏi nào theo định dạng "Câu 1. ...". Thầy/cô có thể thử nút "Bóc tách bằng AI (Gemini)" để AI tự nhận diện cấu trúc file.'
        );
      } else {
        setPreviewQuestions(parsed.questions);
        setPreviewWarnings(parsed.warnings);
        setPreviewFormatFilter('all');
        if (!batchTitle) {
          const cleanName = questionFile.name.replace(/\.[^.]+$/, '');
          setBatchTitle(selectedLesson !== 'auto' ? `${selectedLesson} (${cleanName})` : cleanName);
        }
      }
    } catch (err: any) {
      setParseError(err?.message || 'Lỗi khi bóc tách file. Vui lòng kiểm tra lại định dạng file.');
    } finally {
      setIsParsing(false);
      setParseMode(null);
    }
  };

  const handleParseWithAI = async () => {
    if (!questionFile) {
      setParseError('Vui lòng chọn File câu hỏi trước.');
      return;
    }
    setIsParsing(true);
    setParseMode('ai');
    setAiParseStatus('Đang đọc nội dung file...');
    setParseError('');
    setSaveMessage('');

    try {
      const ext = questionFile.name.split('.').pop()?.toLowerCase() || '';
      let aiQuestions: Question[] = [];
      let rawText = '';

      if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
        setAiParseStatus('AI đang đọc ảnh...');
        aiQuestions = await extractQuestionsFromMedia(questionFile);
      } else if (ext === 'pdf') {
        setAiParseStatus('Đang trích xuất văn bản PDF...');
        const pdfText = await readPdfText(questionFile);
        if (!pdfText.trim()) {
          // PDF scan không có lớp chữ -> dùng Gemini Vision trực tiếp
          setAiParseStatus('PDF dạng ảnh scan — đang gửi AI Vision...');
          aiQuestions = await extractQuestionsFromMedia(questionFile);
        } else {
          rawText = pdfText;
        }
      } else if (ext === 'docx') {
        const buf = await questionFile.arrayBuffer();
        const res = await mammoth.extractRawText({ arrayBuffer: buf });
        rawText = res.value;
      } else {
        rawText = await questionFile.text();
      }

      // Chia nhỏ văn bản dài (vd: file 200 câu) thành từng phần ~15-20 câu để AI không bị cắt cụt ở ~20 câu
      if (rawText.trim()) {
        const chunks = splitTextIntoAiChunks(rawText, 7000);
        const collected: Question[] = [];
        for (let i = 0; i < chunks.length; i++) {
          setAiParseStatus(`AI đang bóc tách phần ${i + 1}/${chunks.length} (đã lấy ${collected.length} câu)...`);
          const partQs = await generateExamFromContext(chunks[i]);
          if (Array.isArray(partQs) && partQs.length > 0) {
            collected.push(...partQs);
          }
        }
        aiQuestions = collected;
      }

      const prefix = `gv_ai_${Date.now().toString(36)}`;
      let normalized: Question[] = aiQuestions.map((q, idx) => {
        const lesson = selectedLesson !== 'auto' ? selectedLesson : (q.lesson || 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ');
        const topic = getTopicForLesson(lesson);
        const canForceType =
          selectedFormat !== 'auto' &&
          ((selectedFormat === 'multiple_choice' && q.type === 'multiple_choice') ||
            (selectedFormat === 'true_false' && q.type === 'true_false') ||
            selectedFormat === 'short_answer');
        const type = canForceType ? selectedFormat : q.type;
        const needsReview =
          (q.type === 'multiple_choice' && (typeof q.correctAnswerIndex !== 'number' || q.correctAnswerIndex < 0)) ||
          (q.type === 'short_answer' && !String(q.correctAnswer ?? '').trim());
        return {
          ...q,
          id: `${prefix}_${idx + 1}`,
          type,
          lesson,
          topic,
          ...(needsReview ? { needsAnswerReview: true } : {}),
        } as Question;
      });

      // Nếu có file đáp án riêng thì tự động áp vào kết quả AI
      if (answerFile && normalized.length > 0) {
        setAiParseStatus('Đang ghép file đáp án kèm theo...');
        const aExt = answerFile.name.split('.').pop()?.toLowerCase() || '';
        let answerHtml: string | undefined;
        let answerText: string | undefined;
        if (aExt === 'docx') {
          answerHtml = (await mammoth.convertToHtml({ arrayBuffer: await answerFile.arrayBuffer() })).value;
        } else if (aExt === 'pdf') {
          answerText = await readPdfText(answerFile);
        } else {
          answerText = await answerFile.text();
        }
        normalized = applyAnswerKeyToQuestions(normalized, { answerHtml, answerText }).questions;
      }

      if (normalized.length === 0) {
        setParseError('AI không trích xuất được câu hỏi nào từ file này.');
      } else {
        setPreviewQuestions(normalized);
        setPreviewWarnings([]);
        setPreviewFormatFilter('all');
        if (!batchTitle) {
          const cleanName = questionFile.name.replace(/\.[^.]+$/, '');
          setBatchTitle(selectedLesson !== 'auto' ? `${selectedLesson} (${cleanName})` : cleanName);
        }
      }
    } catch (err: any) {
      setParseError(err?.message || 'Lỗi khi gọi AI bóc tách. Hãy kiểm tra API Key Gemini hoặc dùng "Bóc tách nhanh".');
    } finally {
      setIsParsing(false);
      setParseMode(null);
      setAiParseStatus('');
    }
  };

  // ── Preview Edit Handlers ──
  const updatePreviewQuestion = (id: string, updater: (q: Question) => Question) => {
    setPreviewQuestions(prev => prev.map(q => (q.id === id ? updater(q) : q)));
  };

  const removePreviewQuestion = (id: string) => {
    setPreviewQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleApplyLessonToAllPreview = (lesson: string) => {
    if (!lesson || lesson === 'auto') return;
    const topic = getTopicForLesson(lesson);
    setPreviewQuestions(prev => prev.map(q => ({ ...q, lesson, topic })));
  };

  const handleApplyPasteKeyToPreview = () => {
    if (!previewPasteKeyText.trim() || previewQuestions.length === 0) return;
    const res = applyAnswerKeyToQuestions(previewQuestions, { answerText: previewPasteKeyText });
    setPreviewQuestions(res.questions);
    setSaveMessage(`✅ Đã khớp và cập nhật đáp án cho ${res.matchedCount}/${res.totalCount} câu trong khung xem trước.`);
    setShowPreviewPasteKey(false);
    setPreviewPasteKeyText('');
  };

  const handleSaveToBank = async (targetStatus: QuestionBankBatchStatus) => {
    if (previewQuestions.length === 0) return;

    const health = analyzeBankAnswerHealth(previewQuestions);
    if (targetStatus === 'published' && health.hasCriticalIssues) {
      const ok = window.confirm(
        `⚠️ PHÁT HIỆN VẤN ĐỀ ĐÁP ÁN:\n- ${health.issues.join('\n- ')}\n\n` +
        `Khuyến nghị chọn "Lưu Bản nháp (Ẩn với HS)" để chỉnh đáp án trước.\n\n` +
        `Thầy/cô vẫn muốn PHÁT HÀNH NGAY cho học sinh chứ?`
      );
      if (!ok) return;
    }

    setIsSaving(true);
    setParseError('');
    try {
      const uniqueLessons = Array.from(new Set(previewQuestions.map(q => q.lesson).filter(Boolean)));
      const lessonScope =
        uniqueLessons.length === 1
          ? uniqueLessons[0]!
          : selectedLesson !== 'auto'
            ? selectedLesson
            : `Nhiều bài học (${uniqueLessons.length} bài)`;

      const title = batchTitle.trim() || questionFile?.name?.replace(/\.[^.]+$/, '') || `Bộ câu hỏi ${new Date().toLocaleDateString('vi-VN')}`;

      const { syncedToCloud } = await questionBankService.addBatch({
        title,
        fileName: questionFile?.name || 'manual_upload',
        lessonScope,
        uploadedBy: teacherName || 'Giáo viên',
        teacherEmail,
        status: targetStatus,
        questions: previewQuestions,
      });

      const savedCount = previewQuestions.length;
      if (targetStatus === 'draft') {
        setSaveMessage(
          `🔒 Đã lưu ${savedCount} câu ở chế độ BẢN NHÁP (ẩn khỏi học sinh)${syncedToCloud ? ' và đồng bộ đám mây' : ''}. Thầy/cô vào tab "Quản lý & Duyệt" để sửa/nạp đáp án rồi bấm "Phát hành cho HS".`
        );
        setSubTab('manage');
      } else {
        setSaveMessage(
          syncedToCloud
            ? `✅ Đã lưu và PHÁT HÀNH ${savedCount} câu hỏi lên hệ thống! Học sinh có thể luyện tập ngay theo Bài học & Dạng thức.`
            : `✅ Đã lưu ${savedCount} câu hỏi cục bộ trên trình duyệt (đang chờ đồng bộ đám mây).`
        );
      }
      setPreviewQuestions([]);
      setPreviewWarnings([]);
      setQuestionFile(null);
      setAnswerFile(null);
      setBatchTitle('');
      if (qFileInputRef.current) qFileInputRef.current.value = '';
      if (aFileInputRef.current) aFileInputRef.current.value = '';
    } catch (err: any) {
      setParseError(err?.message || 'Lỗi khi lưu vào ngân hàng câu hỏi.');
    } finally {
      setIsSaving(false);
    }
  };

  // ── Manage Batch & Inline Question Handlers ──
  const handleToggleBatchStatus = async (batchId: string) => {
    const batch = batches.find(b => b.id === batchId);
    if (!batch) return;
    const currentStatus = resolveBatchStatus(batch);
    const nextStatus: QuestionBankBatchStatus = currentStatus === 'published' ? 'draft' : 'published';

    if (nextStatus === 'published') {
      const health = batchHealthMap.get(batchId);
      if (health?.hasCriticalIssues) {
        const ok = window.confirm(
          `⚠️ Bộ "${batch.title}" vẫn còn vấn đề về đáp án:\n- ${health.issues.join('\n- ')}\n\n` +
          `Khuyến nghị nạp/chỉnh đáp án trước khi phát hành. Thầy/cô vẫn muốn phát hành cho học sinh?`
        );
        if (!ok) return;
      }
    }

    await questionBankService.setBatchStatus(batchId, nextStatus);
    setSaveMessage(
      nextStatus === 'published'
        ? `🚀 Đã PHÁT HÀNH bộ "${batch.title}" (${batch.questions.length} câu) — học sinh có thể luyện tập ngay!`
        : `🔒 Đã chuyển bộ "${batch.title}" về BẢN NHÁP — học sinh sẽ không nhìn thấy bộ này cho đến khi phát hành lại.`
    );
  };

  const handleApplyAnswerKeyToBatch = async () => {
    if (!importKeyBatchId) return;
    const batch = batches.find(b => b.id === importKeyBatchId);
    if (!batch) return;
    if (!importKeyFile && !importKeyText.trim()) {
      setParseError('Vui lòng chọn File đáp án (.docx/.pdf/.txt) hoặc dán bảng đáp án vào ô văn bản.');
      return;
    }

    setIsApplyingKey(true);
    setParseError('');
    try {
      let answerHtml: string | undefined;
      let answerText: string | undefined = importKeyText.trim() || undefined;
      if (importKeyFile) {
        const ext = importKeyFile.name.split('.').pop()?.toLowerCase() || '';
        if (ext === 'docx') {
          const buf = await importKeyFile.arrayBuffer();
          const res = await mammoth.convertToHtml({ arrayBuffer: buf });
          answerHtml = res.value;
        } else if (ext === 'pdf') {
          const pdfTxt = await readPdfText(importKeyFile);
          answerText = [pdfTxt, answerText].filter(Boolean).join('\n');
        } else {
          answerText = [await importKeyFile.text(), answerText].filter(Boolean).join('\n');
        }
      }

      const applied = applyAnswerKeyToQuestions(batch.questions, { answerHtml, answerText });
      await questionBankService.updateBatchQuestions(batch.id, applied.questions);
      setSaveMessage(
        `✅ Đã nạp đáp án và cập nhật ${applied.matchedCount}/${applied.totalCount} câu trong bộ "${batch.title}". Hãy kiểm tra lại rồi bấm "Phát hành cho HS" khi đã sẵn sàng!`
      );
      setImportKeyBatchId(null);
      setImportKeyText('');
      setImportKeyFile(null);
    } catch (err: any) {
      setParseError(err?.message || 'Lỗi khi đọc và nạp đáp án.');
    } finally {
      setIsApplyingKey(false);
    }
  };

  const handleAiSolveBatch = async (batchId: string) => {
    const batch = batches.find(b => b.id === batchId);
    if (!batch) return;
    const health = batchHealthMap.get(batchId);
    const targetQuestions = batch.questions.filter(q =>
      q.needsAnswerReview || health?.suspectQuestionIds.has(q.id)
    );
    const toSolve = (targetQuestions.length > 0 ? targetQuestions : batch.questions).slice(0, 20);
    if (toSolve.length === 0) return;

    const ok = window.confirm(
      `AI (Gemini) sẽ tự giải và gợi ý đáp án + lời giải cho ${toSolve.length} câu hỏi đầu tiên đang thiếu/nghi sai trong bộ "${batch.title}".\n` +
      `(Bộ câu hỏi vẫn giữ nguyên ở trạng thái Bản nháp để thầy/cô kiểm tra lại trước khi phát hành).\n\nTiếp tục?`
    );
    if (!ok) return;

    setAiSolvingBatchId(batchId);
    setAiSolveStatus(`AI đang giải ${toSolve.length} câu hỏi...`);
    setParseError('');
    try {
      const solved = await generateAnswersForQuestions(toSolve);
      const solvedMap = new Map(solved.map(q => [q.id, { ...q, needsAnswerReview: false }]));
      const merged = batch.questions.map(q => solvedMap.get(q.id) || q);
      await questionBankService.updateBatchQuestions(batch.id, merged);
      setSaveMessage(
        `🤖 AI đã gợi ý đáp án cho ${solved.length} câu trong bộ "${batch.title}" (vẫn giữ Bản nháp). Thầy/cô hãy rà soát lại rồi phát hành cho học sinh!`
      );
      setManageBatchId(batch.id);
      setManageSource('custom');
      setManagePage(1);
    } catch (err: any) {
      setParseError(err?.message || 'Lỗi khi nhờ AI gợi ý đáp án. Hãy kiểm tra Gemini API Key trong Settings.');
    } finally {
      setAiSolvingBatchId(null);
      setAiSolveStatus('');
    }
  };

  const handleInlineUpdateManagedQuestion = async (batchId: string, q: Question, patch: Partial<Question>) => {
    const updated: Question = {
      ...q,
      ...patch,
      needsAnswerReview: false,
    } as Question;
    await questionBankService.updateQuestion(batchId, q.id, updated);
  };

  const handleBulkReassignFilteredLesson = async (newLesson: string) => {
    if (!newLesson || manageBatchId === 'all') return;
    const batch = batches.find(b => b.id === manageBatchId);
    if (!batch) return;
    const filteredIds = new Set(managedQuestions.map(q => q.id));
    if (filteredIds.size === 0) return;

    const ok = window.confirm(
      `Gán lại bài học "${newLesson}" cho toàn bộ ${filteredIds.size} câu đang khớp bộ lọc hiện tại trong bộ "${batch.title}"?`
    );
    if (!ok) return;

    const newTopic = getTopicForLesson(newLesson);
    const updatedQuestions = batch.questions.map(q =>
      filteredIds.has(q.id) ? { ...q, lesson: newLesson, topic: newTopic } : q
    );
    await questionBankService.updateBatchQuestions(batch.id, updatedQuestions);
    setSaveMessage(`✅ Đã chuyển ${filteredIds.size} câu sang "${newLesson}".`);
  };

  // ── Preview filtered list & stats ──
  const previewHealth = useMemo(() => analyzeBankAnswerHealth(previewQuestions), [previewQuestions]);

  const previewStats = useMemo(() => ({
    total: previewQuestions.length,
    mc: previewQuestions.filter(q => q.type === 'multiple_choice').length,
    tf: previewQuestions.filter(q => q.type === 'true_false').length,
    sa: previewQuestions.filter(q => q.type === 'short_answer').length,
    unverified: previewHealth.suspectQuestionIds.size,
  }), [previewQuestions, previewHealth]);

  const filteredPreview = useMemo(() => {
    if (previewFormatFilter === 'all') return previewQuestions;
    if (previewFormatFilter === 'unverified') {
      return previewQuestions.filter(q => q.needsAnswerReview || previewHealth.suspectQuestionIds.has(q.id));
    }
    return previewQuestions.filter(q => q.type === previewFormatFilter);
  }, [previewQuestions, previewFormatFilter, previewHealth]);

  // ── Manage filtered list (dùng allTeacherQuestions gồm cả Bản nháp) ──
  const managedQuestions = useMemo(() => {
    const qLower = manageSearch.trim().toLowerCase();
    return allTeacherQuestions.filter(q => {
      const qBatchId = customQuestionBatchMap.get(q.id);
      const isCustom = Boolean(qBatchId);
      if (manageBatchId !== 'all' && qBatchId !== manageBatchId) return false;
      if (manageSource === 'custom' && !isCustom) return false;
      if (manageSource === 'default' && isCustom) return false;
      if (manageGrade !== 'all' && getLessonGrade(q.lesson, q.topic) !== manageGrade) return false;
      if (manageLesson !== 'all' && q.lesson !== manageLesson) return false;
      if (manageFormat !== 'all' && q.type !== manageFormat) return false;
      if (manageOnlySuspect && !q.needsAnswerReview && !allSuspectQuestionIds.has(q.id)) return false;
      if (qLower) {
        const matchText = (q.text || '').toLowerCase().includes(qLower) ||
          (q.lesson || '').toLowerCase().includes(qLower) ||
          (q.explanation || '').toLowerCase().includes(qLower);
        if (!matchText) return false;
      }
      return true;
    });
  }, [allTeacherQuestions, customQuestionBatchMap, manageBatchId, manageSource, manageGrade, manageLesson, manageFormat, manageOnlySuspect, allSuspectQuestionIds, manageSearch]);

  const totalPages = Math.max(1, Math.ceil(managedQuestions.length / PAGE_SIZE));
  const pagedQuestions = managedQuestions.slice((managePage - 1) * PAGE_SIZE, managePage * PAGE_SIZE);

  return (
    <div className="space-y-6">
      {/* Header Stats Overview */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-200">
              <Database size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Ngân Hàng Câu Hỏi Theo Bài & Dạng Thức</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Tải file Word/PDF/TXT — lưu Bản nháp để kiểm tra & chỉnh sửa đáp án trước khi Phát hành cho học sinh
              </p>
            </div>
          </div>

          <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setSubTab('upload')}
              className={cn(
                'px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-1.5',
                subTab === 'upload' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              )}
            >
              <Upload size={14} /> Tải file câu hỏi lên
            </button>
            <button
              type="button"
              onClick={() => setSubTab('manage')}
              className={cn(
                'px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-1.5',
                subTab === 'manage' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              )}
            >
              <Layers size={14} /> Quản lý & Duyệt ({totalStats.teacherTotal})
              {draftBatchesCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-700 text-[10px] font-black">
                  {draftBatchesCount} nháp
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-500 uppercase">Học sinh đang thấy</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{totalStats.total}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {totalStats.defaultCount} mặc định • <span className="text-emerald-600 font-bold">+{totalStats.publishedCustomCount} đã phát hành</span>
            </div>
            {totalStats.draftCustomCount > 0 && (
              <div className="text-[11px] text-amber-700 font-bold mt-0.5">
                🔒 {totalStats.draftCustomCount} câu đang ẩn (Bản nháp)
              </div>
            )}
          </div>
          <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
            <div className="text-[11px] font-bold text-sky-600 uppercase">Phần I: Trắc nghiệm</div>
            <div className="text-2xl font-black text-sky-800 mt-1">{totalStats.mc}</div>
            <div className="text-[11px] text-sky-600/80 mt-0.5">Nhiều lựa chọn (A/B/C/D)</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100">
            <div className="text-[11px] font-bold text-teal-600 uppercase">Phần II: Đúng / Sai</div>
            <div className="text-2xl font-black text-teal-800 mt-1">{totalStats.tf}</div>
            <div className="text-[11px] text-teal-600/80 mt-0.5">4 mệnh đề a/b/c/d</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-100">
            <div className="text-[11px] font-bold text-amber-600 uppercase">Phần III: Trả lời ngắn</div>
            <div className="text-2xl font-black text-amber-800 mt-1">{totalStats.sa}</div>
            <div className="text-[11px] text-amber-600/80 mt-0.5">Điền số & tính toán</div>
          </div>
        </div>
      </div>

      {/* Success Banner */}
      {saveMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-emerald-800 text-sm font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{saveMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSaveMessage('')}
            className="text-emerald-600 hover:text-emerald-800 p-1"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ═══════════════════ SUB-TAB 1: UPLOAD ═══════════════════ */}
      {subTab === 'upload' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-5">
            {/* Bước 1: Chọn khối lớp, bài học & dạng thức */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                  1. Chọn Khối lớp (Ôn thi 2026)
                </label>
                <select
                  value={selectedGrade === 'auto' ? 'auto' : String(selectedGrade)}
                  onChange={e => {
                    const raw = e.target.value;
                    const nextGrade = raw === 'auto' ? 'auto' : (parseInt(raw, 10) as GradeLevel);
                    setSelectedGrade(nextGrade);
                    setSelectedLesson('auto');
                  }}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="auto">✨ Tự nhận diện cả 3 khối (10 / 11 / 12)</option>
                  <option value="12">Địa lí 12 (34 tỉnh/thành mới 2025)</option>
                  <option value="11">Địa lí 11 (KT-XH Thế giới & Khu vực)</option>
                  <option value="10">Địa lí 10 (Tự nhiên & KT-XH đại cương)</option>
                </select>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Chọn đúng Khối 10 hoặc Khối 11 nếu file ghi tiêu đề "Bài 1, Bài 2..." của khối đó để không nhầm với Lớp 12.
                </p>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                  2. Chọn Bài học (SGK Kết nối tri thức)
                </label>
                <select
                  value={selectedLesson}
                  onChange={e => {
                    const val = e.target.value;
                    setSelectedLesson(val);
                    if (questionFile) {
                      const clean = questionFile.name.replace(/\.[^.]+$/, '');
                      setBatchTitle(val !== 'auto' ? `${val.split(':')[0]} - ${clean}` : clean);
                    }
                  }}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="auto">✨ Tự nhận diện bài học trong file (file có tiêu đề Bài 1, Bài 2...)</option>
                  {getPartsByGrade(selectedGrade === 'auto' ? 'all' : selectedGrade).map(part => (
                    <optgroup key={part.id} label={part.title}>
                      {part.lessons.map(lesson => (
                        <option key={lesson} value={lesson}>
                          {lesson} ({lessonCounts[lesson] || 0} câu hiện có)
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Nếu file chỉ chứa câu hỏi của 1 bài cụ thể, chọn đúng bài đó để gắn chuẩn 100%.
                </p>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                  3. Chọn Dạng thức câu hỏi
                </label>
                <select
                  value={selectedFormat}
                  onChange={e => setSelectedFormat(e.target.value as 'auto' | QuestionType)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="auto">✨ Tự nhận diện cả 3 dạng thức (TN / Đúng-Sai / Trả lời ngắn)</option>
                  <option value="multiple_choice">Phần I: Chỉ Trắc nghiệm nhiều lựa chọn (A/B/C/D)</option>
                  <option value="true_false">Phần II: Chỉ Trắc nghiệm Đúng/Sai (a/b/c/d)</option>
                  <option value="short_answer">Phần III: Chỉ Trả lời ngắn</option>
                </select>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Hỗ trợ tự nhận diện cả bảng Đúng/Sai trong Word, bảng số liệu Markdown và hình ảnh biểu đồ.
                </p>
              </div>
            </div>

            {/* Bước 2: Chọn file */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* File câu hỏi */}
              <div
                onClick={() => qFileInputRef.current?.click()}
                className={cn(
                  'p-5 rounded-2xl border-2 border-dashed cursor-pointer transition-all flex items-center gap-4',
                  questionFile
                    ? 'border-emerald-400 bg-emerald-50/50'
                    : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50'
                )}
              >
                <input
                  ref={qFileInputRef}
                  type="file"
                  accept=".docx,.txt,.md,.pdf,.png,.jpg,.jpeg"
                  className="hidden"
                  onChange={e => handleSelectQuestionFile(e.target.files?.[0] || null)}
                />
                <div className={cn(
                  'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0',
                  questionFile ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-600'
                )}>
                  <Upload size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-black uppercase tracking-wider text-emerald-700">
                    File câu hỏi (Bắt buộc)
                  </div>
                  {questionFile ? (
                    <div className="text-sm font-bold text-slate-800 truncate mt-0.5">{questionFile.name}</div>
                  ) : (
                    <div className="text-xs text-slate-500 mt-0.5">
                      Nhấn để chọn file Word (.docx), PDF, TXT hoặc ảnh
                    </div>
                  )}
                </div>
                {questionFile && (
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      handleSelectQuestionFile(null);
                      if (qFileInputRef.current) qFileInputRef.current.value = '';
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* File đáp án riêng (tùy chọn) */}
              <div
                onClick={() => aFileInputRef.current?.click()}
                className={cn(
                  'p-5 rounded-2xl border-2 border-dashed cursor-pointer transition-all flex items-center gap-4',
                  answerFile
                    ? 'border-indigo-400 bg-indigo-50/50'
                    : 'border-slate-200 hover:border-indigo-400 hover:bg-slate-50'
                )}
              >
                <input
                  ref={aFileInputRef}
                  type="file"
                  accept=".docx,.pdf,.txt,.md"
                  className="hidden"
                  onChange={e => setAnswerFile(e.target.files?.[0] || null)}
                />
                <div className={cn(
                  'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0',
                  answerFile ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-600'
                )}>
                  <FileCheck2 size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-black uppercase tracking-wider text-indigo-700">
                    File đáp án & lời giải (Tùy chọn)
                  </div>
                  {answerFile ? (
                    <div className="text-sm font-bold text-slate-800 truncate mt-0.5">{answerFile.name}</div>
                  ) : (
                    <div className="text-xs text-slate-500 mt-0.5">
                      Bỏ qua nếu đáp án đã nằm trong file câu hỏi (gạch chân / cuối file)
                    </div>
                  )}
                </div>
                {answerFile && (
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      setAnswerFile(null);
                      if (aFileInputRef.current) aFileInputRef.current.value = '';
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {parseError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-start gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>{parseError}</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={!questionFile || isParsing}
                onClick={handleParseFast}
                className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {isParsing && parseMode === 'fast' ? (
                  <><Loader2 size={18} className="animate-spin" /> Đang bóc tách câu hỏi...</>
                ) : (
                  <><FileText size={18} /> ⚡ Bóc tách nhanh (Tự động, không cần AI)</>
                )}
              </button>

              <button
                type="button"
                disabled={!questionFile || isParsing}
                onClick={handleParseWithAI}
                className="sm:w-auto py-3.5 px-5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-2 border-indigo-200 font-black text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {isParsing && parseMode === 'ai' ? (
                  <><Loader2 size={18} className="animate-spin" /> {aiParseStatus || 'AI đang phân tích...'}</>
                ) : (
                  <><Sparkles size={18} /> 🤖 Bóc tách bằng AI (PDF scan/Ảnh)</>
                )}
              </button>
            </div>
          </div>

          {/* ── Bước 3: Xem trước & chỉnh sửa trước khi lưu ── */}
          {previewQuestions.length > 0 && (
            <div className={cn(
              'bg-white rounded-3xl border-2 shadow-sm p-6 space-y-5',
              previewHealth.hasCriticalIssues ? 'border-amber-300' : 'border-emerald-200'
            )}>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    {previewHealth.hasCriticalIssues ? (
                      <ShieldAlert className="text-amber-600" size={20} />
                    ) : (
                      <CheckCircle2 className="text-emerald-600" size={20} />
                    )}
                    Xem trước & Kiểm duyệt ({previewStats.total} câu hỏi)
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-100 text-sky-700">
                      Phần I (TN): {previewStats.mc}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-100 text-teal-700">
                      Phần II (Đ/S): {previewStats.tf}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-700">
                      Phần III (TLN): {previewStats.sa}
                    </span>
                    {previewStats.unverified > 0 && (
                      <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700">
                        ⚠️ Cần duyệt đáp án: {previewStats.unverified}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => { setPreviewQuestions([]); setPreviewWarnings([]); setShowPreviewPasteKey(false); }}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSaveToBank('draft')}
                    className={cn(
                      'px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-2 disabled:opacity-50 transition-all',
                      previewHealth.hasCriticalIssues
                        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-200'
                        : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300'
                    )}
                  >
                    {isSaving ? <Loader2 size={15} className="animate-spin" /> : <EyeOff size={15} />}
                    Lưu Bản nháp (Ẩn với HS)
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSaveToBank('published')}
                    className={cn(
                      'px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-2 disabled:opacity-50 transition-all',
                      previewHealth.hasCriticalIssues
                        ? 'bg-slate-200 hover:bg-emerald-600 hover:text-white text-slate-700'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200'
                    )}
                  >
                    {isSaving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                    Lưu & Phát hành cho HS
                  </button>
                </div>
              </div>

              {/* Cảnh báo chất lượng đáp án */}
              {previewHealth.hasCriticalIssues && (
                <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-xs space-y-1.5">
                  <div className="font-black text-sm flex items-center gap-2">
                    <ShieldAlert size={16} className="shrink-0 text-rose-600" />
                    Cảnh báo: Nhiều câu chưa có đáp án chuẩn — KHÔNG nên phát hành ngay!
                  </div>
                  {previewHealth.issues.map((issue, idx) => (
                    <div key={idx} className="font-semibold">• {issue}</div>
                  ))}
                  <div className="pt-1 text-rose-700">
                    👉 Hãy bấm <strong>"Dán nhanh bảng đáp án"</strong> bên dưới, sửa trực tiếp từng câu, hoặc bấm <strong>"Lưu Bản nháp (Ẩn với HS)"</strong> để chỉnh sau mà không ảnh hưởng học sinh.
                  </div>
                </div>
              )}

              {/* Tên đợt tải lên + Gán nhanh bài học */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div>
                  <label className="block text-[11px] font-black text-slate-500 uppercase mb-1">
                    Tên bộ câu hỏi lưu trữ
                  </label>
                  <input
                    type="text"
                    value={batchTitle}
                    onChange={e => setBatchTitle(e.target.value)}
                    placeholder="VD: Bài 7 - Dân số Việt Nam (35 câu)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black text-slate-500 uppercase mb-1">
                    Gán nhanh toàn bộ {previewStats.total} câu vào 1 bài học
                  </label>
                  <select
                    defaultValue=""
                    onChange={e => handleApplyLessonToAllPreview(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">-- Giữ nguyên bài học từng câu --</option>
                    {KNTT_PARTS.map(part => (
                      <optgroup key={part.id} label={part.title}>
                        {part.lessons.map(l => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dán nhanh bảng đáp án ngay trong Preview */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowPreviewPasteKey(v => !v)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-black flex items-center gap-1.5"
                >
                  <ClipboardPaste size={14} />
                  {showPreviewPasteKey ? 'Ẩn khung dán bảng đáp án' : '📋 Dán nhanh bảng đáp án (vd: 1.B 2.C 3.A...)'}
                </button>
                {showPreviewPasteKey && (
                  <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-2.5">
                    <textarea
                      rows={4}
                      value={previewPasteKeyText}
                      onChange={e => setPreviewPasteKeyText(e.target.value)}
                      placeholder={'Dán đáp án từ file Word/PDF vào đây, ví dụ:\n1.B 2.C 3.A 4.D 5.B\nhoặc:\nCâu 1: a-Đ, b-S, c-Đ, d-S\nCâu 1: 14,5 giờ'}
                      className="w-full p-3 rounded-xl border border-indigo-200 bg-white text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => { setShowPreviewPasteKey(false); setPreviewPasteKeyText(''); }}
                        className="px-3 py-1.5 rounded-lg bg-white text-slate-600 text-xs font-bold border border-slate-200"
                      >
                        Đóng
                      </button>
                      <button
                        type="button"
                        disabled={!previewPasteKeyText.trim()}
                        onClick={handleApplyPasteKeyToPreview}
                        className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black disabled:opacity-40"
                      >
                        Áp dụng bảng đáp án
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Warnings */}
              {previewWarnings.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs space-y-1">
                  <div className="font-black flex items-center gap-1.5">
                    <AlertTriangle size={14} /> Lưu ý khi bóc tách ({previewWarnings.length}):
                  </div>
                  {previewWarnings.slice(0, 8).map((w, i) => (
                    <div key={i}>• {w}</div>
                  ))}
                  {previewWarnings.length > 8 && (
                    <div className="font-bold pt-0.5">… và còn {previewWarnings.length - 8} lưu ý khác.</div>
                  )}
                </div>
              )}

              {/* Preview format filter pills */}
              <div className="flex flex-wrap gap-2">
                {([
                  { val: 'all', label: `Tất cả (${previewStats.total})` },
                  ...(previewStats.unverified > 0 ? [{ val: 'unverified' as const, label: `⚠️ Chưa có đáp án (${previewStats.unverified})` }] : []),
                  { val: 'multiple_choice', label: `Phần I: TN (${previewStats.mc})` },
                  { val: 'true_false', label: `Phần II: Đ/S (${previewStats.tf})` },
                  { val: 'short_answer', label: `Phần III: TLN (${previewStats.sa})` },
                ] as const).map(f => (
                  <button
                    key={f.val}
                    type="button"
                    onClick={() => setPreviewFormatFilter(f.val)}
                    className={cn(
                      'px-3 py-1.5 rounded-xl text-xs font-bold transition-all',
                      previewFormatFilter === f.val
                        ? f.val === 'unverified' ? 'bg-rose-600 text-white shadow-sm' : 'bg-indigo-600 text-white shadow-sm'
                        : f.val === 'unverified' ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Preview cards */}
              <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
                {filteredPreview.map((q, idx) => {
                  const isSuspect = Boolean(q.needsAnswerReview || previewHealth.suspectQuestionIds.has(q.id));
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        'p-4 rounded-2xl border space-y-3',
                        isSuspect ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200 bg-slate-50/40'
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-800 text-white text-xs font-black flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className={cn(
                            'text-[10px] font-black uppercase px-2 py-0.5 rounded-md',
                            q.type === 'multiple_choice'
                              ? 'bg-sky-100 text-sky-700'
                              : q.type === 'true_false'
                                ? 'bg-teal-100 text-teal-700'
                                : 'bg-amber-100 text-amber-700'
                          )}>
                            {FORMAT_LABELS[q.type]}
                          </span>
                          {isSuspect && (
                            <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-rose-100 text-rose-700">
                              ⚠️ Chưa xác nhận đáp án
                            </span>
                          )}
                          <select
                            value={q.lesson || ''}
                            onChange={e => {
                              const newLesson = e.target.value;
                              updatePreviewQuestion(q.id, item => ({
                                ...item,
                                lesson: newLesson,
                                topic: getTopicForLesson(newLesson),
                              }));
                            }}
                            className="text-[11px] font-bold px-2 py-1 rounded-lg border border-slate-200 bg-white text-slate-700 max-w-[260px]"
                          >
                            {KNTT_PARTS.map(part => (
                              <optgroup key={part.id} label={part.title}>
                                {part.lessons.map(l => (
                                  <option key={l} value={l}>{l}</option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePreviewQuestion(q.id)}
                          title="Xóa câu này khỏi danh sách tải lên"
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-slate-800 whitespace-pre-wrap">{q.text}</p>

                      {q.imageUrl && (
                        <img src={q.imageUrl} alt="Hình minh họa" className="max-h-48 rounded-xl border border-slate-200 bg-white" />
                      )}

                      {q.context && (
                        <div className="p-3 rounded-xl bg-white border border-indigo-100 text-xs">
                          {q.context.includes('|') ? (
                            <DataTableChart content={q.context} />
                          ) : (
                            <p className="text-slate-600 whitespace-pre-wrap">{q.context}</p>
                          )}
                        </div>
                      )}

                      {/* Editable Answers by Format */}
                      {q.type === 'multiple_choice' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = q.correctAnswerIndex === oIdx;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => updatePreviewQuestion(q.id, item => ({ ...item, correctAnswerIndex: oIdx, needsAnswerReview: false } as Question))}
                                className={cn(
                                  'text-left p-2.5 rounded-xl border text-xs flex items-start gap-2 transition-all',
                                  isCorrect
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                                )}
                              >
                                <span className={cn(
                                  'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0',
                                  isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                                )}>
                                  {String.fromCharCode(65 + oIdx)}
                                </span>
                                <span className="flex-1">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {q.type === 'true_false' && (
                        <div className="space-y-1.5">
                          {q.statements.map((stmt, sIdx) => (
                            <div key={stmt.id} className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
                              <span className="text-slate-700 flex-1">{stmt.text}</span>
                              <div className="flex gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => updatePreviewQuestion(q.id, item => {
                                    if (item.type !== 'true_false') return item;
                                    const next = [...item.statements];
                                    next[sIdx] = { ...next[sIdx], isTrue: true };
                                    return { ...item, statements: next, needsAnswerReview: false };
                                  })}
                                  className={cn(
                                    'px-2.5 py-1 rounded-lg font-black text-[11px]',
                                    stmt.isTrue ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                                  )}
                                >
                                  Đúng
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updatePreviewQuestion(q.id, item => {
                                    if (item.type !== 'true_false') return item;
                                    const next = [...item.statements];
                                    next[sIdx] = { ...next[sIdx], isTrue: false };
                                    return { ...item, statements: next, needsAnswerReview: false };
                                  })}
                                  className={cn(
                                    'px-2.5 py-1 rounded-lg font-black text-[11px]',
                                    !stmt.isTrue ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'
                                  )}
                                >
                                  Sai
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {q.type === 'short_answer' && (
                        <div className="flex flex-wrap items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                          <span className="text-xs font-bold text-slate-500">Đáp số đúng:</span>
                          <input
                            type="text"
                            value={String(q.correctAnswer ?? '')}
                            onChange={e => updatePreviewQuestion(q.id, item => ({
                              ...item,
                              correctAnswer: e.target.value,
                              needsAnswerReview: !e.target.value.trim(),
                            } as Question))}
                            placeholder="VD: 15,5"
                            className={cn(
                              'px-2.5 py-1 rounded-lg border text-xs font-black w-28 outline-none',
                              String(q.correctAnswer ?? '').trim()
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                : 'border-rose-300 bg-rose-50 text-rose-700'
                            )}
                          />
                          <span className="text-xs font-bold text-slate-500">Đơn vị:</span>
                          <input
                            type="text"
                            value={q.unit || ''}
                            onChange={e => updatePreviewQuestion(q.id, item => ({ ...item, unit: e.target.value || undefined } as Question))}
                            placeholder="VD: %, giờ, °C"
                            className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold w-32 outline-none"
                          />
                        </div>
                      )}

                      {q.explanation && (
                        <div className="text-[11px] text-slate-500 bg-white px-3 py-2 rounded-xl border border-slate-100">
                          <strong className="text-slate-700">Lời giải:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════ SUB-TAB 2: MANAGE & REVIEW ═══════════════════ */}
      {subTab === 'manage' && (
        <div className="space-y-6">
          {parseError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>{parseError}</span>
              </div>
              <button type="button" onClick={() => setParseError('')} className="p-0.5"><X size={14} /></button>
            </div>
          )}

          {/* Uploaded Batches */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <BookOpen size={18} className="text-emerald-600" />
                Các file câu hỏi Giáo viên đã tải lên ({batches.length} đợt)
              </h3>
              {draftBatchesCount > 0 && (
                <span className="text-xs font-bold px-3 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                  🔒 {draftBatchesCount} đợt đang ở Bản nháp (học sinh chưa thấy)
                </span>
              )}
            </div>

            {batches.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-sm text-slate-500 font-medium">
                  Chưa có file câu hỏi nào được giáo viên tải lên thêm.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('upload')}
                  className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black hover:bg-emerald-700"
                >
                  + Tải file câu hỏi đầu tiên
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                {batches.map(batch => {
                  const status = resolveBatchStatus(batch);
                  const isDraft = status === 'draft';
                  const health = batchHealthMap.get(batch.id);
                  const bMc = batch.questions.filter(q => q.type === 'multiple_choice').length;
                  const bTf = batch.questions.filter(q => q.type === 'true_false').length;
                  const bSa = batch.questions.filter(q => q.type === 'short_answer').length;
                  const isAiSolving = aiSolvingBatchId === batch.id;

                  return (
                    <div
                      key={batch.id}
                      className={cn(
                        'p-4 rounded-2xl border space-y-3 transition-all',
                        isDraft
                          ? 'border-amber-300 bg-amber-50/40'
                          : 'border-emerald-200 bg-emerald-50/20'
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            {isDraft ? (
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-200 text-amber-900 flex items-center gap-1">
                                <EyeOff size={11} /> Bản nháp (Ẩn với HS)
                              </span>
                            ) : (
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-emerald-600 text-white flex items-center gap-1">
                                <Eye size={11} /> Đã phát hành
                              </span>
                            )}
                            {health?.hasCriticalIssues && (
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-rose-100 text-rose-700">
                                ⚠️ Cần chỉnh đáp án
                              </span>
                            )}
                          </div>
                          <div className="font-black text-sm text-slate-900 truncate">{batch.title}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {batch.lessonScope} • {new Date(batch.createdAt).toLocaleString('vi-VN')}
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-slate-800 text-white">
                              {batch.questions.length} câu
                            </span>
                            {bMc > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-700">TN: {bMc}</span>}
                            {bTf > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-100 text-teal-700">Đ/S: {bTf}</span>}
                            {bSa > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">TLN: {bSa}</span>}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Xóa toàn bộ ${batch.questions.length} câu của "${batch.title}" khỏi ngân hàng?`)) {
                              if (manageBatchId === batch.id) setManageBatchId('all');
                              questionBankService.deleteBatch(batch.id);
                            }
                          }}
                          title="Xóa đợt tải lên này"
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {health?.hasCriticalIssues && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] text-rose-700 space-y-0.5">
                          {health.issues.map((iss, idx) => (
                            <div key={idx} className="font-semibold">• {iss}</div>
                          ))}
                        </div>
                      )}

                      {/* Batch Action Buttons */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleToggleBatchStatus(batch.id)}
                          className={cn(
                            'px-3 py-1.5 rounded-xl text-[11px] font-black flex items-center gap-1 transition-all',
                            isDraft
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                              : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                          )}
                        >
                          {isDraft ? <><Eye size={12} /> Phát hành cho HS</> : <><EyeOff size={12} /> Ẩn về Bản nháp</>}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setManageBatchId(batch.id);
                            setManageSource('custom');
                            setManageLesson('all');
                            setManageFormat('all');
                            setManagePage(1);
                            manageSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1"
                        >
                          <Edit3 size={12} /> Sửa từng câu
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setImportKeyBatchId(prev => prev === batch.id ? null : batch.id);
                            setImportKeyText('');
                            setImportKeyFile(null);
                          }}
                          className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-white hover:bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1"
                        >
                          <ClipboardPaste size={12} /> Nạp / Dán đáp án
                        </button>

                        <button
                          type="button"
                          disabled={Boolean(aiSolvingBatchId)}
                          onClick={() => handleAiSolveBatch(batch.id)}
                          className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1 disabled:opacity-45"
                        >
                          {isAiSolving ? (
                            <><Loader2 size={12} className="animate-spin" /> {aiSolveStatus || 'AI đang giải...'}</>
                          ) : (
                            <><Sparkles size={12} /> AI gợi ý 20 câu</>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Retroactive Answer-Key Import Panel */}
            {importKeyBatchId && (() => {
              const targetBatch = batches.find(b => b.id === importKeyBatchId);
              if (!targetBatch) return null;
              return (
                <div className="p-5 rounded-2xl bg-sky-50/70 border-2 border-sky-300 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-black text-sky-900 flex items-center gap-2">
                      <FileCheck2 size={18} className="text-sky-600" />
                      Nạp bổ sung Đáp án cho bộ: "{targetBatch.title}"
                    </div>
                    <button
                      type="button"
                      onClick={() => { setImportKeyBatchId(null); setImportKeyText(''); setImportKeyFile(null); }}
                      className="p-1 text-slate-500 hover:text-slate-800"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-white p-3.5 rounded-xl border border-sky-200 space-y-2">
                      <label className="block text-xs font-black text-slate-700">
                        Cách 1: Chọn File đáp án (.docx, .pdf hoặc .txt)
                      </label>
                      <input
                        type="file"
                        accept=".docx,.pdf,.txt,.md"
                        onChange={e => setImportKeyFile(e.target.files?.[0] || null)}
                        className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-sky-100 file:text-sky-700 file:font-bold"
                      />
                      {importKeyFile && (
                        <div className="text-xs font-bold text-emerald-700">✓ Đã chọn: {importKeyFile.name}</div>
                      )}
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-sky-200 space-y-1.5">
                      <label className="block text-xs font-black text-slate-700">
                        Cách 2: Dán bảng đáp án trực tiếp
                      </label>
                      <textarea
                        rows={4}
                        value={importKeyText}
                        onChange={e => setImportKeyText(e.target.value)}
                        placeholder={'VD: 1.B 2.C 3.A 4.D 5.B ...\nhoặc: Câu 1: a-Đ, b-S, c-Đ, d-S\nhoặc: Câu 1: 15,5 %'}
                        className="w-full p-2.5 rounded-lg border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => { setImportKeyBatchId(null); setImportKeyText(''); setImportKeyFile(null); }}
                      className="px-4 py-2 rounded-xl bg-white text-slate-600 text-xs font-bold border border-slate-200"
                    >
                      Hủy
                    </button>
                    <button
                      type="button"
                      disabled={isApplyingKey || (!importKeyFile && !importKeyText.trim())}
                      onClick={handleApplyAnswerKeyToBatch}
                      className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black flex items-center gap-1.5 disabled:opacity-45"
                    >
                      {isApplyingKey ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                      Áp dụng đáp án & Lưu
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Filter & Inline Edit All Questions */}
          <div ref={manageSectionRef} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Filter size={17} className="text-indigo-600" />
                Tra cứu & Sửa trực tiếp Ngân hàng câu hỏi ({managedQuestions.length} câu khớp bộ lọc)
              </h3>
              <label className="flex items-center gap-2 text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={manageOnlySuspect}
                  onChange={e => { setManageOnlySuspect(e.target.checked); setManagePage(1); }}
                  className="rounded text-rose-600"
                />
                Chỉ hiện câu thiếu / nghi sai đáp án ({allSuspectQuestionIds.size})
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <select
                value={manageBatchId}
                onChange={e => {
                  const val = e.target.value;
                  setManageBatchId(val);
                  if (val !== 'all') setManageSource('custom');
                  setManagePage(1);
                }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Tất cả đợt tải lên ({batches.length})</option>
                {batches.map(b => (
                  <option key={b.id} value={b.id}>
                    {resolveBatchStatus(b) === 'draft' ? '🔒 [Nháp] ' : '✅ '}
                    {b.title} ({b.questions.length} câu)
                  </option>
                ))}
              </select>

              <select
                value={manageGrade === 'all' ? 'all' : String(manageGrade)}
                onChange={e => {
                  const raw = e.target.value;
                  setManageGrade(raw === 'all' ? 'all' : (parseInt(raw, 10) as GradeLevel));
                  setManageLesson('all');
                  setManagePage(1);
                }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Tất cả 3 khối (10-11-12)</option>
                <option value="12">Khối 12</option>
                <option value="11">Khối 11</option>
                <option value="10">Khối 10</option>
              </select>

              <select
                value={manageLesson}
                onChange={e => { setManageLesson(e.target.value); setManagePage(1); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Tất cả bài học ({allTeacherQuestions.length} câu)</option>
                {getPartsByGrade(manageGrade).map(part => (
                  <optgroup key={part.id} label={part.title}>
                    {part.lessons.map(l => (
                      <option key={l} value={l}>
                        {l} ({lessonCounts[l] || 0} câu)
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>

              <select
                value={manageFormat}
                onChange={e => { setManageFormat(e.target.value as 'all' | QuestionType); setManagePage(1); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Tất cả dạng thức</option>
                <option value="multiple_choice">Phần I: Trắc nghiệm</option>
                <option value="true_false">Phần II: Đúng/Sai</option>
                <option value="short_answer">Phần III: Trả lời ngắn</option>
              </select>

              <select
                value={manageSource}
                onChange={e => {
                  setManageSource(e.target.value as any);
                  if (e.target.value === 'default') setManageBatchId('all');
                  setManagePage(1);
                }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Mọi nguồn ({allTeacherQuestions.length})</option>
                <option value="custom">GV tải lên ({customQuestions.length})</option>
                <option value="default">Mặc định App ({defaultCount})</option>
              </select>
            </div>

            {/* Bulk lesson reassign bar when filtering a specific uploaded batch */}
            {manageBatchId !== 'all' && managedQuestions.length > 0 && (
              <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold text-indigo-900">
                  Chuyển nhanh bài học cho toàn bộ {managedQuestions.length} câu đang lọc:
                </span>
                <select
                  defaultValue=""
                  onChange={e => {
                    const val = e.target.value;
                    e.target.value = '';
                    if (val) handleBulkReassignFilteredLesson(val);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-slate-800 outline-none"
                >
                  <option value="">-- Chọn bài học mới để gán hàng loạt --</option>
                  {KNTT_PARTS.map(part => (
                    <optgroup key={part.id} label={part.title}>
                      {part.lessons.map(l => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            )}

            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={manageSearch}
                onChange={e => { setManageSearch(e.target.value); setManagePage(1); }}
                placeholder="Tìm theo nội dung câu hỏi, bài học, lời giải..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Question list with direct inline editing for teacher-uploaded questions */}
            <div className="space-y-3">
              {pagedQuestions.map((q, idx) => {
                const batchId = customQuestionBatchMap.get(q.id);
                const parentBatch = batchId ? batches.find(b => b.id === batchId) : undefined;
                const isDraftQ = parentBatch ? resolveBatchStatus(parentBatch) === 'draft' : false;
                const isSuspect = Boolean(q.needsAnswerReview || allSuspectQuestionIds.has(q.id));
                const globalIndex = (managePage - 1) * PAGE_SIZE + idx + 1;
                const saDraft = saDrafts[q.id];

                return (
                  <div
                    key={`${q.id}_${globalIndex}`}
                    className={cn(
                      'p-4 rounded-2xl border space-y-2.5',
                      isSuspect && batchId
                        ? 'border-amber-300 bg-amber-50/40'
                        : 'border-slate-100 bg-slate-50/50'
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-black px-2 py-0.5 rounded bg-slate-800 text-white">#{globalIndex}</span>
                        <span className={cn(
                          'text-[10px] font-black uppercase px-2 py-0.5 rounded',
                          q.type === 'multiple_choice'
                            ? 'bg-sky-100 text-sky-700'
                            : q.type === 'true_false'
                              ? 'bg-teal-100 text-teal-700'
                              : 'bg-amber-100 text-amber-700'
                        )}>
                          {FORMAT_LABELS[q.type]}
                        </span>

                        {batchId ? (
                          <select
                            value={q.lesson || ''}
                            onChange={e => {
                              const newLesson = e.target.value;
                              handleInlineUpdateManagedQuestion(batchId, q, {
                                lesson: newLesson,
                                topic: getTopicForLesson(newLesson),
                              });
                            }}
                            className="text-[11px] font-bold px-2 py-0.5 rounded-lg border border-indigo-200 bg-white text-indigo-800 max-w-[260px]"
                          >
                            {KNTT_PARTS.map(part => (
                              <optgroup key={part.id} label={part.title}>
                                {part.lessons.map(l => (
                                  <option key={l} value={l}>{l}</option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                            {q.lesson}
                          </span>
                        )}

                        {batchId ? (
                          <span className={cn(
                            'text-[10px] font-black px-2 py-0.5 rounded',
                            isDraftQ ? 'bg-amber-200 text-amber-900' : 'bg-emerald-100 text-emerald-700'
                          )}>
                            {isDraftQ ? '🔒 Bản nháp' : 'GV tải lên'}
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                            Mặc định
                          </span>
                        )}

                        {isSuspect && batchId && (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                            ⚠️ Chưa duyệt đáp án
                          </span>
                        )}
                      </div>

                      {batchId && (
                        <div className="flex items-center gap-1">
                          {isSuspect && (
                            <button
                              type="button"
                              onClick={() => handleInlineUpdateManagedQuestion(batchId, q, { needsAnswerReview: false })}
                              className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10px] font-black flex items-center gap-1"
                              title="Xác nhận đáp án câu này đã đúng"
                            >
                              <Check size={11} /> Đã duyệt
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingExpId(editingExpId === q.id ? null : q.id);
                              setEditingExpDraft(q.explanation || '');
                            }}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50"
                            title="Sửa lời giải"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm('Xóa câu hỏi này khỏi ngân hàng?')) {
                                questionBankService.deleteQuestion(batchId, q.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                            title="Xóa câu hỏi"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-slate-800 whitespace-pre-wrap">{q.text}</p>

                    {q.imageUrl && (
                      <img src={q.imageUrl} alt="Hình minh họa" className="max-h-44 rounded-xl border border-slate-200 bg-white" />
                    )}

                    {/* Inline editable answers for teacher-uploaded questions; read-only for default questions */}
                    {q.type === 'multiple_choice' && (
                      batchId ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = q.correctAnswerIndex === oIdx;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleInlineUpdateManagedQuestion(batchId, q, { correctAnswerIndex: oIdx } as Partial<Question>)}
                                className={cn(
                                  'text-left p-2 rounded-xl border text-xs flex items-start gap-2 transition-all',
                                  isCorrect
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                                )}
                              >
                                <span className={cn(
                                  'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0',
                                  isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                                )}>
                                  {String.fromCharCode(65 + oIdx)}
                                </span>
                                <span className="flex-1">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-xs text-emerald-700 font-bold">
                          ✓ Đáp án đúng: {String.fromCharCode(65 + q.correctAnswerIndex)}. {q.options[q.correctAnswerIndex]}
                        </div>
                      )
                    )}

                    {q.type === 'true_false' && (
                      batchId ? (
                        <div className="space-y-1.5">
                          {q.statements.map((s, sIdx) => (
                            <div key={s.id} className="flex items-center justify-between gap-3 p-2 rounded-xl bg-white border border-slate-200 text-xs">
                              <span className="text-slate-700 flex-1">{s.text}</span>
                              <div className="flex gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const next = [...q.statements];
                                    next[sIdx] = { ...next[sIdx], isTrue: true };
                                    handleInlineUpdateManagedQuestion(batchId, q, { statements: next } as Partial<Question>);
                                  }}
                                  className={cn(
                                    'px-2.5 py-1 rounded-lg font-black text-[11px]',
                                    s.isTrue ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                                  )}
                                >
                                  Đúng
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const next = [...q.statements];
                                    next[sIdx] = { ...next[sIdx], isTrue: false };
                                    handleInlineUpdateManagedQuestion(batchId, q, { statements: next } as Partial<Question>);
                                  }}
                                  className={cn(
                                    'px-2.5 py-1 rounded-lg font-black text-[11px]',
                                    !s.isTrue ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'
                                  )}
                                >
                                  Sai
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                          {q.statements.map(s => (
                            <div key={s.id} className="flex items-start gap-1.5 text-slate-600">
                              <span className={cn('font-black shrink-0', s.isTrue ? 'text-emerald-600' : 'text-rose-600')}>
                                [{s.isTrue ? 'Đ' : 'S'}]
                              </span>
                              <span className="line-clamp-2">{s.text}</span>
                            </div>
                          ))}
                        </div>
                      )
                    )}

                    {q.type === 'short_answer' && (
                      batchId ? (
                        <div className="flex flex-wrap items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                          <span className="text-xs font-bold text-slate-500">Đáp số đúng:</span>
                          <input
                            type="text"
                            value={saDraft ? saDraft.val : String(q.correctAnswer ?? '')}
                            onChange={e => setSaDrafts(prev => ({
                              ...prev,
                              [q.id]: { val: e.target.value, unit: prev[q.id]?.unit ?? (q.unit || '') },
                            }))}
                            placeholder="Nhập đáp số..."
                            className={cn(
                              'px-2.5 py-1 rounded-lg border text-xs font-black w-28 outline-none',
                              (saDraft ? saDraft.val : String(q.correctAnswer ?? '')).trim()
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                : 'border-rose-300 bg-rose-50 text-rose-700'
                            )}
                          />
                          <span className="text-xs font-bold text-slate-500">Đơn vị:</span>
                          <input
                            type="text"
                            value={saDraft ? saDraft.unit : (q.unit || '')}
                            onChange={e => setSaDrafts(prev => ({
                              ...prev,
                              [q.id]: { val: prev[q.id]?.val ?? String(q.correctAnswer ?? ''), unit: e.target.value },
                            }))}
                            placeholder="VD: %, giờ, °C"
                            className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold w-28 outline-none"
                          />
                          {saDraft && (
                            <button
                              type="button"
                              onClick={async () => {
                                await handleInlineUpdateManagedQuestion(batchId, q, {
                                  correctAnswer: saDraft.val.trim(),
                                  unit: saDraft.unit.trim() || undefined,
                                } as Partial<Question>);
                                setSaDrafts(prev => {
                                  const copy = { ...prev };
                                  delete copy[q.id];
                                  return copy;
                                });
                              }}
                              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black"
                            >
                              Lưu đáp số
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="text-xs text-emerald-700 font-bold">
                          ✓ Đáp số: {q.correctAnswer} {q.unit || ''}
                        </div>
                      )
                    )}

                    {/* Inline explanation editor */}
                    {editingExpId === q.id && batchId ? (
                      <div className="space-y-2 bg-white p-3 rounded-xl border border-indigo-200">
                        <textarea
                          rows={2}
                          value={editingExpDraft}
                          onChange={e => setEditingExpDraft(e.target.value)}
                          placeholder="Nhập lời giải chi tiết cho học sinh..."
                          className="w-full p-2 rounded-lg border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingExpId(null)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold"
                          >
                            Hủy
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await handleInlineUpdateManagedQuestion(batchId, q, {
                                explanation: editingExpDraft.trim() || undefined,
                              });
                              setEditingExpId(null);
                            }}
                            className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black"
                          >
                            Lưu lời giải
                          </button>
                        </div>
                      </div>
                    ) : q.explanation ? (
                      <div className="text-[11px] text-slate-500 bg-white px-3 py-2 rounded-xl border border-slate-100">
                        <strong className="text-slate-700">Lời giải:</strong> {q.explanation}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {managedQuestions.length === 0 && (
                <div className="text-center py-10 text-slate-400 text-sm">
                  Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-slate-600">
                <span>Trang {managePage} / {totalPages}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={managePage <= 1}
                    onClick={() => setManagePage(p => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40"
                  >
                    ← Trước
                  </button>
                  <button
                    type="button"
                    disabled={managePage >= totalPages}
                    onClick={() => setManagePage(p => Math.min(totalPages, p + 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40"
                  >
                    Sau →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
