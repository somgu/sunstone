import { useState } from 'react';

const HISTORY_KEY = 'BOOK_SEARCH_HISTORY';
const MAX_HISTORY = 8;

const getHistory = (): string[] => {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const useSearchHistory = () => {
  const [history, setHistory] = useState<string[]>(getHistory);

  /** 검색 기록 저장 (중복 제고) */
  const addHistory = (keyword: string) => {
    const prev = getHistory().filter((item) => item !== keyword);
    const next = [keyword, ...prev].slice(0, MAX_HISTORY);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    setHistory(next);
  };

  /** 검색 기록 삭제 */
  const removeHistory = (keyword: string) => {
    const next = getHistory().filter((item) => item !== keyword);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    setHistory(next);
  };

  return { history, addHistory, removeHistory };
};
