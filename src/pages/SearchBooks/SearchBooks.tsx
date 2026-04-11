import { useState } from 'react';
import { useSearchBook } from '../../hooks/kakaoBook';
import type { Book } from '../../api/kakaoBook';

export const SearchBooks = () => {
  const [query, setQuery] = useState('');
  const { data } = useSearchBook({ query, size: 10 });

  return (
    <div>
      <div className="title2 text-[#1a1e27]">도서 검색</div>
      <form>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="검색어를 입력하세요"
        />
      </form>
      <button>상세검색</button>

      {data?.documents.map((book: Book) => (
        <div key={book.isbn}>
          <img src={book.thumbnail} alt={book.title} />
          <h3>{book.title}</h3>
          <p>{book.authors.join(', ')} | {book.publisher}</p>
          <p>{book.price.toLocaleString()}원</p>
        </div>
      ))}

      {data?.meta && (
        <p>총 {data.meta.total_count.toLocaleString()}건</p>
      )}
    </div>
  );
};
