import { Link, Outlet } from '@tanstack/react-router';

export const RootLayout = () => {
  return (
    <>
      <header className="h-[80px] flex justify-around items-center mt-1">
        <Link to="/" className="title1 text-text-primary">
          CERTICOS BOOKS
        </Link>
        <nav className="flex items-center cursor-pointer">
          <Link
            to="/search"
            className="body1 text-text-primary px-10 py-[30px] decoration-none"
            activeProps={{
              className:
                'underline underline-offset-8 decoration-palette-primary',
            }}
          >
            도서 검색
          </Link>
          <Link
            to="/wishlist"
            className="body1 text-text-primary px-10 py-[30px] decoration-none"
            activeProps={{
              className:
                'underline underline-offset-8 decoration-palette-primary',
            }}
          >
            내가 찜한 책
          </Link>
        </nav>
        <div />
      </header>
      <main className="flex-1 w-full max-w-[960px] mx-auto mt-[104px] flex flex-col">
        <Outlet />
      </main>
    </>
  );
};
