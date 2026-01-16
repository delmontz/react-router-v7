import apiClient from '../client';
import type {
  CreateNotificationRequest,
  CreateNotificationResponse,
  GetNotificationResponse,
  GetNotificationsResponse,
  MarkAsReadRequest,
  MarkAsReadResponse,
} from '../types';

/**
 * お知らせ関連のAPIエンドポイント
 */

// お知らせ一覧取得
export const getNotifications = async (): Promise<GetNotificationsResponse> => {
  const response = await apiClient.get<GetNotificationsResponse>('/notifications');
  return response.data;
};

// お知らせ詳細取得
export const getNotification = async (
  notificationId: string
): Promise<GetNotificationResponse> => {
  const response = await apiClient.get<GetNotificationResponse>(
    `/notifications/${notificationId}`
  );
  return response.data;
};

// お知らせ作成
export const createNotification = async (
  data: CreateNotificationRequest
): Promise<CreateNotificationResponse> => {
  const response = await apiClient.post<CreateNotificationResponse>(
    '/notifications',
    data
  );
  return response.data;
};

// お知らせ既読にする
export const markAsRead = async (
  data: MarkAsReadRequest
): Promise<MarkAsReadResponse> => {
  const response = await apiClient.post<MarkAsReadResponse>(
    '/notifications/mark-as-read',
    data
  );
  return response.data;
};

// お知らせ削除
export const deleteNotification = async (
  notificationId: string
): Promise<void> => {
  await apiClient.delete(`/notifications/${notificationId}`);
};
