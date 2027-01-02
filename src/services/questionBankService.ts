/**
 * questionBankService.ts
 * Quản lý Ngân hàng câu hỏi tải lên theo Bài học & Dạng thức:
 *  - Lưu đồng bộ lên Firebase Realtime Database (/custom_question_bank/batches)
 *  - Cache cục bộ trên localStorage để tải tức thì & dự phòng khi mất mạng
 *  - Tự động hợp nhất với ngân hàng mặc định (src/data.ts) cho toàn app:
 *      PracticeSetup, Quiz, ExamRoom và TeacherDashboard
 */

import { useEffect, useState } from 'react';
import { ref as rtdbRef, set as rtdbSet, get as rtdbGet, remove as rtdbRemove, onValue as rtdbOnValue } from 'firebase/database';
import { rtdb } from '../firebase';
import { questions as defaultQuestions } from '../data';
import { Question } from '../types';
import { analyzeBankAnswerHealth } from '../utils/questionBankParser';

export type QuestionBankBatchStatus = 'draft' | 'published';

export interface QuestionBankBatch {
  id: string;
  title: string;
  fileName: string;
  lessonScope: string; // Tên bài học đã chọn hoặc 'Nhiều bài học (tự nhận diện)'
  uploadedBy?: string;
  teacherEmail?: string;
  createdAt: string;
  /** 'draft' = Bản nháp (ẩn với học sinh để giáo viên duyệt đáp án); 'published' = Đã phát hành */
  status?: QuestionBankBatchStatus;
  questions: Question[];
}

const STORAGE_KEY = 'geo_pro_custom_question_bank_v1';
const UPDATE_EVENT = 'geo_question_bank_updated';

// In-memory cache để dùng ngay khi localStorage vượt dung lượng (vd: nhiều ảnh base64)
let memoryBatches: QuestionBankBatch[] | null = null;

/**
 * Xác định trạng thái hiệu lực của 1 batch:
 * - Nếu đã có status ('draft' | 'published') thì giữ nguyên.
 * - Với các batch cũ chưa có trường status: tự động kiểm tra chất lượng đáp án;
 *   nếu phát hiện thiếu đáp án / mặc định toàn A / TLN trống -> tự chuyển về 'draft' để ẩn khỏi học sinh!
 */
export function resolveBatchStatus(batch: Pick<QuestionBankBatch, 'status' | 'questions'>): QuestionBankBatchStatus {
  if (batch.status === 'draft') return 'draft';
  if (batch.status === 'published') return 'published';
  const health = analyzeBankAnswerHealth(batch.questions || []);
  return health.hasCriticalIssues ? 'draft' : 'published';
}

