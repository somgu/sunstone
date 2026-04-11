// hooks/useBookSearch.ts
import { useQuery } from '@tanstack/react-query';
import { searchBooks } from '../api/kakaoBook';
import type { BookSearchParams } from '../api/kakaoBook';

export const useSearchBook = (params: BookSearchParams) => {
  const fetch = async () => {
    const { data } = await searchBooks(params);
    return data;
  };

  return useQuery({
    queryKey: ['GET_SEARCH_BOOKS', params],
    queryFn: fetch,
    enabled: !!params.query,
  });
};
