import axios, { AxiosError, type AxiosInstance } from 'axios';
import type { ApiError } from './types';

// APIクライアントのインスタンスを作成
const apiClient: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// リクエストインターセプター
apiClient.interceptors.request.use(
  (config) => {
    // 認証トークンがある場合はヘッダーに追加
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// レスポンスインターセプター
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError<ApiError>) => {
    // エラーハンドリング
    if (error.response) {
      const { status } = error.response;
      
      switch (status) {
        case 401:
          // 未認証の場合の処理
          localStorage.removeItem('auth_token');
          break;
        case 403:
          // 権限エラーの場合の処理
          console.error('権限がありません');
          break;
        case 404:
          console.error('リソースが見つかりません');
          break;
        case 500:
          console.error('サーバーエラーが発生しました');
          break;
      }
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