function stripUndefined<T>(obj: T): T {
  if (Array.isArray(obj)) {
    return obj.map(item => stripUndefined(item)) as unknown as T;
  }
  if (obj && typeof obj === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(obj as Record<string, any>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return obj;
}

function normalizeBatchStatus(batch: QuestionBankBatch): QuestionBankBatch {
  const status = resolveBatchStatus(batch);
  return batch.status === status ? batch : { ...batch, status };
}

function readLocalBatches(): QuestionBankBatch[] {
  if (memoryBatches) return memoryBatches;
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const normalized = parsed.map(normalizeBatchStatus);
      memoryBatches = normalized;
      return normalized;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function writeLocalBatches(batches: QuestionBankBatch[]): void {
  const normalized = batches.map(normalizeBatchStatus);
  memoryBatches = normalized;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Nếu vượt quota localStorage (nhiều ảnh base64), vẫn giữ trong memoryBatches + RTDB
    }
    try {
      window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
    } catch {
      // ignore in non-DOM test env
    }
  }
}

function normalizeBatchFromRTDB(key: string, val: any): QuestionBankBatch | null {
  if (!val || typeof val !== 'object') return null;
  const rawQs = val.questions;
  const qList: Question[] = Array.isArray(rawQs)
    ? rawQs.filter(Boolean)
    : rawQs && typeof rawQs === 'object'
      ? (Object.values(rawQs) as Question[]).filter(Boolean)
      : [];
  const status = resolveBatchStatus({ status: val.status, questions: qList });
  return {
    id: val.id || key,
    title: val.title || 'Bộ câu hỏi tải lên',
    fileName: val.fileName || '',
    lessonScope: val.lessonScope || 'Theo bài học',
    uploadedBy: val.uploadedBy,
    teacherEmail: val.teacherEmail,
    createdAt: val.createdAt || new Date().toISOString(),
    status,
    questions: qList,
  };
}

function flattenCustomQuestions(batches: QuestionBankBatch[], onlyPublished = false): Question[] {
  const seen = new Set<string>();
  const out: Question[] = [];
  for (const b of batches) {
    if (onlyPublished && resolveBatchStatus(b) !== 'published') continue;
    for (const q of b.questions || []) {
      if (!q || !q.id || seen.has(q.id)) continue;
      seen.add(q.id);
      out.push(q);
    }
  }
  return out;
}

function mergeWithDefaultQuestions(customQuestions: Question[]): Question[] {
  if (customQuestions.length === 0) return defaultQuestions;
  return [...defaultQuestions, ...customQuestions];
}

export const questionBankService = {
  getDefaultQuestions(): Question[] {
    return defaultQuestions;
  },

  getCachedBatches(): QuestionBankBatch[] {
    return readLocalBatches();
  },

  getCachedCustomQuestions(): Question[] {
    return flattenCustomQuestions(readLocalBatches(), false);
  },

  getCachedPublishedCustomQuestions(): Question[] {
    return flattenCustomQuestions(readLocalBatches(), true);
  },

  /** Dành cho Học sinh (PracticeSetup, Quiz, ExamRoom): CHỈ gồm mặc định + các đợt đã phát hành */
  getAllQuestionsSync(): Question[] {
    return mergeWithDefaultQuestions(this.getCachedPublishedCustomQuestions());
  },

  async getBatches(): Promise<QuestionBankBatch[]> {
    try {
      const snap = await rtdbGet(rtdbRef(rtdb, 'custom_question_bank/batches'));
      if (snap.exists()) {
        const val = snap.val();
        const remote: QuestionBankBatch[] = Object.entries(val)
          .map(([k, v]) => normalizeBatchFromRTDB(k, v))
          .filter((b): b is QuestionBankBatch => Boolean(b))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        // Hợp nhất thêm batch cục bộ chưa đồng bộ được (nếu có)
        const local = readLocalBatches();
        const remoteIds = new Set(remote.map(b => b.id));
        const localOnly = local.filter(b => !remoteIds.has(b.id));
        const merged = [...remote, ...localOnly].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        writeLocalBatches(merged);
        return merged;
      }
    } catch (err) {
      console.warn('[questionBankService] Không thể đọc RTDB, dùng cache cục bộ:', err);
    }
    return readLocalBatches();
  },

  /** Dành cho Học sinh: CHỈ trả về câu hỏi mặc định + câu hỏi thuộc các đợt ĐÃ PHÁT HÀNH */
  async getAllQuestions(): Promise<Question[]> {
    const batches = await this.getBatches();
    return mergeWithDefaultQuestions(flattenCustomQuestions(batches, true));
  },

  subscribe(
    callback: (state: {
      batches: QuestionBankBatch[];
      customQuestions: Question[];
      publishedCustomQuestions: Question[];
      allQuestions: Question[];
      allTeacherQuestions: Question[];
    }) => void
  ): () => void {
    const emit = (batches: QuestionBankBatch[]) => {
      const normalized = batches.map(normalizeBatchStatus);
      const customQuestions = flattenCustomQuestions(normalized, false);
      const publishedCustomQuestions = flattenCustomQuestions(normalized, true);
      callback({
        batches: normalized,
        customQuestions,
        publishedCustomQuestions,
        allQuestions: mergeWithDefaultQuestions(publishedCustomQuestions),
        allTeacherQuestions: mergeWithDefaultQuestions(customQuestions),
      });
    };

    // Phát ngay dữ liệu cache để UI hiển thị tức thì
    emit(readLocalBatches());

    // Lắng nghe cập nhật trong cùng tab (local fallback)
    const onLocalUpdate = () => emit(readLocalBatches());
    if (typeof window !== 'undefined') {
      window.addEventListener(UPDATE_EVENT, onLocalUpdate);
    }

    // Lắng nghe realtime từ Firebase RTDB
    const unsubRtdb = rtdbOnValue(
      rtdbRef(rtdb, 'custom_question_bank/batches'),
      (snap) => {
        if (!snap.exists()) {
          emit(readLocalBatches());
          return;
        }
        const val = snap.val();
        const remote: QuestionBankBatch[] = Object.entries(val)
          .map(([k, v]) => normalizeBatchFromRTDB(k, v))
          .filter((b): b is QuestionBankBatch => Boolean(b))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        memoryBatches = remote;
        try {
          window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(remote));
        } catch {
          // ignore quota error
        }
        emit(remote);
      },
      (err) => {
        console.warn('[questionBankService] RTDB subscribe fallback to local cache:', err);
        emit(readLocalBatches());
      }
    );

    return () => {
      unsubRtdb();
      if (typeof window !== 'undefined') {
        window.removeEventListener(UPDATE_EVENT, onLocalUpdate);
      }
    };
  },

  async addBatch(
    payload: Omit<QuestionBankBatch, 'id' | 'createdAt'>
  ): Promise<{ batch: QuestionBankBatch; syncedToCloud: boolean }> {
    const id = `qbank_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const status: QuestionBankBatchStatus = payload.status || 'draft';
    const batch: QuestionBankBatch = stripUndefined({
      ...payload,
      status,
      id,
      createdAt: new Date().toISOString(),
    });

    const current = readLocalBatches();
    writeLocalBatches([batch, ...current]);

    let syncedToCloud = false;
    try {
      await rtdbSet(rtdbRef(rtdb, `custom_question_bank/batches/${id}`), batch);
      syncedToCloud = true;
    } catch (err) {
      console.warn('[questionBankService] Không thể lưu RTDB, đã lưu cục bộ:', err);
    }

    return { batch, syncedToCloud };
  },

  async updateQuestion(batchId: string, questionId: string, updated: Question): Promise<void> {
    const current = readLocalBatches();
    let updatedBatch: QuestionBankBatch | null = null;
    const next = current.map(b => {
      if (b.id !== batchId) return b;
      updatedBatch = stripUndefined({
        ...b,
        questions: b.questions.map(q => (q.id === questionId ? updated : q)),
      });
      return updatedBatch;
    });
    writeLocalBatches(next);

    if (updatedBatch) {
      try {
        await rtdbSet(rtdbRef(rtdb, `custom_question_bank/batches/${batchId}`), updatedBatch);
      } catch (err) {
        console.warn('[questionBankService] Không thể cập nhật RTDB:', err);
      }
    }
  },

  async setBatchStatus(batchId: string, status: QuestionBankBatchStatus): Promise<{ syncedToCloud: boolean }> {
    const current = readLocalBatches();
    let updatedBatch: QuestionBankBatch | null = null;
    const next = current.map(b => {
      if (b.id !== batchId) return b;
      updatedBatch = stripUndefined({ ...b, status });
      return updatedBatch;
    });
    writeLocalBatches(next);

    let syncedToCloud = false;
    if (updatedBatch) {
      try {
        await rtdbSet(rtdbRef(rtdb, `custom_question_bank/batches/${batchId}`), updatedBatch);
        syncedToCloud = true;
      } catch (err) {
        console.warn('[questionBankService] Không thể cập nhật trạng thái batch trên RTDB:', err);
      }
    }
    return { syncedToCloud };
  },

  async updateBatchQuestions(
    batchId: string,
    questions: Question[],
    extra?: Partial<Pick<QuestionBankBatch, 'title' | 'lessonScope' | 'status'>>
  ): Promise<{ syncedToCloud: boolean }> {
    const current = readLocalBatches();
    let updatedBatch: QuestionBankBatch | null = null;
    const next = current.map(b => {
      if (b.id !== batchId) return b;
      updatedBatch = stripUndefined({
        ...b,
        ...extra,
        questions,
      });
      return updatedBatch;
    });
    writeLocalBatches(next);

    let syncedToCloud = false;
    if (updatedBatch) {
      try {
        await rtdbSet(rtdbRef(rtdb, `custom_question_bank/batches/${batchId}`), updatedBatch);
        syncedToCloud = true;
      } catch (err) {
        console.warn('[questionBankService] Không thể cập nhật danh sách câu hỏi batch trên RTDB:', err);
      }
    }
    return { syncedToCloud };
  },

  async deleteQuestion(batchId: string, questionId: string): Promise<void> {
    const current = readLocalBatches();
    const target = current.find(b => b.id === batchId);
    if (!target) return;

    const remaining = target.questions.filter(q => q.id !== questionId);
    if (remaining.length === 0) {
      await this.deleteBatch(batchId);
      return;
    }

    const updatedBatch: QuestionBankBatch = stripUndefined({ ...target, questions: remaining });
    writeLocalBatches(current.map(b => (b.id === batchId ? updatedBatch : b)));

    try {
      await rtdbSet(rtdbRef(rtdb, `custom_question_bank/batches/${batchId}`), updatedBatch);
    } catch (err) {
      console.warn('[questionBankService] Không thể cập nhật RTDB sau khi xóa câu:', err);
    }
  },

  async deleteBatch(batchId: string): Promise<void> {
    const current = readLocalBatches();
    writeLocalBatches(current.filter(b => b.id !== batchId));
    try {
      await rtdbRemove(rtdbRef(rtdb, `custom_question_bank/batches/${batchId}`));
    } catch (err) {
      console.warn('[questionBankService] Không thể xóa batch trên RTDB:', err);
    }
  },
};

export function useQuestionBank() {
  const [state, setState] = useState<{
    batches: QuestionBankBatch[];
    customQuestions: Question[];
    publishedCustomQuestions: Question[];
    allQuestions: Question[];
    allTeacherQuestions: Question[];
    loading: boolean;
  }>(() => {
    const batches = questionBankService.getCachedBatches();
    const customQuestions = flattenCustomQuestions(batches, false);
    const publishedCustomQuestions = flattenCustomQuestions(batches, true);
    return {
      batches,
      customQuestions,
      publishedCustomQuestions,
      allQuestions: mergeWithDefaultQuestions(publishedCustomQuestions),
      allTeacherQuestions: mergeWithDefaultQuestions(customQuestions),
      loading: true,
    };
  });

  useEffect(() => {
    const unsub = questionBankService.subscribe(({ batches, customQuestions, publishedCustomQuestions, allQuestions, allTeacherQuestions }) => {
      setState({ batches, customQuestions, publishedCustomQuestions, allQuestions, allTeacherQuestions, loading: false });
    });
    return () => unsub();
  }, []);

  return state;
}
