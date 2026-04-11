import { useWishlistContext } from '../../contexts/WishlistContext';
import { BookItem } from '../../components/BookItem';
import iconBookUrl from '../../assets/icons/icon-book.png';

export const WishList = () => {
  const { wishlist } = useWishlistContext();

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
        {wishlist.map((book) => (
          <BookItem key={book.isbn} book={book} />
        ))}
      </div>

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
