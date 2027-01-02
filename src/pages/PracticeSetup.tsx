import LearningTools from '../components/LearningTools';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen, Target, Play, FileCheck2, FileText, Search,
  CheckSquare, Zap, Library, Sparkles, AlertCircle, ChevronDown, X,
  Calculator, Map
} from 'lucide-react';
import { lessons, topics, KNTT_PARTS } from '../data';
import { GradeLevel, GRADE_META, getLessonGrade, getPartsByGrade } from '../utils/knttCurriculum';
import { useQuestionBank } from '../services/questionBankService';
import { cn } from '../utils/cn';
import AITutorChatbot from '../components/ai/AITutorChatbot';
import GeoFormulasModal from '../components/exam/GeoFormulasModal';
import InteractiveMapModal from '../components/exam/InteractiveMapModal';
import { libraryService, LibraryFile } from '../services/libraryService';
import { useAuth } from '../contexts/AuthContext';

// ── Keyword matcher: score a library file based on selection term ──────────────
function scoreMatch(file: LibraryFile, query: string): number {
  if (!query) return 0;
  const q = query.toLowerCase();
  const title = file.title.toLowerCase();
  const name = file.fileName.toLowerCase();
  // Exact substring match in title = high score
  if (title.includes(q)) return 10;
  // Check significant keywords individually
  const keywords = q.split(/[\s,/–-]+/).filter(k => k.length > 2);
  let score = 0;
  for (const kw of keywords) {
    if (title.includes(kw)) score += 3;
    if (name.includes(kw)) score += 1;
  }
  return score;
}

type FormatFilter = 'all' | 'multiple_choice' | 'true_false' | 'short_answer';

