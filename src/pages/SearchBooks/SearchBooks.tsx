import { useState } from 'react';
import { useSearchBook } from '../../hooks/kakaoBook';
import type { Book } from '../../api/kakaoBook';
import { SearchInput } from './SearchInput';
import { BookItem } from './BookItem';

export const SearchBooks = () => {
  const [query, setQuery] = useState('');

  const { data } = useSearchBook({ query, size: 10 });

  return (
    <div>
      <div className="title2 text-[#1a1e27]">도서 검색</div>

      <SearchInput onSearch={setQuery} />

      {data?.meta && (
        <div className="text-text-primary caption leading-6 mt-6">
          도서 검색 결과
          <span className="ml-4">
            총{' '}
            <span className="text-palette-primary">
              {data.meta.total_count.toLocaleString()}
            </span>
            건
          </span>
        </div>
      )}

      {/* 검색 결과 */}
      <div className="mt-9 flex flex-col">
        {data?.documents.map((book: Book) => (
          <BookItem book={book} />
        ))}
      </div>
    </div>
  );
};
