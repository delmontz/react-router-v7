/**
 * API共通の型定義
 * MSWとaxiosの両方で使用する型を定義
 */

// 共通レスポンス型
export type ApiResponse<T> = {
  data: T;
  message: string;
  success: boolean;
};

// ページネーション用の型
export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// エラーレスポンス型
export type ApiError = {
  message: string;
  code: string;
  details?: Record<string, string[]>;
};

// User関連の型をエクスポート
export * from './user';

// Notification関連の型をエクスポート
export * from './notification';

// Post関連の型をエクスポート
export * from './post';
