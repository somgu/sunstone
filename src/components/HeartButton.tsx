import type { Book } from '../api/kakaoBook';
import { useWishlistContext } from '../contexts/WishlistContext';
import IconHeartDefault from '../assets/icons/icon-heart-default.svg?react';
import IconHeartFill from '../assets/icons/icon-heart-fill.svg?react';

interface HeartButtonProps {
  book: Book;
  size?: number;
  className?: string;
}

export const HeartButton = ({
  book,
  size = 24,
  className,
}: HeartButtonProps) => {
  const { isWishlisted: isWishlisted_, toggleWishlist } = useWishlistContext();
  const isWishlisted = isWishlisted_(book.isbn);

  return (
    <button
      type="button"
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(book);
      }}
    >
      {isWishlisted ? (
        <IconHeartFill width={size} height={size} />
      ) : (
        <IconHeartDefault width={size} height={size} />
      )}
    </button>
  );
};
