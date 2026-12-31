import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Upload, History, MessageSquare, FileText, ShieldCheck, RefreshCw, Download, Search, User, BarChart, Lock, LogIn, Sparkles, CheckCircle2, XCircle, AlertCircle, Trash2, Brain, Users, LayoutDashboard, BookOpen, ShieldAlert, Database } from 'lucide-react';
import { examService } from '../services/examService';
import { QuizAttempt, Exam, Question } from '../types';
import { cn } from '../utils/cn';
import { useAuth } from '../contexts/AuthContext';
import { generateExamFromContext, extractQuestionsFromMedia, generateAnswersForQuestions } from '../services/ai';
import TeacherStats from '../components/teacher/TeacherStats';
import ExamManager from '../components/teacher/ExamManager';
import HistoryTable from '../components/teacher/HistoryTable';
import StudentManagement from '../components/teacher/StudentManagement';
import LiveStudentTracker from '../components/teacher/LiveStudentTracker';
import ExamAssignPanel from '../components/teacher/ExamAssignPanel';
import RosterUploader from '../components/teacher/RosterUploader';
import ExamEditor from '../components/teacher/ExamEditor';
import ExamContentToolbar from '../components/teacher/ExamContentToolbar';
import FlashcardModal from '../components/teacher/FlashcardModal';
import QuizPlayModal from '../components/teacher/QuizPlayModal';
import ExamAnalysisModal from '../components/teacher/ExamAnalysisModal';
import DataTableChart from '../components/exam/DataTableChart';
import TeacherWorkspaceModal from '../components/teacher/TeacherWorkspaceModal';
import { teacherWorkspaceService } from '../services/teacherWorkspaceService';
import { TeacherWorkspace } from '../types';

// ─── Inline chart/figure placeholder renderer for teacher previews ────────────
function renderQText(text: string) {
  const CHART_RE = /(\[((biểu ?\u0111ồ|hình|bảng số liệu|bảng|sơ \u0111ồ|lược \u0111ồ|ảnh|chart|figure)[^\]]{0,400})\])/gi;
  const parts: React.ReactNode[] = [];
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = CHART_RE.exec(text)) !== null) {
    if (m.index > last) parts.push(<span key={i++}>{text.slice(last, m.index)}</span>);
    parts.push(
      <span key={i++} className="inline-flex items-center gap-1 px-2 py-1 my-0.5 bg-amber-50 border border-amber-300 text-amber-800 rounded-xl text-sm font-semibold">
        <span>📊</span><span className="italic">{m[0]}</span>
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(<span key={i++}>{text.slice(last)}</span>);
  return <span className="text-slate-800 font-bold text-base leading-relaxed">{parts}</span>;
}

// ── Mảng trợ giúp chuyển đổi HTML Word (giữ lại bảng + hình ảnh) ─────────────
function htmlToMarkdownWord(html: string): { text: string, images: { inlineData: { mimeType: string, data: string } }[] } {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const extractedImages: { inlineData: { mimeType: string, data: string } }[] = [];

  function processNode(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent || '';
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      if (el.tagName === 'IMG') {
        const src = (el as HTMLImageElement).src;
        // Strip heavy base64 strings to prevent AI token overflow and hallucinated truncations
        if (src.startsWith('data:image/')) {
          const match = src.match(/^data:(image\/[a-zA-Z0-9+-.]+);base64,(.+)$/);
          if (match) {
            extractedImages.push({
              inlineData: { mimeType: match[1], data: match[2] }
            });
            return `\n[TÀI LIỆU GỐC CÓ BAO GỒM 1 HÌNH ẢNH/BIỂU ĐỒ TẠI VỊ TRÍ NÀY - HÃY QUAN SÁT TỪ CÁC ẢNH GÓC BÊN DƯỚI ĐỂ ĐỌC DỮ LIỆU/VẼ BẢNG]\n`;
          }
        }
        return `\n![chart](${src})\n`;
      }
      if (el.tagName === 'TABLE') {
        let md = '\n';
        el.querySelectorAll('tr').forEach((tr, i) => {
          let row = '|';
          tr.querySelectorAll('td, th').forEach(cell => {
            row += ` ${cell.textContent?.trim().replace(/\n/g, ' ')} |`;
          });
          md += row + '\n';
          if (i === 0) {
            let sep = '|';
            tr.querySelectorAll('td, th').forEach(() => { sep += '---|'; });
            md += sep + '\n';
          }
        });
        return md + '\n';
      }
      if (['P', 'DIV', 'H1', 'H2', 'H3'].includes(el.tagName)) {
        let inner = '';
        el.childNodes.forEach(child => inner += processNode(child));
        return `\n${inner}\n`;
      }
      if (el.tagName === 'BR') return '\n';

      let inner = '';
      el.childNodes.forEach(child => inner += processNode(child));
      return inner;
    }
    return '';
  }

  const result = processNode(doc.body);
  const finalString = result.replace(/\n{3,}/g, '\n\n').trim();
  return { text: finalString, images: extractedImages };
}

