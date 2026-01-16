import apiClient from '../client';
import type {
  CreateUserRequest,
  CreateUserResponse,
  GetUserResponse,
  GetUsersResponse,
  UpdateUserRequest,
  UpdateUserResponse,
} from '../types';

/**
 * ユーザー関連のAPIエンドポイント
 */

// ユーザー一覧取得
export const getUsers = async (): Promise<GetUsersResponse> => {
  const response = await apiClient.get<GetUsersResponse>('/users');
  return response.data;
};

// ユーザー詳細取得
export const getUser = async (userId: string): Promise<GetUserResponse> => {
  const response = await apiClient.get<GetUserResponse>(`/users/${userId}`);
  return response.data;
};

// ユーザー作成
export const createUser = async (
  data: CreateUserRequest
): Promise<CreateUserResponse> => {
  const response = await apiClient.post<CreateUserResponse>('/users', data);
  return response.data;
};

// ユーザー更新
export const updateUser = async (
  userId: string,
  data: UpdateUserRequest
): Promise<UpdateUserResponse> => {
  const response = await apiClient.patch<UpdateUserResponse>(
    `/users/${userId}`,
    data
  );
  return response.data;
};

// ユーザー削除
export const deleteUser = async (userId: string): Promise<void> => {
  await apiClient.delete(`/users/${userId}`);
};
