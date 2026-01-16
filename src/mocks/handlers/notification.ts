import { http, HttpResponse, delay } from 'msw';
import type {
  CreateNotificationRequest,
  CreateNotificationResponse,
  GetNotificationResponse,
  GetNotificationsResponse,
  MarkAsReadRequest,
  MarkAsReadResponse,
  Notification,
} from '@/api/types';
import {
  getNotificationsData,
  getNotificationData,
  addNotificationData,
  markNotificationsAsRead,
  deleteNotificationData,
  getUnreadCount,
} from '../data';

/**
 * お知らせ関連のMSWハンドラー
 */
export const notificationHandlers = [
  // お知らせ一覧取得
  http.get('/api/notifications', async () => {
    await delay(300);

    const notifications = getNotificationsData();
    const response: GetNotificationsResponse = {
      notifications,
      total: notifications.length,
      unreadCount: getUnreadCount(),
    };

    return HttpResponse.json(response);
  }),

  // お知らせ詳細取得
  http.get('/api/notifications/:notificationId', async ({ params }) => {
    await delay(200);

    const { notificationId } = params;
    const notification = getNotificationData(notificationId as string);

    if (!notification) {
      return HttpResponse.json(
        { message: 'お知らせが見つかりません', code: 'NOTIFICATION_NOT_FOUND' },
        { status: 404 }
      );
    }

    const response: GetNotificationResponse = { notification };
    return HttpResponse.json(response);
  }),

  // お知らせ作成
  http.post('/api/notifications', async ({ request }) => {
    await delay(400);

    const body = (await request.json()) as CreateNotificationRequest;

    // バリデーション
    if (!body.title || !body.content || !body.type) {
      return HttpResponse.json(
        {
          message: '必須項目が不足しています',
          code: 'VALIDATION_ERROR',
          details: {
            title: !body.title ? ['タイトルは必須です'] : [],
            content: !body.content ? ['内容は必須です'] : [],
            type: !body.type ? ['種類は必須です'] : [],
          },
        },
        { status: 400 }
      );
    }

    const newNotification: Notification = {
      id: String(Date.now()),
      title: body.title,
      content: body.content,
      type: body.type,
      isRead: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addNotificationData(newNotification);

    const response: CreateNotificationResponse = { notification: newNotification };
    return HttpResponse.json(response, { status: 201 });
  }),

  // お知らせ既読にする
  http.post('/api/notifications/mark-as-read', async ({ request }) => {
    await delay(200);

    const body = (await request.json()) as MarkAsReadRequest;

    if (!body.notificationIds || body.notificationIds.length === 0) {
      return HttpResponse.json(
        {
          message: 'お知らせIDを指定してください',
          code: 'VALIDATION_ERROR',
        },
        { status: 400 }
      );
    }

    const updatedCount = markNotificationsAsRead(body.notificationIds);

    const response: MarkAsReadResponse = { updatedCount };
    return HttpResponse.json(response);
  }),

  // お知らせ削除
  http.delete('/api/notifications/:notificationId', async ({ params }) => {
    await delay(300);

    const { notificationId } = params;
    const deleted = deleteNotificationData(notificationId as string);

    if (!deleted) {
      return HttpResponse.json(
        { message: 'お知らせが見つかりません', code: 'NOTIFICATION_NOT_FOUND' },
        { status: 404 }
      );
    }

    return new HttpResponse(null, { status: 204 });
  }),
];