// ── Regex-based Word exam question parser (no AI) ───────────────────────────
function parseExamQuestionsFromText(rawText: string): Question[] {
  const questions: Question[] = [];
  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);

  // Extract answer key (e.g. "Câu 1: B; Câu 2: A" or "1-D 2-A ...")
  const answerMap: Record<number, number> = {};
  const ansKeyStart = lines.findIndex(l => /đáp án|ĐÁP ÁN|answer key|đáp án chính thức/i.test(l));
  if (ansKeyStart >= 0) {
    const ansBlock = lines.slice(ansKeyStart, ansKeyStart + 20).join(' ');
    const matches = [...ansBlock.matchAll(/(\d+)[\s.:-]+([A-Da-d])/g)];
    matches.forEach(m => { answerMap[parseInt(m[1])] = 'ABCD'.indexOf(m[2].toUpperCase()); });
  }

  // Helper: split a line that may have "A. opt1  B. opt2  C. opt3  D. opt4" inline
  function extractOptions(text: string): { body: string; options: string[] } {
    // Find the first occurrence of A) or A.
    const firstIdx = text.search(/(?:^|\s)[A-D][.)]\s/);
    if (firstIdx < 0) return { body: text, options: [] };
    const body = text.slice(0, firstIdx).trim();
    const rest = text.slice(firstIdx).trim();
    // Split rest on each capital letter prefix safely
    const opts: string[] = [];
    // Use a simple non-backtracking split approach
    const pieces = rest.split(/(?=(?:^|\s)[A-D][.)]\s)/);
    for (const piece of pieces) {
      const m = piece.trim().match(/^[A-D][.)]\s+([\s\S]+)/);
      if (m) opts.push(m[1].trim());
      if (opts.length >= 4) break;
    }
    return { body, options: opts };
  }

  // Helper: split true/false statements (a) / b) / c) / d) format)
  function extractStatements(text: string): { body: string; statements: { id: string; text: string; isTrue: boolean }[] } {
    const firstIdx = text.search(/(?:^|\s)[abcd][.)]\s/);
    if (firstIdx < 0) return { body: text, statements: [] };
    const body = text.slice(0, firstIdx).trim();
    const rest = text.slice(firstIdx).trim();
    const stmts: { id: string; text: string; isTrue: boolean }[] = [];
    const pieces = rest.split(/(?=(?:^|\s)[abcd][.)]\s)/);
    for (const piece of pieces) {
      const m = piece.trim().match(/^([abcd])[.)]\s+([\s\S]+)/);
      if (m) stmts.push({ id: `stmt_${m[1]}`, text: m[2].trim(), isTrue: false });
      if (stmts.length >= 4) break;
    }
    return { body, statements: stmts };
  }

  // Split into question blocks on "Câu N"
  const qStartRe = /^câu\s+(\d+)[.:)\s]/i;
  let block: string[] = [];
  let qNum = 0;

  const processBlock = () => {
    if (block.length === 0) return;
    const firstLine = block[0];
    const headerMatch = firstLine.match(/^câu\s+\d+[.:)\s]+(.*)?/i);
    let qText = (headerMatch?.[1] || '').trim();

    let imageUrl = '';
    let contextStr = '';

    for (let i = 1; i < block.length; i++) {
      const line = block[i];

      // Bắt hình ảnh
      const imgMatch = line.match(/!\[.*?\]\((data:image\/[a-zA-Z]+;base64,[^)]+)\)/);
      if (imgMatch) { imageUrl = imgMatch[1]; continue; }

      // Bắt bảng (markdown table format)
      if (line.startsWith('|') && line.endsWith('|')) { contextStr += line + '\n'; continue; }

      if (!/^(phần|câu|I\.|II\.|III\.)/i.test(line)) {
        qText += (qText ? '\n' : '') + line;
      }
    }

    if (!qText.trim()) return;
    const correctIdx = answerMap[qNum] ?? 0;

    // Try multiple-choice first (A/B/C/D uppercase)
    const { body: mcBody, options } = extractOptions(qText);
    // Try true/false (a/b/c/d lowercase) only if no uppercase options found
    const { body: tfBody, statements } = options.length < 2
      ? extractStatements(qText)
      : { body: qText, statements: [] };

    const finalText = options.length >= 2 ? mcBody : (statements.length >= 2 ? tfBody : qText);

    const parsedQuestion: Partial<Question> = {
      id: `q_up_${Date.now()}_${qNum}`,
      text: finalText.trim() || qText.trim(),
      explanation: '',
      topic: '',
      lesson: '',
      ...(imageUrl && { imageUrl }),
      ...(contextStr && { context: contextStr.trim() })
    };

    if (options.length >= 2) {
      while (options.length < 4) options.push('');
      questions.push({
        ...parsedQuestion,
        type: 'multiple_choice', options,
        correctAnswerIndex: answerMap[qNum] !== undefined ? correctIdx : -1,
        cognitiveLevel: 'Nhận biết'
      } as Question);
    } else if (statements.length >= 2) {
      questions.push({
        ...parsedQuestion,
        type: 'true_false', statements,
        cognitiveLevel: 'Thông hiểu'
      } as Question);
    } else {
      questions.push({
        ...parsedQuestion,
        type: 'short_answer',
        correctAnswer: '',
        cognitiveLevel: 'Vận dụng'
      } as Question);
    }
  };

  for (const line of lines) {
    const m = line.match(qStartRe);
    if (m) {
      processBlock();
      qNum = parseInt(m[1]);
      block = [line];
    } else if (block.length > 0) {
      block.push(line);
    }
  }
  processBlock();
  return questions;
}

import AdminSettings from '../components/teacher/AdminSettings';
import QuestionBankUploader from '../components/teacher/QuestionBankUploader';

type DashboardTab = 'overview' | 'exams' | 'question_bank' | 'history' | 'students' | 'assign' | 'roster' | 'admin';

const BASE_TABS: { id: DashboardTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Tổng quan', icon: <LayoutDashboard size={16} /> },
  { id: 'assign', label: 'Giao đề', icon: <BookOpen size={16} /> },
  { id: 'roster', label: 'Danh sách lớp', icon: <Users size={16} /> },
  { id: 'exams', label: 'Ngân hàng đề', icon: <FileText size={16} /> },
  { id: 'question_bank', label: 'Ngân hàng câu hỏi', icon: <Database size={16} /> },
  { id: 'history', label: 'Lịch sử', icon: <History size={16} /> },
  { id: 'students', label: 'Học sinh', icon: <Users size={16} /> },
];

