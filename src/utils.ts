const getIsbn13 = (isbn: string): string | null => {
  if (!isbn) return null;
  const parts = isbn.trim().split(' ');
  const isbn13 = parts.find((p) => p.startsWith('978'));
  return isbn13 ?? parts[0] ?? null;
};

export const getBookstoreLinks = (isbn: string) => {
  const code = getIsbn13(isbn);
  if (!code) return null;

  return `https://search.kyobobook.co.kr/search?keyword=${code}`;
};
