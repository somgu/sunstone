import type { Book } from '../api/kakaoBook';
import { getBookstoreLinks } from '../utils';
import { PurchaseButton } from './PurchaseButton';
import { DetailToggleButton } from './DetailToggleButton';
import { HeartButton } from './HeartButton';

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
      <div className="relative shrink-0 w-[210px] h-[280px]">
        <img
          src={book.thumbnail}
          alt={book.title}
          className="w-full h-full object-cover"
        />
        <HeartButton
          book={book}
          className="absolute top-2 right-2 cursor-pointer"
        />
      </div>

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
        <DetailToggleButton isExpanded={true} onClick={onClose} />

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

          <PurchaseButton
            href={bookstoreLink}
            className="w-[240px] h-[48px] mt-7"
          />
        </div>
      </div>
    </div>
  );
};