export default function TeacherDashboard() {
  const { user, profile, loading: authLoading, isTeacherMode, isAdmin } = useAuth();

  const TABS = [...BASE_TABS];
  if (isAdmin) {
    TABS.push({ id: 'admin', label: 'Hệ Thống', icon: <ShieldAlert size={16} /> });
  }

  const [searchParams, setSearchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [commentingId, setCommentingId] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [progress, setProgress] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [viewingExam, setViewingExam] = useState<Exam | null>(null);
  const [uploadingType, setUploadingType] = useState<'word' | 'pdf' | 'html' | 'image' | null>(null);
  const [isUploadDropdownOpen, setIsUploadDropdownOpen] = useState(false);
  const [shouldTriggerClick, setShouldTriggerClick] = useState(false);

  // Teacher Workspace Multi-tenant States
  const [activeTeacherEmail, setActiveTeacherEmail] = useState<string>(() => {
    return teacherWorkspaceService.getActiveTeacherEmail() || (user?.email || '');
  });
  const [teacherWorkspaceProfile, setTeacherWorkspaceProfile] = useState<TeacherWorkspace | null>(null);
  const [showWorkspaceModal, setShowWorkspaceModal] = useState<boolean>(false);

  useEffect(() => {
    if (user?.email && !teacherWorkspaceService.getActiveTeacherEmail()) {
      setActiveTeacherEmail(user.email);
      teacherWorkspaceService.setActiveWorkspace({
        email: user.email,
        name: user.displayName || 'Giáo viên',
      });
    }
  }, [user]);

  useEffect(() => {
    if (activeTeacherEmail) {
      teacherWorkspaceService.getTeacherProfile(activeTeacherEmail).then(setTeacherWorkspaceProfile);
    }
  }, [activeTeacherEmail]);

  // AI Generation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[] | null>(null);
  const [generatedExamTitle, setGeneratedExamTitle] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showUploadConfirm, setShowUploadConfirm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');

  // AI Answer Prompt States
  const [showAIAnswerPrompt, setShowAIAnswerPrompt] = useState(false);
  const [pendingImageQuestions, setPendingImageQuestions] = useState<Question[]>([]);

  const [examSearchTerm, setExamSearchTerm] = useState('');

  // AI Question Extraction from uploaded file
  const [extractingExam, setExtractingExam] = useState<Exam | null>(null);
  const [extractText, setExtractText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);

  // Exam Editor state
  const [editingExam, setEditingExam] = useState<Exam | null>(null);

  // Toolbar modal states
  const [flashcardExam, setFlashcardExam] = useState<Exam | null>(null);
  const [quizPlayExam, setQuizPlayExam] = useState<Exam | null>(null);
  const [analysisExam, setAnalysisExam] = useState<Exam | null>(null);

  // Build a temporary Exam object from generated questions for toolbar use
  const generatedExamObj = (): Exam | null => {
    if (!generatedQuestions) return null;
    return {
      id: 'preview',
      title: generatedExamTitle || 'Đề thi AI',
      creatorId: user?.uid || 'anonymous-teacher',
      type: 'ai',
      questions: generatedQuestions,
      createdAt: new Date().toISOString(),
    };
  };

  const handleEditExam = (exam: Exam) => setEditingExam(exam);

  const handleSaveEditedExam = async (updated: Exam) => {
    if (updated.id === 'temp_upload') {
      const { id, ...saveData } = updated;
      const newId = await examService.saveExam(saveData);
      if (newId) {
        setExams(prev => [{ ...saveData, id: newId }, ...prev]);
        alert('Đã lưu đề thi mới thành công!');
      } else {
        alert('Có lỗi khi lưu đề thi mới!');
      }
    } else {
      await examService.updateExam(updated);
      setExams(prev => prev.map(e => e.id === updated.id ? updated : e));
    }
    setEditingExam(null);
  };

  // Update imageUrl for a specific question in generatedQuestions
  const handleQuestionImageUrl = (qIdx: number, url: string) => {
    setGeneratedQuestions(prev => prev ? prev.map((q, i) =>
      i === qIdx ? { ...q, imageUrl: url || undefined } : q
    ) : prev);
  };

  const handleQuestionContext = (qIdx: number, ctx: string) => {
    setGeneratedQuestions(prev => prev ? prev.map((q, i) =>
      i === qIdx ? { ...q, context: ctx || undefined } : q
    ) : prev);
  };

  const handleQuestionImageFile = (qIdx: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      handleQuestionImageUrl(qIdx, base64);
    };
    reader.readAsDataURL(file);
  };

  const handleExtractQuestions = (exam: Exam) => {
    setExtractingExam(exam);
    setExtractText('');
  };

  const confirmExtract = async () => {
    if (!extractingExam || !extractText.trim() || isExtracting) return;
    setIsExtracting(true);
    try {
      const { generateExamFromContext } = await import('../services/ai');
      const questions = await generateExamFromContext(extractText);
      const updatedExam: Exam = { ...extractingExam, questions, type: 'ai' as const };
      // Strip data URL before saving — raw file no longer needed after extraction
      // This also frees localStorage quota so setItem doesn't throw
      const examToSave: Exam = {
        ...updatedExam,
        fileUrl: (updatedExam.fileUrl || '').startsWith('data:') ? '' : (updatedExam.fileUrl || ''),
      };
      // Update in localStorage
      const lsKey = 'geo_pro_local_exams';
      try {
        const allExams: Exam[] = JSON.parse(localStorage.getItem(lsKey) || '[]');
        const newExams = allExams.map(e => e.id === examToSave.id ? examToSave : e);
        localStorage.setItem(lsKey, JSON.stringify(newExams));
      } catch { /* quota — skip local cache update, in-memory state is enough */ }
      setExams(prev => prev.map(e => e.id === examToSave.id ? examToSave : e));
      // Also update Firestore if not a local-only exam
      if (!extractingExam.id.startsWith('local_')) {
        try {
          const { doc, updateDoc } = await import('firebase/firestore');
          const { db } = await import('../firebase');
          await updateDoc(doc(db, 'exams', extractingExam.id), { questions, type: 'ai' });
        } catch { /* silent — local state already updated */ }
      }
      alert(`Đã trích xuất ${questions.length} câu hỏi từ nội dung!`);
      setExtractingExam(null);
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : String(e);
      // Don't show quota errors to the user — they're non-critical
      if (!errMsg.includes('quota') && !errMsg.includes('setItem')) {
        alert(`Lỗi trích xuất: ${errMsg}`);
      }
    } finally {
      setIsExtracting(false);
    }
  };


  useEffect(() => {
    let unsubscribeAttempts: (() => void) | undefined;
    let unsubscribeRTDBAttempts: (() => void) | undefined;
    let unsubscribeExams: (() => void) | undefined;

    setLoading(true);
    const rtdbAttempts: QuizAttempt[] = [];
    const fsAttempts: QuizAttempt[] = [];

    const mergeAndSetAttempts = () => {
      const merged = [...rtdbAttempts];
      fsAttempts.forEach(fa => { if (!merged.find(ra => ra.id === fa.id)) merged.push(fa); });
      merged.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
      setAttempts(merged);
      setLoading(false);
    };

    const isSuperAdmin = activeTeacherEmail?.toLowerCase() === 'lebaochau18042005@gmail.com';

    // Subscribe RTDB attempts (cross-device student submissions filtered by teacher workspace)
    unsubscribeRTDBAttempts = (examService as any).subscribeToRTDBAttempts?.((data: QuizAttempt[]) => {
      rtdbAttempts.splice(0, rtdbAttempts.length, ...data);
      mergeAndSetAttempts();
    }, activeTeacherEmail);

    // Subscribe Firestore/localStorage attempts
    unsubscribeAttempts = examService.subscribeToAttempts((data) => {
      let filtered = data;
      if (activeTeacherEmail) {
        filtered = data.filter(a => {
          if (!a.teacherEmail) return isSuperAdmin;
          return a.teacherEmail.toLowerCase() === activeTeacherEmail.toLowerCase();
        });
      }
      fsAttempts.splice(0, fsAttempts.length, ...filtered);
      mergeAndSetAttempts();
    }, activeTeacherEmail);

    const creatorKey = user?.uid || activeTeacherEmail || '';
    if (creatorKey) {
      unsubscribeExams = examService.subscribeToExams(creatorKey, (data) => {
        setExams(data);
      }, activeTeacherEmail);
    } else {
      examService.getAllExams().then(data => setExams(data));
      setLoading(false);
    }

    return () => {
      if (unsubscribeAttempts) unsubscribeAttempts();
      if (unsubscribeRTDBAttempts) unsubscribeRTDBAttempts();
      if (unsubscribeExams) unsubscribeExams();
    };
  }, [user, profile, activeTeacherEmail]);

  const loadData = async () => {
    // This is now handled by real-time listeners, 
    // but we keep it for manual refresh if needed
    setLoading(true);
    const isSuperAdmin = activeTeacherEmail?.toLowerCase() === 'lebaochau18042005@gmail.com';
    try {
      let attemptsData = await examService.getAllAttempts();
      if (activeTeacherEmail) {
        attemptsData = attemptsData.filter(a => {
          if (!a.teacherEmail) return isSuperAdmin;
          return a.teacherEmail.toLowerCase() === activeTeacherEmail.toLowerCase();
        });
      }
      const examsData = user ? await examService.getExamsByCreator(user.uid) : await examService.getAllExams();
      setAttempts(attemptsData);
      setExams(examsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      const questions = await examService.generateAIExam();
      setGeneratedQuestions(questions);
      setGeneratedExamTitle(`Đề thi AI - ${new Date().toLocaleDateString('vi-VN')}`);
      setShowConfirmModal(true);
    } catch (error) {
      alert('Có lỗi xảy ra khi tạo đề AI. Vui lòng thử lại.');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    const autoContext = searchParams.get('autoContext');
    if (autoContext) {
      setIsGenerating(true);
      generateExamFromContext(autoContext)
        .then(questions => {
          setGeneratedQuestions(questions);
          setGeneratedExamTitle(`Đề thi từ Extension - ${new Date().toLocaleDateString('vi-VN')}`);
          setShowConfirmModal(true);
          // Remove the query param so it doesn't fire again on reload
          setSearchParams({});
        })
        .catch(err => {
          console.error(err);
          alert('Có lỗi khi tạo câu hỏi từ văn bản Extension.');
        })
        .finally(() => setIsGenerating(false));
    }
  }, [searchParams, setSearchParams]);

  const handleSaveGeneratedExam = async () => {
    if (!generatedQuestions || isUploading) return;

    if (!generatedExamTitle.trim()) {
      alert('Vui lòng nhập tiêu đề cho đề thi!');
      return;
    }

    setIsUploading(true);
    try {
      const examData: Omit<Exam, 'id'> = {
        title: generatedExamTitle,
        creatorId: user?.uid || 'anonymous-teacher',
        creatorEmail: activeTeacherEmail || undefined,
        type: 'ai',
        questions: generatedQuestions,
        createdAt: new Date().toISOString()
      };

      const id = await examService.saveExam(examData);
      if (id) {
        alert('Đã lưu đề thi vào ngân hàng đề!');
        setShowConfirmModal(false);
        setGeneratedQuestions(null);
        setGeneratedExamTitle('');
        await loadData();
      } else {
        alert('Không thể lưu đề thi. Vui lòng thử lại.');
      }
    } catch (error) {
      console.error("Save Exam Error:", error);
      alert('Có lỗi xảy ra khi lưu đề thi.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = async (examId: string) => {
    try {
      await examService.downloadExam(examId);
    } catch (error) {
      console.error("Download failed:", error);
      alert('Không thể tải đề thi. Vui lòng thử lại sau.');
    }
  };

  // No login/role gates - teacher dashboard is open to all

  useEffect(() => {
    if (shouldTriggerClick && fileInputRef.current) {
      fileInputRef.current.click();
      setShouldTriggerClick(false);
    }
  }, [shouldTriggerClick]);

  const handleTriggerUpload = (type: 'word' | 'pdf' | 'html' | 'image') => {
    setUploadingType(type);
    setIsUploadDropdownOpen(false);
    setShouldTriggerClick(true);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!uploadingType || !e.target.files?.[0]) return;

    const file = e.target.files[0];
    setSelectedFile(file);
    setUploadTitle(file.name.split('.')[0]);
    setShowUploadConfirm(true);
  };

  const confirmUpload = async () => {
    if (!uploadingType || !selectedFile || !uploadTitle || isUploading) return;

    setIsUploading(true);
    try {
      if (uploadingType === 'image' || uploadingType === 'pdf') {
        const parsedQuestions = await extractQuestionsFromMedia(selectedFile);

        // Check if any question is missing answers
        const needsAnswers = parsedQuestions.some(q =>
          (q.type === 'multiple_choice' && q.correctAnswerIndex === -1) ||
          (q.type === 'short_answer' && !q.correctAnswer) ||
          (q.type === 'true_false' && q.statements.every(s => !s.isTrue)) // Just a heuristic
        );

        setShowUploadConfirm(false);

        if (needsAnswers && parsedQuestions.length > 0) {
          setPendingImageQuestions(parsedQuestions);
          setShowAIAnswerPrompt(true);
        } else {
          // Open editor directly if no missing answers
          const newExam: Exam = {
            id: 'temp_upload',
            title: uploadTitle,
            creatorId: user?.uid || 'anonymous-teacher',
            type: 'upload',
            fileType: 'image',
            questions: parsedQuestions,
            createdAt: new Date().toISOString(),
          };
          setEditingExam(newExam);
        }
        setIsUploading(false);
        return; // Exit early since we handle saving through the Editor
      }

      // Auto-parse questions from Word file (fallback to regex if AI fails)
      let parsedQuestions: Question[] = [];

      // ── Word: AI Extraction (Pre-processing Fix Format + Fallback) ───────────
      if (uploadingType === 'word') {
        let textBackup = '';
        try {
          const mammoth = await import('mammoth');
          const arrayBuffer = await selectedFile.arrayBuffer();
          const result = await mammoth.convertToHtml({ arrayBuffer });
          const { text: markdownText, images } = htmlToMarkdownWord(result.value);
          textBackup = markdownText;
          if (markdownText.trim().length > 50) {
            try {
              const { generateExamFromContext } = await import('../services/ai');
              parsedQuestions = await generateExamFromContext(markdownText.slice(0, 80000), images.slice(0, 50));
            } catch (aiErr) {
              console.warn('Word AI auto-parse failed, falling back to regex:', aiErr);
              parsedQuestions = parseExamQuestionsFromText(markdownText);
            }
          }
        } catch (e) {
          console.warn('Word extraction failed:', e);
          if (textBackup) parsedQuestions = parseExamQuestionsFromText(textBackup);
        }
      }

      // ── HTML: DOMParser text extraction → AI/Regex Fallback ──────────────────
      if (uploadingType === 'html') {
        let rawText = '';
        try {
          const htmlText = await selectedFile.text();
          const parser = new DOMParser();
          const htmlDoc = parser.parseFromString(htmlText, 'text/html');
          rawText = htmlDoc.body?.innerText || htmlDoc.body?.textContent || '';
          if (rawText.trim().length > 50) {
            try {
              const { generateExamFromContext } = await import('../services/ai');
              parsedQuestions = await generateExamFromContext(rawText.slice(0, 80000));
            } catch (aiErr) {
              console.warn('HTML AI auto-parse failed, falling back to regex:', aiErr);
              parsedQuestions = parseExamQuestionsFromText(rawText);
            }
          }
        } catch (e) {
          console.warn('HTML extraction failed:', e);
          if (rawText) parsedQuestions = parseExamQuestionsFromText(rawText);
        }
      }


      // ─── Check if any question is missing answers ─────────────────────────────
      const needsAnswers = parsedQuestions.length > 0 && parsedQuestions.some(q =>
        (q.type === 'multiple_choice' && (q.correctAnswerIndex === -1 || q.correctAnswerIndex === undefined)) ||
        (q.type === 'short_answer' && !q.correctAnswer) ||
        (q.type === 'true_false' && q.statements?.every(s => !s.isTrue))
      );

      if (needsAnswers) {
        // Don't save yet — ask teacher if AI should generate answers first
        setShowUploadConfirm(false);
        setPendingImageQuestions(parsedQuestions);
        // Store temp exam info for later saving
        setShowAIAnswerPrompt(true);
        setIsUploading(false);
        return;
      }

      const id = await examService.saveUploadedExam(
        uploadTitle,
        user?.uid || 'anonymous-teacher',
        selectedFile,
        uploadingType,
        parsedQuestions,
        activeTeacherEmail || undefined
      );
      if (id) {
        // Close modal instantly without waiting for Firestore refetch
        setShowUploadConfirm(false);
        setUploadingType(null);
        setSelectedFile(null);
        setUploadTitle('');
        if (fileInputRef.current) fileInputRef.current.value = '';
        // Optimistic update: add the new exam to the list immediately
        const newExam: Exam = {
          id,
          title: uploadTitle,
          creatorId: user?.uid || 'anonymous-teacher',
          creatorEmail: activeTeacherEmail || undefined,
          type: 'upload',
          fileUrl: '',
          fileType: uploadingType,
          questions: parsedQuestions,
          createdAt: new Date().toISOString(),
        };
        setExams(prev => [newExam, ...prev.filter(e => e.id !== id)]);
        if (parsedQuestions.length > 0) {
          alert(`Đã tải lên và tự động trích xuất ${parsedQuestions.length} câu hỏi!`);
        }
        // Silently refresh in background
        loadData();
      }
    } catch (error: any) {
      console.error(error);
      const msg = error?.message || String(error);
      alert('Có lỗi xảy ra khi tải lên file: ' + msg);
    } finally {
      setIsUploading(false);
    }
  };


  const handleDeleteExam = async (examId: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa đề thi này?')) return;

    try {
      await examService.deleteExam(examId);
      loadData();
    } catch (error) {
      console.error("Error deleting exam:", error);
      alert('Không thể xóa đề thi.');
    }
  };

  const handleSubmitComment = async (attemptId: string) => {
    // Save to both Firestore/localStorage AND RTDB
    await Promise.allSettled([
      examService.addTeacherComment(attemptId, comment, progress),
      (examService as any).addRTDBComment?.(attemptId, comment, progress)
    ]);
    setCommentingId(null);
    setComment('');
    setProgress('');
    loadData();
  };

  const classes = Array.from(new Set(attempts.map(a => a.className || 'Chưa xác định'))) as string[];

  const handleGenerateAnswersOption = async (generate: boolean) => {
    setShowAIAnswerPrompt(false);

    let finalQuestions = pendingImageQuestions;
    if (generate) {
      setIsUploading(true);
      try {
        finalQuestions = await generateAnswersForQuestions(pendingImageQuestions);
        alert('Tạo đáp án và lời giải chi tiết thành công!');
      } catch (err) {
        console.error(err);
        alert('Lỗi tạo đáp án. Bạn có thể tự chỉnh sửa qua giao diện.');
      } finally {
        setIsUploading(false);
      }
    }

    const currentType = uploadingType;
    const newExam: Exam = {
      id: 'temp_upload',
      title: uploadTitle,
      creatorId: user?.uid || 'anonymous-teacher',
      type: 'upload',
      fileType: currentType ?? 'word',
      questions: finalQuestions,
      createdAt: new Date().toISOString(),
    };

    setEditingExam(newExam);
    setPendingImageQuestions([]);
    setUploadingType(null);
    setSelectedFile(null);
    setUploadTitle('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">CẤU HÌNH GIÁO VIÊN</h2>
          <p className="text-slate-500 mt-1">Quản lý đề thi & Theo dõi tiến độ học sinh (TT 17/2025 BGDĐT)</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerateAI}
            disabled={isGenerating}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw size={20} className="animate-spin" /> : <Sparkles size={20} />}
            {isGenerating ? 'ĐANG TẠO ĐỀ...' : 'TẠO ĐỀ THI THẬT (AI)'}
          </button>
          <div className="relative">
            <button
              onClick={() => setIsUploadDropdownOpen(!isUploadDropdownOpen)}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              <Upload size={20} /> TẢI ĐỀ THI LÊN
            </button>

            {isUploadDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-2xl z-20 p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <button
                  onClick={() => handleTriggerUpload('word')}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 font-medium text-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><FileText size={18} /></div>
                  File Word (.docx)
                </button>
                <button
                  onClick={() => handleTriggerUpload('pdf')}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 font-medium text-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center"><FileText size={18} /></div>
                  File PDF (.pdf)
                </button>
                <button
                  onClick={() => handleTriggerUpload('html')}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 font-medium text-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center"><FileText size={18} /></div>
                  File HTML (.html)
                </button>
                <button
                  onClick={() => handleTriggerUpload('image')}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 font-medium text-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><FileText size={18} /></div>
                  File Ảnh (.png, .jpg)
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept={uploadingType === 'word' ? '.doc,.docx' : uploadingType === 'pdf' ? '.pdf' : uploadingType === 'html' ? '.html' : 'image/*'}
              onChange={handleUploadFile}
            />
          </div>
        </div>
      </div>

      {/* Teacher Workspace Multi-tenant Header Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-4 sm:p-5 rounded-3xl border border-indigo-900/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600/30 border border-indigo-400/30 flex items-center justify-center text-amber-300 shrink-0 shadow-inner">
            <User size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300">Không Gian Làm Việc Giáo Viên</span>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-black rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Độc lập theo Gmail
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-0.5">
              <p className="font-black text-sm text-white font-mono">
                {activeTeacherEmail ? activeTeacherEmail : 'Chưa thiết lập Gmail'}
              </p>
              {teacherWorkspaceProfile?.name && (
                <span className="text-xs text-indigo-200 font-medium">({teacherWorkspaceProfile.name}{teacherWorkspaceProfile.school ? ` - ${teacherWorkspaceProfile.school}` : ''})</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowWorkspaceModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs shadow-md shadow-indigo-950 transition-all cursor-pointer"
          >
            <Sparkles size={14} className="text-amber-300" />
            <span>{activeTeacherEmail ? 'Đổi Gmail / Không gian' : 'Thiết lập Gmail giáo viên'}</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 p-1.5 bg-slate-100 rounded-2xl w-full md:w-auto overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap',
              activeTab === tab.id
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.id === 'students' && attempts.length > 0 && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-black bg-indigo-100 text-indigo-600 rounded-full">
                {Array.from(new Set(attempts.map(a => a.userId || a.userName))).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <TeacherStats attempts={attempts} />
          <LiveStudentTracker />
        </div>
      )}

      {activeTab === 'assign' && (
        <ExamAssignPanel exams={exams} attempts={attempts} />
      )}

      {activeTab === 'roster' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Users size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Danh Sách Học Sinh Theo Lớp</h2>
              <p className="text-sm text-slate-500">Tải lên file danh sách từ Excel, CSV, hay Word để giao đề chính xác</p>
            </div>
          </div>
          <RosterUploader />
        </div>
      )}

      {activeTab === 'exams' && (
        <ExamManager
          exams={exams}
          examSearchTerm={examSearchTerm}
          setExamSearchTerm={setExamSearchTerm}
          handleDownload={handleDownload}
          handleDeleteExam={handleDeleteExam}
          setViewingExam={setViewingExam}
          onExtractQuestions={handleExtractQuestions}
          onEditExam={handleEditExam}
          onFlashcard={(exam) => setFlashcardExam(exam)}
          onPlayQuiz={(exam) => setQuizPlayExam(exam)}
          onAnalyze={(exam) => setAnalysisExam(exam)}
        />
      )}

      {activeTab === 'question_bank' && (
        <QuestionBankUploader
          teacherName={teacherWorkspaceProfile?.name || user?.displayName || profile?.name || 'Giáo viên'}
          teacherEmail={activeTeacherEmail || user?.email || undefined}
        />
      )}

      {activeTab === 'history' && (
        <HistoryTable
          attempts={attempts}
          classes={classes}
          selectedClass={selectedClass}
          setSelectedClass={setSelectedClass}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          loading={loading}
          loadData={loadData}
          setCommentingId={setCommentingId}
          setComment={setComment}
          setProgress={setProgress}
          teacherEmail={activeTeacherEmail}
          exams={exams}
        />
      )}

      {activeTab === 'students' && (
        <StudentManagement attempts={attempts} onRefresh={loadData} exams={exams} />
      )}

      {activeTab === 'admin' && isAdmin && (
        <AdminSettings />
      )}


      <AnimatePresence>
        {showUploadConfirm && selectedFile && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-[80] p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl border border-white/20"
            >
              <div className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-indigo-100">
                  <Upload size={40} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">XÁC NHẬN TẢI ĐỀ THI</h3>
                  <p className="text-slate-500 font-medium">Bạn có chắc chắn muốn tải đề thi này lên ngân hàng đề không?</p>
                </div>

                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Tên đề thi</label>
                    <input
                      type="text"
                      value={uploadTitle}
                      onChange={(e) => setUploadTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold text-slate-700"
                      placeholder="Nhập tên đề thi..."
                    />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 font-medium">Định dạng file:</span>
                    <span className="font-black text-indigo-600 uppercase">{uploadingType}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 font-medium">Tên file gốc:</span>
                    <span className="font-bold text-slate-600 truncate max-w-[200px]">{selectedFile.name}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button
                    onClick={() => {
                      if (isUploading) return;
                      setShowUploadConfirm(false);
                      setSelectedFile(null);
                      setUploadTitle('');
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    disabled={isUploading}
                    className="px-6 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <XCircle size={20} /> HỦY BỎ
                  </button>
                  <button
                    onClick={confirmUpload}
                    disabled={isUploading || !uploadTitle.trim()}
                    className="px-6 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? (
                      <>
                        <RefreshCw size={20} className="animate-spin" /> ĐANG TẢI...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} /> XÁC NHẬN
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Generate Answers Prompt Modal */}
      <AnimatePresence>
        {showAIAnswerPrompt && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-[95] p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl border border-white/20 p-8 text-center space-y-6"
            >
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-amber-100">
                <Brain size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Cần Tạo Đáp Án AI?</h3>
              <p className="text-slate-500 font-medium">Hệ thống phát hiện có thể đề thi chưa có đầy đủ đáp án. Bạn có muốn AI phân tích và tự động tạo đáp án, lời giải chi tiết cho các câu hỏi này không?</p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <button
                  onClick={() => handleGenerateAnswersOption(false)}
                  className="px-6 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  Bỏ qua
                </button>
                <button
                  onClick={() => handleGenerateAnswersOption(true)}
                  className="px-6 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200"
                >
                  Có, Tạo Chi Tiết
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-[60] p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
            >
              <div className="p-6 border-b border-slate-50 flex flex-col gap-4 bg-slate-50/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-200">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">ĐỀ THI AI ĐÃ SẴN SÀNG</h3>
                      <p className="text-slate-500 text-sm">Hệ thống đã tạo thành công đề thi theo cấu trúc 2025.</p>
                    </div>
                  </div>
                  <div className="text-right hidden md:block">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tổng câu</div>
                    <div className="text-lg font-black text-emerald-600">{generatedQuestions?.length ?? 0} CÂU</div>
                  </div>
                </div>
                {/* Toolbar */}
                {generatedQuestions && generatedQuestions.length > 0 && (
                  <ExamContentToolbar
                    exam={generatedExamObj()!}
                    onFlashcard={() => setFlashcardExam(generatedExamObj())}
                    onPlayQuiz={() => setQuizPlayExam(generatedExamObj())}
                    onAnalyze={() => setAnalysisExam(generatedExamObj())}
                  />
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-white">
                <div className="space-y-4">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Tiêu đề đề thi</label>
                  <input
                    type="text"
                    value={generatedExamTitle}
                    onChange={(e) => setGeneratedExamTitle(e.target.value)}
                    placeholder="Nhập tiêu đề đề thi..."
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Phần I</div>
                    <div className="text-sm font-bold text-indigo-700">18 Câu Trắc Nghiệm</div>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Phần II</div>
                    <div className="text-sm font-bold text-emerald-700">4 Câu Đúng/Sai</div>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <div className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-1">Phần III</div>
                    <div className="text-sm font-bold text-amber-700">6 Câu Trả Lời Ngắn</div>
                  </div>
                </div>

                {/* Validation summary */}
                {generatedQuestions && (() => {
                  const warnings = generatedQuestions.reduce((acc, q, i) => {
                    const refChart = /biểu đồ|bảng số liệu|số liệu|hình|tính toán|tổng số giờ|tính ra|bao nhiêu/i.test(q.text);
                    const hasContext = !!q.context?.trim();
                    if (refChart && !hasContext) acc.push(i + 1);
                    return acc;
                  }, [] as number[]);
                  return warnings.length > 0 ? (
                    <div className="mb-4 p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl flex items-start gap-3">
                      <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-black text-amber-800">
                          ⚠️ Phát hiện {warnings.length} câu hỏi đang thiếu bảng số liệu! (câu: {warnings.join(', ')})
                        </p>
                        <p className="text-xs text-amber-700 mt-1">AI có thể tự động tạo bảng số liệu cho các câu này. Nhấn nút bên dưới để AI tự sửa.</p>
                        <button
                          onClick={async () => {
                            if (!generatedQuestions) return;
                            setIsUploading(true);
                            try {
                              const { generateAnswersForQuestions } = await import('../services/ai');
                              const fixed = await generateAnswersForQuestions(generatedQuestions);
                              setGeneratedQuestions(fixed);
                            } catch (e) {
                              console.error('Auto-fix context error:', e);
                            } finally {
                              setIsUploading(false);
                            }
                          }}
                          disabled={isUploading}
                          className="mt-2 px-4 py-2 bg-amber-500 text-white rounded-xl font-bold text-xs hover:bg-amber-600 transition-all flex items-center gap-2 disabled:opacity-50"
                        >
                          {isUploading ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                          {isUploading ? 'Đang AI tự điền bảng...' : '🤖 AI TỰ SỬA BẢNG SỐ LIỆU'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2 text-sm font-bold text-emerald-700">
                      <CheckCircle2 size={16} /> Tất cả câu hỏi đã có dữ liệu đầy đủ ✓
                    </div>
                  );
                })()}


                <div className="space-y-6">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Nội dung chi tiết — Kiểm tra và sửa trước khi xác nhận</h4>
                  {generatedQuestions?.map((q, i) => {
                    const refChart = /biểu đồ|bảng số liệu|số liệu|hình/i.test(q.text);
                    const hasContext = !!q.context?.trim();
                    const isWarning = refChart && !hasContext;
                    return (
                      <div key={q.id} className={`p-6 rounded-3xl border-2 ${isWarning ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-100'
                        }`}>
                        <div className="flex items-start gap-4 mb-4">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${isWarning ? 'bg-amber-400 text-white' : 'bg-white border border-slate-200 text-slate-400'
                            }`}>
                            {isWarning ? '!' : i + 1}
                          </span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                                {q.type === 'multiple_choice' ? 'Trắc nghiệm' : q.type === 'true_false' ? 'Đúng/Sai' : 'Trả lời ngắn'}
                              </div>
                              {isWarning && (
                                <span className="text-[10px] font-black px-2 py-0.5 bg-amber-400 text-white rounded-full">⚠️ Thiếu bảng số liệu</span>
                              )}
                            </div>
                            <p className="text-slate-800 font-bold text-base leading-relaxed">{renderQText(q.text)}</p>
                          </div>
                        </div>

                        {/* Context: rendered chart + editor */}
                        <div className="ml-12 mb-4">
                          {q.context?.trim() ? (
                            <div className="mb-3">
                              <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                                <CheckCircle2 size={10} /> Bảng số liệu / Biểu đồ (xem trước)
                              </div>
                              <div className="border border-emerald-200 rounded-2xl bg-white p-3 overflow-x-auto">
                                <DataTableChart content={q.context} />
                              </div>
                            </div>
                          ) : (
                            refChart && (
                              <div className="mb-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700 font-medium">
                                🔴 Câu này nhắc đến biểu đồ/bảng nhưng chưa có dữ liệu. Hãy nhập bảng Markdown bên dưới.
                              </div>
                            )
                          )}
                          <div>
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">
                              📊 Dữ liệu bảng/biểu đồ (Markdown Table) {q.type === 'true_false' ? '— Bắt buộc cho Phần II' : '— Tùy chọn'}
                            </label>
                            <textarea
                              value={q.context || ''}
                              onChange={e => handleQuestionContext(i, e.target.value)}
                              placeholder={`| Năm | 2019 | 2021 | 2024 |\n|-----|------|------|------|\n| Dân số (tr) | 96.5 | 98.5 | 100.3 |\n\n*Nguồn: GSO 2024*`}
                              rows={6}
                              className="w-full p-3 text-xs font-mono border border-slate-200 rounded-xl resize-y focus:ring-2 focus:ring-emerald-400 outline-none bg-white"
                            />
                          </div>
                        </div>

                        {/* Image attach */}
                        <div className="ml-12 mb-4">
                          {q.imageUrl ? (
                            <div className="relative group mb-2">
                              <img src={q.imageUrl} alt="Hình câu hỏi" className="max-h-48 rounded-xl border border-slate-200 object-contain bg-white" />
                              <button
                                onClick={() => handleQuestionImageUrl(i, '')}
                                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Xóa hình"
                              >✕</button>
                            </div>
                          ) : null}
                          <div className="flex gap-2 items-center">
                            <input
                              type="text"
                              placeholder="Nhập URL hình ảnh (biểu đồ, bản đồ...)..."
                              value={q.imageUrl && !q.imageUrl.startsWith('data:') ? q.imageUrl : ''}
                              onChange={e => handleQuestionImageUrl(i, e.target.value)}
                              className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-400 outline-none"
                            />
                            <label className="cursor-pointer flex items-center gap-1 px-3 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors whitespace-nowrap">
                              📷 Tải ảnh lên
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={e => { if (e.target.files?.[0]) handleQuestionImageFile(i, e.target.files[0]); e.target.value = ''; }}
                              />
                            </label>
                          </div>
                        </div>

                        {q.type === 'multiple_choice' && q.options && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-12">
                            {q.options.map((opt, idx) => (
                              <div key={idx} className={cn(
                                "p-2.5 rounded-xl border text-sm font-medium",
                                idx === q.correctAnswerIndex ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-white border-slate-100 text-slate-500"
                              )}>
                                {String.fromCharCode(65 + idx)}. {opt}
                              </div>
                            ))}
                          </div>
                        )}

                        {q.type === 'true_false' && q.statements && (
                          <div className="space-y-2 ml-12">
                            {q.statements.map((s, idx) => (
                              <div key={idx} className="flex items-center justify-between p-2.5 bg-white border border-slate-100 rounded-xl text-sm">
                                <span className="text-slate-600 font-medium">
                                  <span className="font-black text-indigo-600 mr-2">{['a', 'b', 'c', 'd'][idx]})</span>
                                  {s.text}
                                </span>
                                <span className={cn(
                                  "px-2 py-0.5 rounded-lg text-[9px] font-black uppercase shrink-0 ml-2",
                                  s.isTrue ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                                )}>
                                  {s.isTrue ? 'Đúng' : 'Sai'}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {q.type === 'short_answer' && (
                          <div className="ml-12 p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-sm text-emerald-700 font-bold">
                            Đáp án: {q.correctAnswer} {q.unit}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-8 border-t border-slate-50 bg-slate-50/30 flex flex-col md:flex-row gap-4 items-center justify-between">
                <p className="text-slate-600 font-bold text-sm">Bạn có muốn lưu đề thi này vào ngân hàng đề không?</p>
                <div className="flex gap-4 w-full md:w-auto">
                  <button
                    onClick={() => {
                      if (isUploading) return;
                      setShowConfirmModal(false);
                      setGeneratedQuestions(null);
                    }}
                    disabled={isUploading}
                    className="flex-1 md:flex-none px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <XCircle size={20} /> KHÔNG LƯU
                  </button>
                  <button
                    onClick={handleSaveGeneratedExam}
                    disabled={isUploading}
                    className="flex-1 md:flex-none px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? (
                      <>
                        <RefreshCw size={20} className="animate-spin" /> ĐANG LƯU...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} /> CÓ, LƯU LẠI
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Exam Preview Modal */}
      <AnimatePresence>
        {viewingExam && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-[70] p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">{viewingExam.title}</h3>
                    <p className="text-slate-500 text-sm">Xem trước nội dung đề thi</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewingExam(null)}
                  className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-600 hover:border-rose-100 transition-all shadow-sm"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {viewingExam.questions.map((q, i) => (
                  <div key={q.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center font-bold text-slate-400 text-sm">
                        {i + 1}
                      </span>
                      <div className="flex-1">
                        <div className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-2">
                          {q.type === 'multiple_choice' ? 'Trắc nghiệm' : q.type === 'true_false' ? 'Đúng/Sai' : 'Trả lời ngắn'}
                        </div>
                        <p className="text-slate-800 font-bold text-lg leading-relaxed">{renderQText(q.text)}</p>
                      </div>
                    </div>

                    {q.imageUrl && (
                      <div className="mb-4 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center ml-12">
                        <img src={q.imageUrl} alt="Hình minh họa" className="max-w-full max-h-72 object-contain" />
                      </div>
                    )}

                    {(() => {
                      const ownCtx = q.context?.trim();
                      if (ownCtx) {
                        return (
                          <div className="mb-6 p-4 bg-indigo-50/70 rounded-2xl border border-indigo-200 ml-12">
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">📊 Bảng số liệu & Biểu đồ tham khảo</p>
                            <DataTableChart content={ownCtx} />
                          </div>
                        );
                      }
                      // Check if question references a BSL/chart
                      const refsBSL = /biểu đồ|bảng số liệu|bảng dưới đây|số liệu|hình dưới|bảng trên|số liệu trên|bảng trên đây/i.test(q.text);
                      if (refsBSL) {
                        // Look backwards for nearest question with a context (inherited BSL)
                        let inheritedCtx: string | undefined;
                        for (let j = i - 1; j >= 0; j--) {
                          if (viewingExam.questions[j].context?.trim()) {
                            inheritedCtx = viewingExam.questions[j].context!.trim();
                            break;
                          }
                        }
                        if (inheritedCtx) {
                          return (
                            <div className="mb-6 p-4 bg-indigo-50/70 rounded-2xl border border-indigo-200 ml-12">
                              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">📊 Bảng số liệu & Biểu đồ tham khảo</p>
                              <p className="text-[10px] text-indigo-400 italic mb-2">↑ Dùng chung bảng số liệu với câu trước</p>
                              <DataTableChart content={inheritedCtx} />
                            </div>
                          );
                        }
                        return (
                          <div className="mb-4 ml-12 p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2">
                            <span className="text-amber-500 text-lg shrink-0">⚠️</span>
                            <div>
                              <p className="text-xs font-bold text-amber-800">Câu hỏi tham chiếu bảng/biểu đồ nhưng dữ liệu chưa được nhập.</p>
                              <p className="text-[11px] text-amber-600 mt-0.5">Vào chỉnh sửa đề → điền trường "Bảng số liệu" cho câu này, hoặc tái tạo đề bằng AI để tự động thêm bảng.</p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })()}

                    {q.type === 'multiple_choice' && q.options && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-12">
                        {q.options.map((opt, idx) => (
                          <div key={idx} className={cn(
                            "p-3 rounded-xl border text-sm font-medium",
                            idx === q.correctAnswerIndex ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-white border-slate-100 text-slate-500"
                          )}>
                            {String.fromCharCode(65 + idx)}. {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type === 'true_false' && q.statements && (
                      <div className="space-y-2 ml-12">
                        {q.statements.map((s, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl text-sm">
                            <span className="text-slate-600 font-medium">{s.text}</span>
                            <span className={cn(
                              "px-3 py-1 rounded-lg text-[10px] font-black uppercase",
                              s.isTrue ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                            )}>
                              {s.isTrue ? 'Đúng' : 'Sai'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type === 'short_answer' && (
                      <div className="ml-12 p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-sm text-emerald-700 font-bold">
                        Đáp án: {q.correctAnswer} {q.unit}
                      </div>
                    )}

                    {/* AI Explanation in Review */}
                    {(q.explanation || q.tips || q.mnemonics) && (
                      <div className="mt-6 ml-12 space-y-4 pt-6 border-t border-slate-100">
                        {q.explanation && (
                          <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100">
                            <h4 className="flex items-center gap-2 text-indigo-700 font-bold mb-2 text-xs uppercase tracking-wider">
                              <Sparkles className="w-4 h-4" />
                              Giải thích chi tiết
                            </h4>
                            <p className="text-slate-600 text-sm leading-relaxed">{q.explanation}</p>
                          </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {q.tips && (
                            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                              <h4 className="text-emerald-700 font-bold mb-1 text-[10px] uppercase tracking-wider">Mẹo làm bài</h4>
                              <p className="text-slate-600 text-xs leading-relaxed">{q.tips}</p>
                            </div>
                          )}
                          {q.mnemonics && (
                            <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
                              <h4 className="text-amber-700 font-bold mb-1 text-[10px] uppercase tracking-wider">Mẹo ghi nhớ</h4>
                              <p className="text-slate-600 text-xs leading-relaxed">{q.mnemonics}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-6 border-t border-slate-50 bg-slate-50/30 flex flex-col gap-4">
                <ExamContentToolbar
                  exam={viewingExam}
                  onViewContent={undefined}
                  onFlashcard={() => { setViewingExam(null); setFlashcardExam(viewingExam); }}
                  onPlayQuiz={() => { setViewingExam(null); setQuizPlayExam(viewingExam); }}
                  onAnalyze={() => { setViewingExam(null); setAnalysisExam(viewingExam); }}
                />
                <button
                  onClick={() => setViewingExam(null)}
                  className="self-end text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Comment Modal */}
      {commentingId && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] p-10 w-full max-w-lg shadow-2xl border border-slate-100"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200">
                <MessageSquare size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">NHẬN XÉT TIẾN BỘ</h3>
                <p className="text-slate-500 text-sm">Đánh giá chi tiết để học sinh cải thiện kết quả.</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Lời nhận xét của giáo viên</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-500 outline-none transition-all resize-none text-slate-700 font-medium"
                  placeholder="Ví dụ: Em cần chú ý hơn phần biểu đồ và bảng số liệu..."
                  rows={4}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Đánh giá mức độ tiến bộ</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Xuất sắc', 'Rất tốt', 'Có tiến bộ', 'Cần cố gắng', 'Chưa đạt'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setProgress(p)}
                      className={cn(
                        "px-4 py-3 rounded-xl text-xs font-bold transition-all border",
                        progress === p
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100"
                          : "bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setCommentingId(null)}
                  className="flex-1 px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  HỦY BỎ
                </button>
                <button
                  onClick={() => handleSubmitComment(commentingId)}
                  disabled={!comment || !progress}
                  className="flex-1 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 disabled:opacity-50 disabled:shadow-none"
                >
                  LƯU KẾT QUẢ
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}


      {/* Exam Editor Modal */}
      <AnimatePresence>
        {editingExam && (
          <ExamEditor
            exam={editingExam}
            onSave={handleSaveEditedExam}
            onClose={() => setEditingExam(null)}
          />
        )}
      </AnimatePresence>

      {/* Flashcard Modal */}
      <AnimatePresence>
        {flashcardExam && (
          <FlashcardModal exam={flashcardExam} onClose={() => setFlashcardExam(null)} />
        )}
      </AnimatePresence>

      {/* Quiz Play Modal */}
      <AnimatePresence>
        {quizPlayExam && (
          <QuizPlayModal exam={quizPlayExam} onClose={() => setQuizPlayExam(null)} />
        )}
      </AnimatePresence>

      {/* Analysis Modal */}
      <AnimatePresence>
        {analysisExam && (
          <ExamAnalysisModal exam={analysisExam} onClose={() => setAnalysisExam(null)} />
        )}
      </AnimatePresence>

      {/* ── Full-screen AI processing overlay ─────────────────────────────────
          Shown when isUploading=true but no confirm/answer-prompt modal is open.
          This prevents the blank/black screen during Word/PDF/Image AI extraction. */}
      <AnimatePresence>
        {isUploading && !showUploadConfirm && !showAIAnswerPrompt && !showConfirmModal && (
          <motion.div
            key="upload-processing-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6"
            style={{ background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)' }}
          >
            {/* Spinning ring */}
            <div className="relative flex items-center justify-center w-24 h-24">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20" />
              <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-transparent border-b-transparent border-l-transparent animate-spin" />
              <Sparkles size={32} className="text-indigo-400" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-white font-black text-xl tracking-tight">AI đang xử lý đề thi...</p>
              <p className="text-slate-400 font-medium text-sm">Đang phân tích, trích xuất câu hỏi và tạo đáp án.<br />Vui lòng đợi, đừng tắt trang.</p>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teacher Workspace Modal */}
      <TeacherWorkspaceModal
        isOpen={showWorkspaceModal}
        onClose={() => setShowWorkspaceModal(false)}
        onWorkspaceChanged={(ws) => {
          setActiveTeacherEmail(ws.email);
          setTeacherWorkspaceProfile(ws);
          loadData();
        }}
        initialEmail={activeTeacherEmail}
        initialName={teacherWorkspaceProfile?.name || profile?.name}
      />
    </div>
  );
}
