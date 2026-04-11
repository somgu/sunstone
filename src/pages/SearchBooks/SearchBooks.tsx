import { useState, useCallback } from 'react';
import { useSearchBook } from '../../hooks/kakaoBook';
import type { Book, BookSearchParams } from '../../api/kakaoBook';
import { SearchInput } from './SearchInput';
import { DetailSearch } from './DetailSearch';
import { BookItem } from './BookItem';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';

export const SearchBooks = () => {
  const [searchParams, setSearchParams] = useState<BookSearchParams>({
    query: '',
    size: 10,
  });
  // 상세검색 실행 시 SearchInput 내부 상태(inputValue)를 초기화하기 위한 key
  const [searchInputKey, setSearchInputKey] = useState(0);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useSearchBook(searchParams);

  // 전체 검색: 상세검색 초기화
  const handleGeneralSearch = (keyword: string) => {
    setSearchParams({ query: keyword, size: 10 });
  };

  // 상세 검색: 전체검색 초기화
  const handleDetailSearch = (
    keyword: string,
    target: NonNullable<BookSearchParams['target']>
  ) => {
    setSearchParams({ query: keyword, target, size: 10 });
    setSearchInputKey((k) => k + 1);
  };

  const handleFetchNextPage = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const sentinelRef = useInfiniteScroll(handleFetchNextPage);

  const books = data?.pages.flatMap((page) => page.documents) ?? [];

  return (
    <div>
      <div className="title2 text-[#1a1e27]">도서 검색</div>

      <div className="flex items-start">
        <SearchInput key={searchInputKey} onSearch={handleGeneralSearch} />
        <DetailSearch onSearch={handleDetailSearch} />
      </div>

      {data && (
        <div className="text-text-primary caption leading-6 mt-6">
          도서 검색 결과
          <span className="ml-4">
            총{' '}
            <span className="text-palette-primary">
              {data.pages[0].meta.total_count.toLocaleString()}
            </span>
            건
          </span>
        </div>
      )}

      {/* 검색 결과 */}
      <div className="mt-9 flex flex-col">
        {books.map((book: Book) => (
          <BookItem key={book.isbn} book={book} />
        ))}
      </div>

      {/* 무한스크롤 sentinel */}
      <div ref={sentinelRef} />
      {isFetchingNextPage && (
        <div className="text-center py-4 caption text-text-subtitle">
          불러오는 중...
        </div>
      )}
    </div>
  );
};
