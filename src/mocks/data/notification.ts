import type { Notification } from '@/api/types';

/**
 * お知らせのモックデータ
 */
export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'システムメンテナンスのお知らせ',
    content:
      '2024年3月15日(金) 02:00〜06:00にシステムメンテナンスを実施いたします。この時間帯はサービスをご利用いただけません。ご不便をおかけしますが、何卒ご了承ください。',
    type: 'warning',
    isRead: false,
    createdAt: '2024-03-10T09:00:00.000Z',
    updatedAt: '2024-03-10T09:00:00.000Z',
  },
  {
    id: '2',
    title: '新機能リリースのお知らせ',
    content:
      'ダッシュボード機能を新しくリリースしました。より直感的なUIでデータを確認できるようになりました。ぜひお試しください！',
    type: 'info',
    isRead: false,
    createdAt: '2024-03-08T14:30:00.000Z',
    updatedAt: '2024-03-08T14:30:00.000Z',
  },
  {
    id: '3',
    title: 'セキュリティアップデート完了',
    content:
      'セキュリティアップデートが正常に完了しました。最新のセキュリティパッチが適用されています。',
    type: 'success',
    isRead: true,
    createdAt: '2024-03-05T10:00:00.000Z',
    updatedAt: '2024-03-05T11:00:00.000Z',
  },
  {
    id: '4',
    title: '障害発生のお知らせ',
    content:
      '現在、一部のサービスで障害が発生しております。復旧作業を進めておりますので、しばらくお待ちください。',
    type: 'error',
    isRead: true,
    createdAt: '2024-03-01T08:00:00.000Z',
    updatedAt: '2024-03-01T09:30:00.000Z',
  },
];

// モックデータを管理する簡易ストア
let notifications = [...mockNotifications];

export const getNotificationsData = () => notifications;

export const getNotificationData = (id: string) =>
  notifications.find((n) => n.id === id);

export const addNotificationData = (notification: Notification) => {
  notifications = [...notifications, notification];
  return notification;
};

export const markNotificationsAsRead = (ids: string[]) => {
  let updatedCount = 0;
  notifications = notifications.map((n) => {
    if (ids.includes(n.id) && !n.isRead) {
      updatedCount++;
      return { ...n, isRead: true, updatedAt: new Date().toISOString() };
    }
    return n;
  });
  return updatedCount;
};

export const deleteNotificationData = (id: string) => {
  const index = notifications.findIndex((n) => n.id === id);
  if (index !== -1) {
    notifications = notifications.filter((n) => n.id !== id);
    return true;
  }
  return false;
};

export const getUnreadCount = () =>
  notifications.filter((n) => !n.isRead).length;

export const resetNotificationsData = () => {
  notifications = [...mockNotifications];
};
