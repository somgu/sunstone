import { useState } from 'react';
import type { Book } from '../api/kakaoBook';
import { getBookstoreLinks } from '../utils';
import { BookItemDetail } from './BookItemDetail';
import { PurchaseButton } from './PurchaseButton';
import { DetailToggleButton } from './DetailToggleButton';
import { HeartButton } from './HeartButton';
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
        <div className="relative shrink-0">
          <img src={book.thumbnail} alt={book.title} width={48} height={68} />
          <HeartButton
            book={book}
            size={16}
            className="absolute top-px right-px cursor-pointer"
          />
        </div>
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
        <PurchaseButton href={bookstoreLink} className="py-4 px-7 ml-[56px]" />
        <DetailToggleButton
          isExpanded={false}
          onClick={() => setIsExpanded(true)}
          className="ml-2"
        />
      </div>
    </div>
  );
};
