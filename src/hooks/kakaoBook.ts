import { useInfiniteQuery } from '@tanstack/react-query';
import { searchBooks } from '../api/kakaoBook';
import type { BookSearchParams } from '../api/kakaoBook';

export const useSearchBook = (params: Omit<BookSearchParams, 'page'>) => {
  return useInfiniteQuery({
    queryKey: ['GET_SEARCH_BOOKS', params],
    queryFn: ({ pageParam }) =>
      searchBooks({ ...params, page: pageParam }).then((res) => res.data),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.meta.is_end ? undefined : allPages.length + 1,
    enabled: !!params.query,
  });
};
