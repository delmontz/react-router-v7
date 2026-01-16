/**
 * Notification(お知らせ)関連のAPI型定義
 * MSWとaxiosの両方で使用
 */

// お知らせエンティティ
export type Notification = {
  id: string;
  title: string;
  content: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
};

export type NotificationType = 'info' | 'warning' | 'success' | 'error';

// お知らせ作成リクエスト
export type CreateNotificationRequest = {
  title: string;
  content: string;
  type: NotificationType;
};

// お知らせ作成レスポンス
export type CreateNotificationResponse = {
  notification: Notification;
};

// お知らせ取得レスポンス
export type GetNotificationResponse = {
  notification: Notification;
};

// お知らせ一覧取得レスポンス
export type GetNotificationsResponse = {
  notifications: Notification[];
  total: number;
  unreadCount: number;
};

// お知らせ既読更新リクエスト
export type MarkAsReadRequest = {
  notificationIds: string[];
};

// お知らせ既読更新レスポンス
export type MarkAsReadResponse = {
  updatedCount: number;
};