export default function PracticeSetup() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') as 'lesson' | 'topic' | 'format' || 'lesson';

  const [mode, setMode] = useState<'lesson' | 'topic' | 'format'>(initialMode);
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'all'>(12);
  const [selection, setSelection] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<FormatFilter>('all');
  const [selectedLessonForFormat, setSelectedLessonForFormat] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [questionCount, setQuestionCount] = useState<string>('20');
  const [useAI, setUseAI] = useState(false);
  const [libraryFiles, setLibraryFiles] = useState<LibraryFile[]>([]);
  const [selectedLibraryFileId, setSelectedLibraryFileId] = useState<string>('');
  const [autoMatchDismissed, setAutoMatchDismissed] = useState(false);
  const [isFormulasOpen, setIsFormulasOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const navigate = useNavigate();

  const { user, isTeacherMode, profile } = useAuth();
  const { allQuestions } = useQuestionBank();

  useEffect(() => {
    const authorId = isTeacherMode ? user?.uid : (profile as any)?.creatorId;
    const unsubFiles = libraryService.subscribeToFiles(authorId, setLibraryFiles);
    return () => unsubFiles();
  }, [isTeacherMode, user, profile]);

  // ── Precompute question bank breakdown by lesson, topic, format, and grade ──
  const bankStats = useMemo(() => {
    const empty = () => ({ total: 0, multiple_choice: 0, true_false: 0, short_answer: 0 });
    const byLesson: Record<string, { total: number; multiple_choice: number; true_false: number; short_answer: number }> = {};
    const byTopic: Record<string, { total: number; multiple_choice: number; true_false: number; short_answer: number }> = {};
    const byGrade: Record<GradeLevel, number> = { 10: 0, 11: 0, 12: 0 };
    const byFormat: Record<string, { total: number; byLesson: Record<string, number> }> = {
      multiple_choice: { total: 0, byLesson: {} },
      true_false: { total: 0, byLesson: {} },
      short_answer: { total: 0, byLesson: {} },
    };

    for (const q of allQuestions) {
      const g = getLessonGrade(q.lesson, q.topic);
      byGrade[g] = (byGrade[g] || 0) + 1;

      if (q.lesson) {
        if (!byLesson[q.lesson]) byLesson[q.lesson] = empty();
        byLesson[q.lesson].total++;
        byLesson[q.lesson][q.type]++;
      }
      if (q.topic) {
        if (!byTopic[q.topic]) byTopic[q.topic] = empty();
        byTopic[q.topic].total++;
        byTopic[q.topic][q.type]++;
      }
      if (byFormat[q.type]) {
        byFormat[q.type].total++;
        if (q.lesson) {
          byFormat[q.type].byLesson[q.lesson] = (byFormat[q.type].byLesson[q.lesson] || 0) + 1;
        }
      }
    }
    return { byLesson, byTopic, byFormat, byGrade };
  }, [allQuestions]);

  const visibleParts = useMemo(() => getPartsByGrade(selectedGrade), [selectedGrade]);
  const visibleTopics = useMemo(() => {
    if (selectedGrade === 'all') return topics;
    return topics.filter(t => getLessonGrade(undefined, t) === selectedGrade);
  }, [selectedGrade]);

  const activeScopeStats = useMemo(() => {
    const zero = { total: 0, multiple_choice: 0, true_false: 0, short_answer: 0 };
    if (!selection) return zero;
    if (mode === 'lesson') return bankStats.byLesson[selection] || zero;
    if (mode === 'topic') return bankStats.byTopic[selection] || zero;
    return zero;
  }, [mode, selection, bankStats]);

  const availableCount = useMemo(() => {
    if (!selection) return 0;
    if (mode === 'lesson' || mode === 'topic') {
      return selectedFormat === 'all'
        ? activeScopeStats.total
        : activeScopeStats[selectedFormat];
    }
    if (mode === 'format') {
      const f = bankStats.byFormat[selection];
      if (!f) return 0;
      return selectedLessonForFormat ? (f.byLesson[selectedLessonForFormat] || 0) : f.total;
    }
    return 0;
  }, [mode, selection, selectedFormat, selectedLessonForFormat, activeScopeStats, bankStats]);

  // ── Auto-match library file when selection changes ─────────────────────────
  // Include both Word and PDF files
  const wordFiles = useMemo(
    () => libraryFiles.filter(f =>
      f.fileType === 'word' || f.fileType === 'pdf' ||
      f.fileName.endsWith('.docx') || f.fileName.endsWith('.doc') || f.fileName.endsWith('.pdf')
    ),
    [libraryFiles]
  );

  const autoMatchedFile = useMemo<LibraryFile | null>(() => {
    if (!selection || mode === 'format') return null;
    let best: LibraryFile | null = null;
    let bestScore = 0;
    for (const file of wordFiles) {
      const s = scoreMatch(file, selection);
      if (s > bestScore) { bestScore = s; best = file; }
    }
    return bestScore >= 3 ? best : null;
  }, [selection, wordFiles, mode]);

  // Auto-select matched file when useAI is enabled and a match is found
  useEffect(() => {
    if (useAI && autoMatchedFile && !autoMatchDismissed) {
      setSelectedLibraryFileId(autoMatchedFile.id);
    }
  }, [useAI, autoMatchedFile, autoMatchDismissed]);

  // Reset sub-filters & auto-match dismissed when selection or mode changes
  useEffect(() => {
    setAutoMatchDismissed(false);
    setSelectedLibraryFileId('');
    setSelectedFormat('all');
    setSelectedLessonForFormat('');
  }, [selection, mode]);

  const handleStart = () => {
    if (!selection) return;
    const params = new URLSearchParams({
      mode,
      filter: selection,
      count: questionCount,
      useAI: String(useAI),
      libraryFileId: selectedLibraryFileId,
    });
    if ((mode === 'lesson' || mode === 'topic') && selectedFormat !== 'all') {
      params.set('format', selectedFormat);
    }
    if (mode === 'format' && selectedLessonForFormat) {
      params.set('lesson', selectedLessonForFormat);
    }
    navigate(`/quiz?${params.toString()}`);
  };

  const getFormatDisplay = (fmt: string) => {
    if (fmt === 'multiple_choice') return 'Trắc nghiệm nhiều lựa chọn';
    if (fmt === 'true_false') return 'Trắc nghiệm đúng/sai';
    if (fmt === 'short_answer') return 'Trả lời ngắn / Điền khuyết';
    return fmt;
  };

  const formats = ['multiple_choice', 'true_false', 'short_answer'];

  // Determine AI source mode
  const aiSourceDoc = useAI && selectedLibraryFileId;
  const aiSourceAuto = useAI && !selectedLibraryFileId;
  const selectedFile = wordFiles.find(f => f.id === selectedLibraryFileId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto pb-20 md:pb-0"
    >
      <h1 className="text-2xl font-black mb-4" style={{ color: '#e2e8f0', letterSpacing: '-0.02em' }}>
        Thiết lập bài luyện tập
      </h1>

      <LearningTools />

      {/* Trợ thủ tra cứu nhanh */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <button
          type="button"
          onClick={() => setIsMapOpen(true)}
          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all flex items-center justify-center gap-2 text-xs font-bold shadow-sm"
        >
          <Map size={15} className="text-cyan-400" />
          🗺️ Tra cứu 34 Tỉnh & 6 Vùng mới (TT17)
        </button>
        <button
          type="button"
          onClick={() => setIsFormulasOpen(true)}
          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all flex items-center justify-center gap-2 text-xs font-bold shadow-sm"
        >
          <Calculator size={15} className="text-cyan-400" />
          📐 Sổ tay Công thức & Máy tính Địa lí
        </button>
      </div>

      {/* Quick-start Đúng/Sai banner */}
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-5 p-4 rounded-2xl cursor-pointer group"
        style={{
          background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
          boxShadow: '0 8px 32px rgba(14,165,233,0.35)',
        }}
        onClick={() => {
          setMode('format');
          setSelection('true_false');
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,255,255,0.2)' }}>
            <CheckSquare className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-white font-black text-base">Luyện dạng Đúng/Sai (Phần II)</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.25)', color: 'white' }}>
                CHUẨN MA TRẬN 2025
              </span>
            </div>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Biểu đồ • Bảng số liệu • 4 mệnh đề đúng/sai • Bám sát TT 17/2025
            </p>
          </div>
          <div className="flex items-center gap-1 text-white text-xs font-bold px-3 py-2 rounded-xl shrink-0"
            style={{ background: 'rgba(255,255,255,0.2)' }}>
            <Zap className="w-3.5 h-3.5" /> Bắt đầu ngay
          </div>
        </div>
      </motion.div>

      {/* Main card */}
      <div
        className="rounded-2xl p-6 space-y-6"
        style={{
          background: 'rgba(11,22,40,0.85)',
          border: '1px solid rgba(0,191,255,0.15)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* Mode tabs */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest mb-3"
            style={{ color: 'rgba(0,191,255,0.5)' }}>
            ◈ Chế độ luyện tập
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { val: 'lesson', label: 'Theo bài học', icon: BookOpen },
              { val: 'topic', label: 'Theo chủ đề', icon: Target },
              { val: 'format', label: 'Theo dạng thức', icon: FileCheck2 },
            ].map(({ val, label, icon: Icon }) => (
              <button
                key={val}
                onClick={() => { setMode(val as any); setSelection(''); }}
                className="flex flex-col items-center justify-center p-4 rounded-xl transition-all"
                style={{
                  border: `2px solid ${mode === val ? 'rgba(0,191,255,0.6)' : 'rgba(0,191,255,0.12)'}`,
                  background: mode === val ? 'rgba(0,191,255,0.1)' : 'rgba(255,255,255,0.03)',
                  color: mode === val ? '#00bfff' : 'rgba(148,163,184,0.7)',
                  boxShadow: mode === val ? '0 0 16px rgba(0,191,255,0.1)' : 'none',
                }}
              >
                <Icon className="w-5 h-5 mb-2" />
                <span className="font-semibold text-xs text-center">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selection list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-black uppercase tracking-widest text-cyan-400">
              ◈ {mode === 'lesson' ? 'CHỌN BÀI HỌC' : mode === 'topic' ? 'CHỌN CHỦ ĐỀ' : 'CHỌN DẠNG THỨC CÂU HỎI'}
            </label>
            {mode !== 'format' && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="text-xs p-2 pl-7 rounded-lg outline-none w-36"
                  style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(0,191,255,0.2)',
                    color: '#e2e8f0',
                  }}
                />
                <Search className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2"
                  style={{ color: 'rgba(0,191,255,0.4)' }} />
              </div>
            )}
          </div>

          {mode !== 'format' && (
            <div className="mb-3 space-y-2.5">
              <div className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-950/70 via-slate-900 to-slate-900 border border-emerald-500/30 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">📚</span>
                  <div>
                    <span className="text-emerald-300 font-bold block leading-tight">
                      SGK Kết nối tri thức – Đủ 3 Khối (Lớp 10, 11, 12)
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {selectedGrade === 'all'
                        ? 'Ôn thi TN THPT 2026: 34 tỉnh/thành mới + Trọng tâm Lớp 10 & Lớp 11'
                        : GRADE_META[selectedGrade].description}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-300 font-black px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 shrink-0">
                  {selectedGrade === 'all' ? `${allQuestions.length} CÂU` : `${bankStats.byGrade[selectedGrade]} CÂU`}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {([12, 11, 10, 'all'] as Array<GradeLevel | 'all'>).map((g) => {
                  const active = selectedGrade === g;
                  const count = g === 'all' ? allQuestions.length : bankStats.byGrade[g];
                  const label = g === 'all' ? 'Tất cả 3 khối' : GRADE_META[g].shortLabel;
                  return (
                    <button
                      key={String(g)}
                      type="button"
                      onClick={() => {
                        setSelectedGrade(g);
                        setSearchTerm('');
                      }}
                      className="px-2.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between gap-1.5"
                      style={{
                        border: `1.5px solid ${active ? 'rgba(16,185,129,0.75)' : 'rgba(148,163,184,0.2)'}`,
                        background: active ? 'rgba(16,185,129,0.16)' : 'rgba(15,23,42,0.55)',
                        color: active ? '#6ee7b7' : '#cbd5e1',
                      }}
                    >
                      <span>{label}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-900/70 text-cyan-300">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {mode === 'lesson' ? (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
              {visibleParts.map(part => {
                const matchedLessons = part.lessons.filter(item =>
                  item.toLowerCase().includes(searchTerm.toLowerCase())
                );
                if (matchedLessons.length === 0) return null;
                const partTotal = matchedLessons.reduce(
                  (sum, l) => sum + (bankStats.byLesson[l]?.total || 0),
                  0
                );
                return (
                  <div key={part.id} className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400/90">
                        {part.title}
                      </span>
                      {partTotal > 0 && (
                        <span className="text-[10px] font-bold text-slate-400">
                          {partTotal} câu
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {matchedLessons.map(item => {
                        const isSelected = selection === item;
                        const hasLibraryMatch = wordFiles.some(f => scoreMatch(f, item) >= 3);
                        const stats = bankStats.byLesson[item] || { total: 0, multiple_choice: 0, true_false: 0, short_answer: 0 };
                        return (
                          <button
                            key={item}
                            onClick={() => setSelection(item)}
                            className="text-left p-3 rounded-xl transition-all text-sm font-medium flex flex-col gap-1.5"
                            style={{
                              border: `2px solid ${isSelected ? 'rgba(0,191,255,0.6)' : 'rgba(0,191,255,0.1)'}`,
                              background: isSelected ? 'rgba(0,191,255,0.1)' : 'rgba(255,255,255,0.03)',
                              color: isSelected ? '#00bfff' : 'rgba(203,213,225,0.85)',
                              boxShadow: isSelected ? '0 0 12px rgba(0,191,255,0.1)' : 'none',
                            }}
                          >
                            <div className="flex items-start justify-between gap-2 w-full">
                              <span className="flex-1 leading-snug">{item}</span>
                              <div className="flex items-center gap-1 shrink-0">
                                {stats.total > 0 && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-800/90 text-cyan-300 border border-cyan-500/20">
                                    {stats.total} câu
                                  </span>
                                )}
                                {hasLibraryMatch && (
                                  <span title="Có tài liệu thư viện phù hợp">
                                    <Library size={11} style={{ color: 'rgba(168,85,247,0.7)' }} />
                                  </span>
                                )}
                              </div>
                            </div>
                            {stats.total > 0 && (
                              <div className="flex flex-wrap items-center gap-1">
                                {stats.multiple_choice > 0 && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/20">
                                    TN: {stats.multiple_choice}
                                  </span>
                                )}
                                {stats.true_false > 0 && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/20">
                                    Đ/S: {stats.true_false}
                                  </span>
                                )}
                                {stats.short_answer > 0 && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                                    TLN: {stats.short_answer}
                                  </span>
                                )}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {(mode === 'topic' ? visibleTopics : formats)
                .filter(item => mode === 'format' || item.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(item => {
                  const isSelected = selection === item;
                  const hasLibraryMatch = mode !== 'format' && wordFiles.some(f => scoreMatch(f, item) >= 3);
                  const topicStat = mode === 'topic' ? (bankStats.byTopic[item] || { total: 0, multiple_choice: 0, true_false: 0, short_answer: 0 }) : null;
                  const qCount = mode === 'topic'
                    ? (topicStat?.total || 0)
                    : (bankStats.byFormat[item]?.total || 0);
                  const formatPartLabel = item === 'multiple_choice' ? 'Phần I' : item === 'true_false' ? 'Phần II' : 'Phần III';
                  return (
                    <button
                      key={item}
                      onClick={() => setSelection(item)}
                      className="text-left p-3.5 rounded-xl transition-all text-sm font-medium flex flex-col gap-1.5"
                      style={{
                        border: `2px solid ${isSelected ? 'rgba(0,191,255,0.6)' : item === 'true_false' && mode === 'format' ? 'rgba(20,184,166,0.35)' : 'rgba(0,191,255,0.1)'}`,
                        background: isSelected ? 'rgba(0,191,255,0.1)' : 'rgba(255,255,255,0.03)',
                        color: isSelected ? '#00bfff' : 'rgba(203,213,225,0.8)',
                        boxShadow: isSelected ? '0 0 12px rgba(0,191,255,0.1)' : 'none',
                      }}
                    >
                      <div className="flex items-center gap-2 w-full">
                        {item === 'true_false' && mode === 'format' && (
                          <CheckSquare size={14} style={{ color: '#14b8a6', flexShrink: 0 }} />
                        )}
                        <span className="flex-1">{mode === 'format' ? getFormatDisplay(item) : item}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {qCount > 0 && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-800/90 text-cyan-300 border border-cyan-500/20">
                              {qCount} câu
                            </span>
                          )}
                          {mode === 'format' && (
                            <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full"
                              style={{
                                background: item === 'true_false' ? 'rgba(20,184,166,0.2)' : item === 'short_answer' ? 'rgba(245,158,11,0.2)' : 'rgba(14,165,233,0.2)',
                                color: item === 'true_false' ? '#14b8a6' : item === 'short_answer' ? '#fbbf24' : '#38bdf8',
                              }}>{formatPartLabel}</span>
                          )}
                          {hasLibraryMatch && mode === 'topic' && (
                            <span title="Có tài liệu thư viện phù hợp">
                              <Library size={11} style={{ color: 'rgba(168,85,247,0.7)' }} />
                            </span>
                          )}
                        </div>
                      </div>
                      {topicStat && topicStat.total > 0 && (
                        <div className="flex flex-wrap items-center gap-1">
                          {topicStat.multiple_choice > 0 && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/20">
                              TN: {topicStat.multiple_choice}
                            </span>
                          )}
                          {topicStat.true_false > 0 && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/20">
                              Đ/S: {topicStat.true_false}
                            </span>
                          )}
                          {topicStat.short_answer > 0 && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                              TLN: {topicStat.short_answer}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
            </div>
          )}
        </div>

        {/* Sub-filter: Chọn dạng thức theo bài học / chủ đề */}
        {selection && (mode === 'lesson' || mode === 'topic') && (
          <div className="rounded-xl p-3.5 space-y-2.5" style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(0,191,255,0.15)' }}>
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-cyan-400">
                ◈ Lọc theo dạng thức câu hỏi
              </label>
              <span className="text-[10px] font-bold text-slate-400">
                Tổng: {activeScopeStats.total} câu
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {([
                { val: 'all', label: 'Tất cả dạng thức', count: activeScopeStats.total, accent: '#00bfff' },
                { val: 'multiple_choice', label: 'Phần I: Trắc nghiệm', count: activeScopeStats.multiple_choice, accent: '#38bdf8' },
                { val: 'true_false', label: 'Phần II: Đúng/Sai', count: activeScopeStats.true_false, accent: '#14b8a6' },
                { val: 'short_answer', label: 'Phần III: Trả lời ngắn', count: activeScopeStats.short_answer, accent: '#fbbf24' },
              ] as const).map(opt => {
                const isSelectedFmt = selectedFormat === opt.val;
                const isDisabled = !useAI && opt.val !== 'all' && opt.count === 0;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => setSelectedFormat(opt.val)}
                    className="p-2.5 rounded-xl text-left transition-all disabled:opacity-35 disabled:cursor-not-allowed"
                    style={{
                      border: `1.5px solid ${isSelectedFmt ? opt.accent : 'rgba(148,163,184,0.18)'}`,
                      background: isSelectedFmt ? 'rgba(0,191,255,0.12)' : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    <div className="text-[11px] font-bold leading-tight" style={{ color: isSelectedFmt ? opt.accent : '#cbd5e1' }}>
                      {opt.label}
                    </div>
                    <div className="text-[10px] font-semibold mt-1 text-slate-400">
                      {opt.count} câu
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sub-filter: Lọc theo bài học khi đang ở chế độ Theo dạng thức */}
        {selection && mode === 'format' && (
          <div className="rounded-xl p-3.5 space-y-2" style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(0,191,255,0.15)' }}>
            <label className="block text-xs font-black uppercase tracking-widest text-cyan-400">
              ◈ Lọc theo bài học (tùy chọn)
            </label>
            <select
              value={selectedLessonForFormat}
              onChange={e => setSelectedLessonForFormat(e.target.value)}
              className="w-full p-2.5 rounded-xl text-xs sm:text-sm outline-none transition-all"
              style={{
                background: 'rgba(0,0,0,0.45)',
                border: '1px solid rgba(0,191,255,0.2)',
                color: '#e2e8f0',
              }}
            >
              <option value="">
                Tất cả bài học ({bankStats.byFormat[selection]?.total || 0} câu)
              </option>
              {KNTT_PARTS.map(part => {
                const partLessons = part.lessons.filter(
                  l => useAI || (bankStats.byFormat[selection]?.byLesson[l] || 0) > 0
                );
                if (partLessons.length === 0) return null;
                return (
                  <optgroup key={part.id} label={part.title}>
                    {partLessons.map(l => {
                      const cnt = bankStats.byFormat[selection]?.byLesson[l] || 0;
                      return (
                        <option key={l} value={l}>
                          {l} ({cnt} câu)
                        </option>
                      );
                    })}
                  </optgroup>
                );
              })}
            </select>
          </div>
        )}

        {/* Question count */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-black uppercase tracking-widest"
              style={{ color: 'rgba(0,191,255,0.5)' }}>
              ◈ Số lượng câu hỏi
            </label>
            {selection && !useAI && (
              <span className="text-[11px] font-bold text-emerald-400">
                Ngân hàng có {availableCount} câu phù hợp
              </span>
            )}
          </div>
          <select
            value={questionCount}
            onChange={e => setQuestionCount(e.target.value)}
            className="w-full p-3 rounded-xl outline-none transition-all"
            style={{
              background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(0,191,255,0.2)',
              color: '#e2e8f0',
            }}
          >
            <option value="10">10 câu</option>
            <option value="20">20 câu</option>
            <option value="30">30 câu</option>
            <option value="40">40 câu</option>
            <option value="all">Tất cả{selection && !useAI ? ` (${availableCount} câu)` : ''}</option>
          </select>
        </div>

        {/* AI Section */}
        <div
          className="rounded-2xl p-4 space-y-4"
          style={{
            background: useAI ? 'rgba(14,165,233,0.07)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${useAI ? 'rgba(0,191,255,0.3)' : 'rgba(0,191,255,0.1)'}`,
            transition: 'all 0.3s ease',
          }}
        >
          {/* Toggle */}
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={useAI}
                onChange={e => setUseAI(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                style={{
                  background: useAI ? 'linear-gradient(135deg,#0ea5e9,#14b8a6)' : 'rgba(100,116,139,0.4)',
                  boxShadow: useAI ? '0 0 12px rgba(14,165,233,0.5)' : 'none',
                }} />
            </div>
            <div className="flex-1">
              <span className="text-sm font-black block" style={{ color: useAI ? '#00bfff' : '#e2e8f0' }}>
                🤖 Sử dụng AI tạo câu hỏi mới
              </span>
              <span className="text-xs" style={{ color: 'rgba(148,163,184,0.6)' }}>
                AI biên soạn câu hỏi bám sát nội dung, chuẩn cấu trúc 2025
              </span>
            </div>
          </label>

          {/* AI source details */}
          <AnimatePresence>
            {useAI && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3 overflow-hidden"
              >
                {/* Auto-match notification */}
                {autoMatchedFile && !autoMatchDismissed && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{
                      background: 'rgba(168,85,247,0.12)',
                      border: '1px solid rgba(168,85,247,0.35)',
                    }}
                  >
                    <Library size={16} style={{ color: '#c084fc', flexShrink: 0 }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black" style={{ color: '#c084fc' }}>
                        📚 Tìm thấy tài liệu phù hợp trong Thư viện!
                      </p>
                      <p className="text-[11px] truncate mt-0.5" style={{ color: 'rgba(192,132,252,0.7)' }}>
                        {autoMatchedFile.title}
                      </p>
                    </div>
                    <button
                      onClick={() => { setAutoMatchDismissed(true); setSelectedLibraryFileId(''); }}
                      title="Bỏ qua, AI tự tạo"
                      style={{ color: 'rgba(192,132,252,0.5)' }}
                    >
                      <X size={14} />
                    </button>
                  </motion.div>
                )}

                {/* Library file selector */}
                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider mb-2"
                    style={{ color: 'rgba(0,191,255,0.5)' }}>
                    <FileText size={11} />
                    Nguồn tài liệu cho AI
                  </label>

                  <select
                    value={selectedLibraryFileId}
                    onChange={e => { setSelectedLibraryFileId(e.target.value); setAutoMatchDismissed(true); }}
                    className="w-full text-sm p-3 rounded-xl outline-none transition-all"
                    style={{
                      background: 'rgba(0,0,0,0.4)',
                      border: `1px solid ${selectedLibraryFileId ? 'rgba(168,85,247,0.4)' : 'rgba(0,191,255,0.2)'}`,
                      color: '#e2e8f0',
                    }}
                  >
                    <option value="">🤖 AI tự tạo (không cần tài liệu)</option>
                    {wordFiles.map(f => (
                      <option key={f.id} value={f.id}>
                        {f.fileType === 'pdf' || f.fileName.endsWith('.pdf') ? '🔴 PDF' : '📄 Word'} — {f.title}
                        {autoMatchedFile?.id === f.id ? ' ✨ (Gợi ý)' : ''}
                      </option>
                    ))}
                  </select>

                  {/* AI source indicator */}
                  <div className="mt-2 flex items-start gap-2 text-[11px] rounded-lg p-2.5"
                    style={{
                      background: aiSourceDoc ? 'rgba(168,85,247,0.08)' : 'rgba(14,165,233,0.08)',
                      border: `1px solid ${aiSourceDoc ? 'rgba(168,85,247,0.2)' : 'rgba(0,191,255,0.15)'}`,
                    }}
                  >
                    {aiSourceDoc ? (
                      <>
                        <Library size={12} style={{ color: '#c084fc', flexShrink: 0, marginTop: 1 }} />
                        <span style={{ color: 'rgba(192,132,252,0.8)' }}>
                          AI sẽ dựa trên tài liệu <strong style={{ color: '#c084fc' }}>"{selectedFile?.title}"</strong> để biên soạn câu hỏi bám sát nội dung.
                        </span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={12} style={{ color: '#00bfff', flexShrink: 0, marginTop: 1 }} />
                        <span style={{ color: 'rgba(0,191,255,0.7)' }}>
                          AI sẽ <strong style={{ color: '#00bfff' }}>tự biên soạn</strong> câu hỏi dựa trên kiến thức địa lí 2025. Hỗ trợ tải tài liệu <strong style={{ color: '#00bfff' }}>Word (.docx) và PDF</strong>.
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Start button */}
        <button
          onClick={handleStart}
          disabled={!selection}
          className="w-full py-4 rounded-xl font-black text-base transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: selection ? 'linear-gradient(135deg, #0ea5e9, #14b8a6)' : 'rgba(100,116,139,0.3)',
            color: 'white',
            boxShadow: selection ? '0 4px 20px rgba(14,165,233,0.45)' : 'none',
            transform: 'translateY(0)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => { if (selection) (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
        >
          <Play size={18} />
          {selection
            ? useAI
              ? aiSourceDoc ? `🤖 AI tạo từ tài liệu "${selectedFile?.title?.slice(0, 20)}..."` : '🤖 AI tự tạo câu hỏi'
              : 'Bắt đầu làm bài'
            : 'Vui lòng chọn nội dung trước'
          }
        </button>
      </div>

      <AITutorChatbot />
      <GeoFormulasModal isOpen={isFormulasOpen} onClose={() => setIsFormulasOpen(false)} />
      <InteractiveMapModal isOpen={isMapOpen} onClose={() => setIsMapOpen(false)} />
    </motion.div>
  );
}
