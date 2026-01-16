import apiClient from '../client';
import type { GetPostsResponse, GetPostResponse } from '../types';

/**
 * 投稿関連のAPIエンドポイント
 */

// 投稿一覧取得
export const getPosts = async (): Promise<GetPostsResponse> => {
  const response = await apiClient.get<GetPostsResponse>('/posts');
  return response.data;
};

// 投稿詳細取得
export const getPost = async (postId: string): Promise<GetPostResponse> => {
  const response = await apiClient.get<GetPostResponse>(`/posts/${postId}`);
  return response.data;
};
