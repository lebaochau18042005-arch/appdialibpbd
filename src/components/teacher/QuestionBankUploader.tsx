import React, { useMemo, useRef, useState } from 'react';
import * as mammoth from 'mammoth';
import {
  Upload, FileText, CheckCircle2, AlertTriangle, Trash2, Sparkles,
  Database, Search, BookOpen, Filter, Save, Loader2, X, Layers, CheckSquare, FileCheck2
} from 'lucide-react';
import { Question, QuestionType } from '../../types';
import { KNTT_PARTS } from '../../utils/knttCurriculum';
import {
  parseQuestionBankFromHtml,
  parseQuestionBankFromText,
  getTopicForLesson,
  ParsedBankResult,
} from '../../utils/questionBankParser';
import { questionBankService, useQuestionBank } from '../../services/questionBankService';
import { extractQuestionsFromMedia, generateExamFromContext } from '../../services/ai';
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
    for (const item of content.items as any[]) {
      const y = item.transform?.[5];
      if (lastY !== null && typeof y === 'number' && Math.abs(y - lastY) > 4) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = item.str || '';
      } else {
        currentLine += (currentLine && item.str && !currentLine.endsWith(' ') ? ' ' : '') + (item.str || '');
      }
      if (typeof y === 'number') lastY = y;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
    pages.push(lines.join('\n'));
  }
  return pages.join('\n\n');
}

