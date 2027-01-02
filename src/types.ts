export type QuestionType = 'multiple_choice' | 'true_false' | 'short_answer';
export type CognitiveLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
export type UserRole = 'student' | 'teacher';

export interface ScoringConfig {
  mcPointsEach: number;       // Phần I – Trắc nghiệm
  tfPointsPerLevel: number[]; // Phần II – Đúng/Sai [1 đúng, 2 đúng, 3 đúng, 4 đúng]
  saPointsEach: number;       // Phần III – Trả lời ngắn
}

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  text: string;
  topic: string;
  lesson?: string;
  context?: string;
  imageUrl?: string; // URL or base64 of chart/map/diagram image
  cognitiveLevel?: CognitiveLevel;
  explanation?: string;
  tips?: string;
  mnemonics?: string;
  /** true nếu câu hỏi tải lên chưa khớp được đáp án tự động và cần giáo viên kiểm duyệt */
  needsAnswerReview?: boolean;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  options: string[];
  correctAnswerIndex: number;
}

export interface TrueFalseStatement {
  id: string;
  text: string;
  isTrue: boolean;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statements: TrueFalseStatement[];
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short_answer';
  correctAnswer: string | number;
  unit?: string;
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | ShortAnswerQuestion;

export interface Exam {
  id: string;
  title: string;
  creatorId: string;
  creatorEmail?: string;
  type: 'ai' | 'upload' | 'assignment';
  fileUrl?: string;
  fileType?: 'word' | 'pdf' | 'html' | 'image';
  questions: Question[];
  createdAt: string;
  description?: string;
  scoringConfig?: ScoringConfig;
}

export interface ExamAssignment {
  id: string;
  examId: string;
  examTitle: string;
  assignedBy: string; // teacher name or uid
  teacherEmail?: string;
  targetClass: string; // className, or 'all'
  dueDate?: string;
  createdAt: string;
  targetStudents?: string[];
  shuffleQuestions?: boolean;
  antiCheat?: boolean;
  maxTabSwitches?: number;
  allowRetake?: boolean; // Cho phép học sinh làm lại nhiều lần để ôn tập
  maxRetakes?: number; // Số lần làm lại tối đa (999: không giới hạn)
  retakeCondition?: 'always' | 'below_score' | 'has_mistakes'; // Điều kiện làm lại
  retakeThresholdScore?: number; // Ngưỡng điểm chưa đạt (vd: 5.0)
  gradingPolicy?: 'highest' | 'latest'; // Ghi nhận điểm cao nhất hay lần gần nhất
}

export interface Notification {
  id: string;
  type: 'new_exam';
  examId: string;
  examTitle: string;
  message: string;
  assignedBy: string;
  read: boolean;
  createdAt: string;
  dueDate?: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  userName?: string;
  className?: string;
  teacherEmail?: string;
  examId: string;
  examTitle: string;
  date: string;
  mode: 'lesson' | 'topic' | 'exam' | 'format';
  score: number;
  totalQuestions: number;
  timeSpent: number;
  answers: Record<string, any>;
  teacherComment?: string;
  studentProgress?: string;
  tabSwitches?: number;
  violations?: string[];
  assignmentId?: string;
  attemptNumber?: number;
  questionsSnapshot?: Question[];
  answersByIndex?: Record<number, any>;
}

export interface TeacherWorkspace {
  email: string;
  name: string;
  school?: string;
  subject?: string;
  lastActiveAt?: string;
  createdAt?: string;
}

export interface UserProfile {
  uid?: string;
  email?: string;
  name: string;
  role?: UserRole;
  className: string;
  school?: string;
  targetScore?: string;
}

export interface StudentSummary {
  key: string;           // userId or userName (for guests)
  userName: string;
  className: string;
  totalAttempts: number;
  avgScore: number;
  highestScore: number;
  lowestScore: number;
  lastAttemptDate: string;
  attempts: QuizAttempt[];
}

export interface TopicStats {
  topic: string;
  correct: number;
  total: number;
  percentage: number;
}
