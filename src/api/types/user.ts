/**
 * User関連のAPI型定義
 * MSWとaxiosの両方で使用
 */

// ユーザーエンティティ
export type User = {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
};

export type UserRole = 'admin' | 'user' | 'guest';

// ユーザー作成リクエスト
export type CreateUserRequest = {
  email: string;
  name: string;
  password: string;
  role?: UserRole;
};

// ユーザー作成レスポンス
export type CreateUserResponse = {
  user: User;
};

// ユーザー取得レスポンス
export type GetUserResponse = {
  user: User;
};

// ユーザー一覧取得レスポンス
export type GetUsersResponse = {
  users: User[];
  total: number;
};

// ユーザー更新リクエスト
export type UpdateUserRequest = {
  name?: string;
  avatar?: string;
  role?: UserRole;
};

// ユーザー更新レスポンス
export type UpdateUserResponse = {
  user: User;
};