export default function QuestionBankUploader({ teacherName, teacherEmail }: QuestionBankUploaderProps) {
  const { allQuestions, customQuestions, batches } = useQuestionBank();
  const defaultCount = questionBankService.getDefaultQuestions().length;

  const [subTab, setSubTab] = useState<'upload' | 'manage'>('upload');

  // ── Upload Form States ──
  const [selectedLesson, setSelectedLesson] = useState<string>('auto');
  const [selectedFormat, setSelectedFormat] = useState<'auto' | QuestionType>('auto');
  const [questionFile, setQuestionFile] = useState<File | null>(null);
  const [answerFile, setAnswerFile] = useState<File | null>(null);
  const [batchTitle, setBatchTitle] = useState<string>('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseMode, setParseMode] = useState<'fast' | 'ai' | null>(null);
  const [parseError, setParseError] = useState<string>('');

  // ── Preview States ──
  const [previewQuestions, setPreviewQuestions] = useState<Question[]>([]);
  const [previewWarnings, setPreviewWarnings] = useState<string[]>([]);
  const [previewFormatFilter, setPreviewFormatFilter] = useState<'all' | QuestionType>('all');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string>('');

  // ── Manage Bank States ──
  const [manageLesson, setManageLesson] = useState<string>('all');
  const [manageFormat, setManageFormat] = useState<'all' | QuestionType>('all');
  const [manageSource, setManageSource] = useState<'all' | 'custom' | 'default'>('all');
  const [manageSearch, setManageSearch] = useState<string>('');
  const [managePage, setManagePage] = useState<number>(1);
  const PAGE_SIZE = 25;

  const qFileInputRef = useRef<HTMLInputElement>(null);
  const aFileInputRef = useRef<HTMLInputElement>(null);

  // ── Bank Stats ──
  const totalStats = useMemo(() => ({
    total: allQuestions.length,
    defaultCount,
    customCount: customQuestions.length,
    mc: allQuestions.filter(q => q.type === 'multiple_choice').length,
    tf: allQuestions.filter(q => q.type === 'true_false').length,
    sa: allQuestions.filter(q => q.type === 'short_answer').length,
  }), [allQuestions, customQuestions, defaultCount]);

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
    for (const q of allQuestions) {
      if (q.lesson) counts[q.lesson] = (counts[q.lesson] || 0) + 1;
    }
    return counts;
  }, [allQuestions]);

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
    setParseError('');
    setSaveMessage('');

    try {
      const ext = questionFile.name.split('.').pop()?.toLowerCase() || '';
      let aiQuestions: Question[] = [];

      if (ext === 'pdf' || ['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
        aiQuestions = await extractQuestionsFromMedia(questionFile);
      } else if (ext === 'docx') {
        const buf = await questionFile.arrayBuffer();
        const res = await mammoth.extractRawText({ arrayBuffer: buf });
        let combined = res.value;
        if (answerFile) {
          const aExt = answerFile.name.split('.').pop()?.toLowerCase() || '';
          const aText = aExt === 'docx'
            ? (await mammoth.extractRawText({ arrayBuffer: await answerFile.arrayBuffer() })).value
            : await answerFile.text();
          combined += `\n\n--- ĐÁP ÁN KÈM THEO ---\n${aText}`;
        }
        aiQuestions = await generateExamFromContext(combined);
      } else {
        const txt = await questionFile.text();
        aiQuestions = await generateExamFromContext(txt);
      }

      const prefix = `gv_ai_${Date.now().toString(36)}`;
      const normalized = aiQuestions.map((q, idx) => {
        const lesson = selectedLesson !== 'auto' ? selectedLesson : (q.lesson || 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ');
        const topic = getTopicForLesson(lesson);
        const type = selectedFormat !== 'auto' ? selectedFormat : q.type;
        return {
          ...q,
          id: `${prefix}_${idx + 1}`,
          type,
          lesson,
          topic,
        } as Question;
      });

      if (normalized.length === 0) {
        setParseError('AI không trích xuất được câu hỏi nào từ file này.');
      } else {
        setPreviewQuestions(normalized);
        setPreviewWarnings([]);
        setPreviewFormatFilter('all');
      }
    } catch (err: any) {
      setParseError(err?.message || 'Lỗi khi gọi AI bóc tách. Hãy kiểm tra API Key Gemini hoặc dùng "Bóc tách nhanh".');
    } finally {
      setIsParsing(false);
      setParseMode(null);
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

  const handleSaveToBank = async () => {
    if (previewQuestions.length === 0) return;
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
        questions: previewQuestions,
      });

      const savedCount = previewQuestions.length;
      setSaveMessage(
        syncedToCloud
          ? `✅ Đã lưu thành công ${savedCount} câu hỏi vào Ngân hàng App và đồng bộ lên hệ thống! Học sinh có thể luyện tập ngay theo Bài học & Dạng thức.`
          : `✅ Đã lưu ${savedCount} câu hỏi vào Ngân hàng cục bộ trên trình duyệt (đang chờ đồng bộ đám mây).`
      );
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

  // ── Preview filtered list & stats ──
  const previewStats = useMemo(() => ({
    total: previewQuestions.length,
    mc: previewQuestions.filter(q => q.type === 'multiple_choice').length,
    tf: previewQuestions.filter(q => q.type === 'true_false').length,
    sa: previewQuestions.filter(q => q.type === 'short_answer').length,
  }), [previewQuestions]);

  const filteredPreview = useMemo(
    () => previewFormatFilter === 'all'
      ? previewQuestions
      : previewQuestions.filter(q => q.type === previewFormatFilter),
    [previewQuestions, previewFormatFilter]
  );

  // ── Manage filtered list ──
  const managedQuestions = useMemo(() => {
    const qLower = manageSearch.trim().toLowerCase();
    return allQuestions.filter(q => {
      const isCustom = customQuestionBatchMap.has(q.id);
      if (manageSource === 'custom' && !isCustom) return false;
      if (manageSource === 'default' && isCustom) return false;
      if (manageLesson !== 'all' && q.lesson !== manageLesson) return false;
      if (manageFormat !== 'all' && q.type !== manageFormat) return false;
      if (qLower) {
        const matchText = (q.text || '').toLowerCase().includes(qLower) ||
          (q.lesson || '').toLowerCase().includes(qLower) ||
          (q.explanation || '').toLowerCase().includes(qLower);
        if (!matchText) return false;
      }
      return true;
    });
  }, [allQuestions, customQuestionBatchMap, manageSource, manageLesson, manageFormat, manageSearch]);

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
                Tải file Word/PDF/TXT theo từng bài học — tự động phân loại 3 dạng thức và đồng bộ ngay vào mục Luyện tập của học sinh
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
              <Layers size={14} /> Quản lý ({totalStats.total})
            </button>
          </div>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-500 uppercase">Tổng câu hỏi App</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{totalStats.total}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {totalStats.defaultCount} mặc định • <span className="text-emerald-600 font-bold">+{totalStats.customCount} GV tải lên</span>
            </div>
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
            {/* Bước 1: Chọn bài học & dạng thức */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                  1. Chọn Bài học (SGK Kết nối tri thức)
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
                  {KNTT_PARTS.map(part => (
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
                  Nếu file chỉ chứa câu hỏi của 1 bài (vd: Bài 7), hãy chọn đúng Bài 7 để gắn chuẩn 100%.
                </p>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                  2. Chọn Dạng thức câu hỏi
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
                  accept=".docx,.txt,.md"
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
                  <><Loader2 size={18} className="animate-spin" /> AI đang phân tích...</>
                ) : (
                  <><Sparkles size={18} /> 🤖 Bóc tách bằng AI (PDF scan/Ảnh)</>
                )}
              </button>
            </div>
          </div>

          {/* ── Bước 3: Xem trước & chỉnh sửa trước khi lưu ── */}
          {previewQuestions.length > 0 && (
            <div className="bg-white rounded-3xl border-2 border-emerald-200 shadow-sm p-6 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <CheckCircle2 className="text-emerald-600" size={20} />
                    Xem trước & Xác nhận ({previewStats.total} câu hỏi)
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
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => { setPreviewQuestions([]); setPreviewWarnings([]); }}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs"
                  >
                    Hủy xem trước
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleSaveToBank}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg shadow-emerald-200 flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    Lưu {previewStats.total} câu vào Ngân hàng App
                  </button>
                </div>
              </div>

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

              {/* Warnings */}
              {previewWarnings.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs space-y-1">
                  <div className="font-black flex items-center gap-1.5">
                    <AlertTriangle size={14} /> Lưu ý khi bóc tách:
                  </div>
                  {previewWarnings.map((w, i) => (
                    <div key={i}>• {w}</div>
                  ))}
                </div>
              )}

              {/* Preview format filter pills */}
              <div className="flex flex-wrap gap-2">
                {([
                  { val: 'all', label: `Tất cả (${previewStats.total})` },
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
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Preview cards */}
              <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
                {filteredPreview.map((q, idx) => (
                  <div key={q.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-3">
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
                              onClick={() => updatePreviewQuestion(q.id, item => ({ ...item, correctAnswerIndex: oIdx } as Question))}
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
                                  return { ...item, statements: next };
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
                                  return { ...item, statements: next };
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
                          onChange={e => updatePreviewQuestion(q.id, item => ({ ...item, correctAnswer: e.target.value } as Question))}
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
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════ SUB-TAB 2: MANAGE ═══════════════════ */}
      {subTab === 'manage' && (
        <div className="space-y-6">
          {/* Uploaded Batches */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-base font-black text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen size={18} className="text-emerald-600" />
              Các file câu hỏi Giáo viên đã tải lên ({batches.length} đợt)
            </h3>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {batches.map(batch => {
                  const bMc = batch.questions.filter(q => q.type === 'multiple_choice').length;
                  const bTf = batch.questions.filter(q => q.type === 'true_false').length;
                  const bSa = batch.questions.filter(q => q.type === 'short_answer').length;
                  return (
                    <div key={batch.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm text-slate-900 truncate">{batch.title}</div>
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
                            questionBankService.deleteBatch(batch.id);
                          }
                        }}
                        title="Xóa đợt tải lên này"
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Filter & Browse All Questions */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Filter size={17} className="text-indigo-600" />
                Tra cứu Ngân hàng câu hỏi ({managedQuestions.length} câu khớp bộ lọc)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <select
                value={manageLesson}
                onChange={e => { setManageLesson(e.target.value); setManagePage(1); }}
                className="md:col-span-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Tất cả bài học ({allQuestions.length} câu)</option>
                {KNTT_PARTS.map(part => (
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
                onChange={e => { setManageSource(e.target.value as any); setManagePage(1); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 outline-none"
              >
                <option value="all">Mọi nguồn ({allQuestions.length})</option>
                <option value="custom">GV tải lên ({customQuestions.length})</option>
                <option value="default">Mặc định App ({defaultCount})</option>
              </select>
            </div>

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

            {/* Question list */}
            <div className="space-y-2.5">
              {pagedQuestions.map((q, idx) => {
                const batchId = customQuestionBatchMap.get(q.id);
                const globalIndex = (managePage - 1) * PAGE_SIZE + idx + 1;
                return (
                  <div key={`${q.id}_${globalIndex}`} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 space-y-2">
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
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                          {q.lesson}
                        </span>
                        {batchId ? (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                            GV tải lên
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                            Mặc định
                          </span>
                        )}
                      </div>

                      {batchId && (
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
                      )}
                    </div>

                    <p className="text-sm font-semibold text-slate-800 whitespace-pre-wrap">{q.text}</p>

                    {q.type === 'multiple_choice' && (
                      <div className="text-xs text-emerald-700 font-bold">
                        ✓ Đáp án đúng: {String.fromCharCode(65 + q.correctAnswerIndex)}. {q.options[q.correctAnswerIndex]}
                      </div>
                    )}
                    {q.type === 'true_false' && (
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
                    )}
                    {q.type === 'short_answer' && (
                      <div className="text-xs text-emerald-700 font-bold">
                        ✓ Đáp số: {q.correctAnswer} {q.unit || ''}
                      </div>
                    )}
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
