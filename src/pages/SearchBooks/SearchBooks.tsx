import { useState } from 'react';
import { useSearchBook } from '../../hooks/kakaoBook';
import type { Book } from '../../api/kakaoBook';
import { SearchInput } from './SearchInput';

export const SearchBooks = () => {
  const [query, setQuery] = useState('');

  const { data } = useSearchBook({ query, size: 10 });

  return (
    <div>
      <div className="title2 text-[#1a1e27]">도서 검색</div>

      <SearchInput onSearch={setQuery} />

      {data?.meta && <div>총 {data.meta.total_count.toLocaleString()}건</div>}

      {/* 검색 결과 */}
      {data?.documents.map((book: Book) => (
        <div key={book.isbn}>
          <img src={book.thumbnail} alt={book.title} />
          <h3>{book.title}</h3>
          <p>
            {book.authors.join(', ')} | {book.publisher}
          </p>
          <p>{book.price.toLocaleString()}원</p>
        </div>
      ))}
    </div>
  );
};
