import axios from 'axios';

const KAKAO_API_KEY = import.meta.env.VITE_KAKAO_REST_API_KEY;

export interface BookSearchParams {
  query: string;
  sort?: 'accuracy' | 'latest'; // default accuracy
  page?: number; // 1 ~ 50 default 1
  size?: number; // 1 ~ 50 default 10
  target?: 'title' | 'isbn' | 'publisher' | 'person';
}

export interface Book {
  title: string;
  contents: string;
  url: string;
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  sale_price: number;
  thumbnail: string;
  status: string;
}

export interface BookSearchResponse {
  meta: {
    total_count: number;
    pageable_count: number;
    is_end: boolean;
  };
  documents: Book[];
}

export const searchBooks = (params: BookSearchParams) => {
  return axios.get('https://dapi.kakao.com/v3/search/book', {
    headers: {
      Authorization: `KakaoAK ${KAKAO_API_KEY}`,
    },
    params,
  });
};
