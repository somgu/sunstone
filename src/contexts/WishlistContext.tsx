/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Book } from '../api/kakaoBook';

const WISHLIST_KEY = 'BOOK_WISHLIST';

const getWishlist = (): Book[] => {
  try {
    const stored = localStorage.getItem(WISHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

interface WishlistContextValue {
  wishlist: Book[];
  toggleWishlist: (book: Book) => void;
  isWishlisted: (isbn: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<Book[]>(getWishlist);

  const toggleWishlist = (book: Book) => {
    setWishlist((prev) => {
      const next = prev.some((b) => b.isbn === book.isbn)
        ? prev.filter((b) => b.isbn !== book.isbn)
        : [book, ...prev];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isWishlisted = (isbn: string) => wishlist.some((b) => b.isbn === isbn);

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlistContext = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx)
    throw new Error('useWishlistContext must be used within WishlistProvider');
  return ctx;
};
