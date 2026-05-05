import axios from 'axios';
import axiosInstance from './axiosInstance';

const LOCAL_STORAGE_KEY = 'inspireme:memos';

export interface MemoRecord {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  senderRole: string;
  senderUsername: string;
  userId: number;
  recipient: 'BOSS' | 'ADMIN' | 'TEACHER' | 'STUDENT' | 'ALL';
}

interface CreateMemoPayload {
  content: string;
  recipientGroup: 'ALL' | 'TEACHER' | 'STUDENT' | 'ADMIN';
  title?: string;
}

const parseLocalMemos = (): MemoRecord[] => {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as MemoRecord[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed;
  } catch {
    return [];
  }
};

const persistLocalMemos = (memos: MemoRecord[]): void => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(memos));
};

const normalizeMemo = (memo: Partial<MemoRecord>): MemoRecord => ({
  id: String(memo.id || crypto.randomUUID()),
  title: String(memo.title || 'Studio Memo'),
  content: String(memo.content || ''),
  createdAt: String(memo.createdAt || new Date().toISOString()),
  senderRole: String(memo.senderRole || ''),
  senderUsername: String(memo.senderUsername || ''),
  userId: Number(memo.userId || 0),
  recipient:
    memo.recipient === 'TEACHER' ||
    memo.recipient === 'STUDENT' ||
    memo.recipient === 'ADMIN' ||
    memo.recipient === 'ALL' ||
    memo.recipient === 'BOSS'
      ? memo.recipient
      : 'ALL',
});

export const listMemos = async (): Promise<MemoRecord[]> => {
  try {
    const res = await axiosInstance.get<MemoRecord[]>('/api/memos');
    return (res.data || []).map(normalizeMemo).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const localMemos = parseLocalMemos();
      return localMemos.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }

    throw error;
  }
};

export const publishMemo = async (payload: CreateMemoPayload): Promise<MemoRecord> => {
  const fallbackMemo: MemoRecord = {
    id: crypto.randomUUID(),
    title: payload.title || 'Studio Memo',
    content: payload.content,
    createdAt: new Date().toISOString(),
    senderRole: '',
    senderUsername: '',
    userId: 0,
    recipient: payload.recipientGroup,
  };

  try {
    const res = await axiosInstance.post<MemoRecord>('/api/memos', payload);
    return normalizeMemo(res.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const next = [fallbackMemo, ...parseLocalMemos()];
      persistLocalMemos(next);
      return fallbackMemo;
    }

    throw error;
  }
};

export const deleteMemo = async (memoId: string): Promise<void> => {
  try {
    await axiosInstance.delete(`/api/memos/${memoId}`);
    return;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const remaining = parseLocalMemos().filter((memo) => memo.id !== memoId);
      persistLocalMemos(remaining);
      return;
    }

    throw error;
  }
};
