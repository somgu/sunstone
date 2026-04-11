import { useState, useCallback } from 'react';
import { useWishlistContext } from '../../contexts/WishlistContext';
import { BookItem } from '../../components/BookItem';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import iconBookUrl from '../../assets/icons/icon-book.png';

const PAGE_SIZE = 10;

export const WishList = () => {
  const { wishlist } = useWishlistContext();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleBooks = wishlist.slice(0, visibleCount);
  const hasMore = visibleCount < wishlist.length;

  const handleLoadMore = useCallback(() => {
    if (hasMore) {
      setVisibleCount((c) => c + PAGE_SIZE);
    }
  }, [hasMore]);

  const sentinelRef = useInfiniteScroll(handleLoadMore);

  return (
    <div className="flex flex-col flex-1">
      <div className="title2 text-[#1a1e27]">내가 찜한 책</div>

      <div className="text-text-primary caption leading-6 mt-6">
        찜한 책
        <span className="ml-4">
          총 <span className="text-palette-primary">{wishlist.length}</span>건
        </span>
      </div>

      {/* 저장된 위시리스트 */}
      <div className="mt-9 flex flex-col">
        {visibleBooks.map((book) => (
          <BookItem key={book.isbn} book={book} />
        ))}
      </div>

      {/* 무한스크롤 sentinel */}
      <div ref={sentinelRef} />

      {/* 초기 화면 */}
      {wishlist.length === 0 && (
        <div className="flex flex-col justify-center items-center flex-1">
          <img src={iconBookUrl} width={80} height={80} />
          <div className="caption text-text-secondary mt-6">
            찜한 책이 없습니다.
          </div>
        </div>
      )}
    </div>
  );
};
