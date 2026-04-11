import { useState } from 'react';
import type { Book } from '../../api/kakaoBook';
import IconChevronDown from '../../assets/icons/icon-chevron-down.svg?react';
import { getBookstoreLinks } from '../../utils';
import { BookItemDetail } from './BookItemDetail';
import cn from 'classnames';

interface BookItemProps {
  book: Book;
}

export const BookItem = ({ book }: BookItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const bookstoreLink = getBookstoreLinks(book.isbn);

  if (isExpanded) {
    return <BookItemDetail book={book} onClose={() => setIsExpanded(false)} />;
  }

  return (
    <div
      className={cn(
        'h-[100px] flex p-4 pl-12 items-center justify-between',
        'border-b border-[#d2d6da]'
      )}
    >
      <div className="flex items-center">
        <img src={book.thumbnail} alt={book.title} width={48} height={68} />
        <span className="ml-12 title3 text-text-primary break-keep">
          {book.title}
        </span>
        <span className="ml-4 body text-text-secondary break-keep">
          {book.authors.join(', ')}
        </span>
      </div>

      <div className="flex items-center">
        <span className="title3 text-text-primary whitespace-nowrap">
          {book.price.toLocaleString()}원
        </span>
        <a
          href={bookstoreLink ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'py-4 px-7 bg-palette-primary rounded-lg ml-[56px]',
            'text-white caption whitespace-nowrap',
            !bookstoreLink && 'opacity-50 pointer-events-none'
          )}
        >
          구매하기
        </a>
        <button
          type="button"
          className={cn(
            'flex items-center gap-[5px] py-4 px-5 bg-palette-lightgray rounded-lg ml-2',
            'text-text-secondary caption whitespace-nowrap cursor-pointer'
          )}
          onClick={() => setIsExpanded(true)}
        >
          상세보기
          <IconChevronDown className="w-3.5 h-2 text-[#B1B8C0]" />
        </button>
      </div>
    </div>
  );
};
