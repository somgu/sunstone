import type { Book } from '../../api/kakaoBook';
import IconChevronDown from '../../assets/icons/icon-chevron-down.svg?react';
import { getBookstoreLinks } from '../../utils';
import cn from 'classnames';

interface BookItemDetailProps {
  book: Book;
  onClose: () => void;
}

export const BookItemDetail = ({ book, onClose }: BookItemDetailProps) => {
  const bookstoreLink = getBookstoreLinks(book.isbn);
  const hasSalePrice = book.sale_price > 0;

  return (
    <div className="flex p-12 border-b border-[#d2d6da]">
      {/* 썸네일 */}
      <img
        src={book.thumbnail}
        alt={book.title}
        className="shrink-0 object-cover w-[210px] h-[280px]"
      />

      {/* 책 정보 */}
      <div className="flex-1 flex flex-col min-w-0 ml-8">
        <div className="flex items-baseline gap-3">
          <span className="title3 leading-[26px] text-text-primary break-keep">
            {book.title}
          </span>
          <span className="caption leading-[22px] text-text-subtitle break-keep shrink-0">
            {book.authors.join(', ')}
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <span className="caption leading-[26px] text-text-primary">
            책 소개
          </span>
          <p className="small leading-4 text-text-primary break-keep">
            {book.contents}
          </p>
        </div>
      </div>

      {/* 가격 + 버튼 */}
      <div className="flex flex-col items-end justify-between shrink-0 ml-12">
        {/* 상세보기 */}
        <button
          type="button"
          className={cn(
            'flex items-center gap-[5px] py-3 px-5 bg-palette-lightgray rounded-lg',
            'text-text-secondary caption leading-[22px] whitespace-nowrap cursor-pointer'
          )}
          onClick={onClose}
        >
          상세보기
          <IconChevronDown className="w-3.5 h-2 text-[#B1B8C0] rotate-180" />
        </button>

        {/* 가격 + 구매하기 */}
        <div className="flex flex-col items-end gap-2">
          {hasSalePrice ? (
            <>
              <span className="flex items-center">
                <span className="small leading-[22px] text-text-subtitle">
                  원가
                </span>
                <span className="ml-2 font-[350] text-4.5 leading-[26px] text-text-primary line-through">
                  {book.price.toLocaleString()}원
                </span>
              </span>

              <span className="flex items-center mt-2">
                <span className="small leading-[22px] text-text-subtitle">
                  할인가
                </span>
                <span className="ml-2 title3 leading-[26px] text-text-primary">
                  {book.sale_price.toLocaleString()}원
                </span>
              </span>
            </>
          ) : (
            <span className="title3 text-text-primary">
              {book.price.toLocaleString()}원
            </span>
          )}

          <a
            href={bookstoreLink ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center justify-center w-[240px] h-[48px] bg-palette-primary rounded-lg mt-7',
              'text-white caption',
              !bookstoreLink && 'opacity-50 pointer-events-none'
            )}
          >
            구매하기
          </a>
        </div>
      </div>
    </div>
  );
};
