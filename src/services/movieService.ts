import axios from 'axios';
import type { Movie } from '../types/movie.ts';

interface ArticlesHttpResponse {
  results: Movie[];
  total_pages: number;
}

const api_key = import.meta.env.VITE_API_KEY;

const baseURL = 'https://api.themoviedb.org/3';

export const fetchMovies = async (topic: string, page: number) => {
  const response = await axios.get<ArticlesHttpResponse>(
    `${baseURL}/search/movie?query=${topic}`,
    {
      params: {
        query: topic,
        page,
      },
      headers: {
        Authorization: `Bearer ${api_key}`,
      },
    }
  );
  return response.data;
};
