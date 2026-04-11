# Certicos Books

## 프로젝트 개요
카카오 도서 검색 API를 활용한 도서 검색 및 찜하기 웹 애플리케이션입니다.

---

## 실행 방법 및 환경 설정

### 요구 사항
- Node.js 18 이상
- 카카오 REST API 키 (제공해드린 `.env`파일 사용)

### 환경 변수 설정

`.env.example`을 참고해 프로젝트 루트에 `.env` 파일을 생성하고 카카오 REST API 키를 입력합니다.

```
VITE_KAKAO_REST_API_KEY=your_kakao_rest_api_key
```

### 설치 및 실행

```bash
npm install

# http://localhost:5173로 접속
npm run dev
```

---

## 폴더 구조 및 주요 코드 설명

```
src/
├── api/
│   └── kakaoBook.ts          # 카카오 도서 검색 API 요청 및 타입 정의
├── assets/icons/             # SVG 아이콘
├── components/
│   └── BookItem.tsx          # 도서 목록 아이템 (기본형)
│   └── BookItemDetail.tsx    # 도서 목록 아이템 (상세보기)
│   └── DetailToggleButton.tsx # 상세보기 토글 버튼
│   └── HeartButton.tsx       # 찜하기 토글 버튼
│   └── PurchaseButton.tsx    # 구매하기 버튼
├── contexts/
│   └── WishlistContext.tsx   # 찜하기 전역 상태 (Context + Provider + Hook)
├── hooks/
│   ├── kakaoBook.ts          # useInfiniteQuery 기반 도서 검색 훅
│   ├── useSearchHistory.ts   # 검색 기록 관리 훅 (localStorage)
│   └── useInfiniteScroll.ts  # IntersectionObserver 기반 무한 스크롤 훅
├── layouts/
│   └── RootLayout.tsx        # 공통 헤더 및 라우터 아울렛
├── pages/
│   ├── SearchBooks/
│   │   ├── SearchBooks.tsx       # 검색 페이지 (검색 상태 통합 관리)
│   │   ├── SearchInput.tsx       # 검색창 + 검색 기록 UI
│   │   ├── DetailSearch.tsx      # 상세 검색 팝업 (제목/저자명/출판사)
│   └── WishList/
│       └── WishList.tsx          # 찜한 책 목록 페이지
└── utils.ts                  # 서점 링크 생성 등 유틸리티 함수
```

---

## 라이브러리 선택 이유

### TanStack Router
파일 기반 라우팅 대신 코드 기반으로 라우트를 정의해 타입 안전한 라우팅을 구성했습니다.
`beforeLoad`를 통해 `/` 접근 시 `/search`로 리다이렉트하는 가드를 간결하게 표현할 수 있었습니다.

### TailwindCSS
`@theme` 블록으로 디자인 토큰(색상, 폰트)을 CSS 변수로 정의해 일관된 스타일을 유지했습니다.
`@utility`로 프로젝트 전용 타이포그래피 클래스를 추가해 디자인 시스템과 동일한 이름으로 사용했습니다.

### vite-plugin-svgr
SVG를 React 컴포넌트로 import(`?react`)해 `currentColor`를 통한 색상 제어와 `width`/`height` prop을 직접 전달할 수 있도록 했습니다.
별도 이미지 태그 없이 SVG 아이콘을 타입 안전하게 사용합니다.

---

## 강조하고 싶은 기능

### 1. 두 검색 모드의 상호 배타적 초기화

일반 검색과 상세 검색은 서로 상태를 공유하지 않으며, 한쪽을 실행하면 다른 쪽이 초기화됩니다.

- 상세 검색 실행 시 → `SearchInput`에 `key` prop을 변경해 컴포넌트를 리마운트하여 입력값 초기화
- 일반 검색 실행 시 → `searchParams`에서 `target` 필드를 제거하여 상세 검색 조건 초기화

```tsx
// SearchBooks.tsx
const handleDetailSearch = (keyword, target) => {
  setSearchParams({ query: keyword, target, size: 10 });
  setSearchInputKey((k) => k + 1); // SearchInput 리마운트
};
const handleGeneralSearch = (keyword) => {
  setSearchParams({ query: keyword, size: 10 }); // target 없음
};
```

### 2. 재사용 가능한 무한 스크롤 훅

`IntersectionObserver`를 추상화한 `useInfiniteScroll` 훅을 만들어 두 가지 다른 성격의 무한 스크롤에 모두 적용했습니다.

- **도서 검색** (`SearchBooks`): `useInfiniteQuery`의 `fetchNextPage`와 연결해 API 요청 기반으로 동작
- **찜한 책** (`WishList`): localStorage에 저장된 전체 목록을 `visibleCount`로 슬라이싱해 클라이언트 사이드로 동작

```ts
// useInfiniteScroll.ts
export const useInfiniteScroll = (onIntersect: () => void) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) onIntersect();
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [onIntersect]);
  return ref;
};
```

### 3. 찜하기 데이터 설계

찜하기는 외부 API가 없으므로 클라이언트에서 전체 데이터를 관리합니다. ISBN이 아닌 **찜한 시점의 `Book` 객체 전체**를 localStorage에 저장합니다. 이렇게 하면 이후 API 응답이 변경되더라도 찜한 당시의 데이터(가격, 제목 등)를 그대로 표시할 수 있습니다.

여러 `BookItem`이 동시에 찜 상태를 공유해야 하므로 React Context로 전역 상태를 관리하며, 상태 변경 시 localStorage에도 즉시 동기화합니다.

```ts
// WishlistContext.tsx
const toggleWishlist = (book: Book) => {
  setWishlist((prev) => {
    const next = prev.some((b) => b.isbn === book.isbn)
      ? prev.filter((b) => b.isbn !== book.isbn)
      : [book, ...prev]; // Book 객체 전체 저장
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    return next;
  });
};
```
