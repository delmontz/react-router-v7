import { http, HttpResponse, delay } from 'msw';
import type {
  CreateUserRequest,
  CreateUserResponse,
  GetUserResponse,
  GetUsersResponse,
  UpdateUserRequest,
  UpdateUserResponse,
  User,
} from '@/api/types';
import {
  getUsersData,
  getUserData,
  addUserData,
  updateUserData,
  deleteUserData,
} from '../data';

/**
 * ユーザー関連のMSWハンドラー
 */
export const userHandlers = [
  // ユーザー一覧取得
  http.get('/api/users', async () => {
    await delay(300);

    const users = getUsersData();
    const response: GetUsersResponse = {
      users,
      total: users.length,
    };

    return HttpResponse.json(response);
  }),

  // ユーザー詳細取得
  http.get('/api/users/:userId', async ({ params }) => {
    await delay(200);

    const { userId } = params;
    const user = getUserData(userId as string);

    if (!user) {
      return HttpResponse.json(
        { message: 'ユーザーが見つかりません', code: 'USER_NOT_FOUND' },
        { status: 404 }
      );
    }

    const response: GetUserResponse = { user };
    return HttpResponse.json(response);
  }),

  // ユーザー作成
  http.post('/api/users', async ({ request }) => {
    await delay(400);

    const body = (await request.json()) as CreateUserRequest;

    // バリデーション
    if (!body.email || !body.name || !body.password) {
      return HttpResponse.json(
        {
          message: '必須項目が不足しています',
          code: 'VALIDATION_ERROR',
          details: {
            email: !body.email ? ['メールアドレスは必須です'] : [],
            name: !body.name ? ['名前は必須です'] : [],
            password: !body.password ? ['パスワードは必須です'] : [],
          },
        },
        { status: 400 }
      );
    }

    // メールアドレスの重複チェック
    const existingUser = getUsersData().find((u) => u.email === body.email);
    if (existingUser) {
      return HttpResponse.json(
        {
          message: 'このメールアドレスは既に使用されています',
          code: 'EMAIL_ALREADY_EXISTS',
        },
        { status: 409 }
      );
    }

    const newUser: User = {
      id: String(Date.now()),
      email: body.email,
      name: body.name,
      role: body.role || 'user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addUserData(newUser);

    const response: CreateUserResponse = { user: newUser };
    return HttpResponse.json(response, { status: 201 });
  }),

  // ユーザー更新
  http.patch('/api/users/:userId', async ({ params, request }) => {
    await delay(300);

    const { userId } = params;
    const body = (await request.json()) as UpdateUserRequest;

    const updatedUser = updateUserData(userId as string, body);

    if (!updatedUser) {
      return HttpResponse.json(
        { message: 'ユーザーが見つかりません', code: 'USER_NOT_FOUND' },
        { status: 404 }
      );
    }

    const response: UpdateUserResponse = { user: updatedUser };
    return HttpResponse.json(response);
  }),

  // ユーザー削除
  http.delete('/api/users/:userId', async ({ params }) => {
    await delay(300);

    const { userId } = params;
    const deleted = deleteUserData(userId as string);

    if (!deleted) {
      return HttpResponse.json(
        { message: 'ユーザーが見つかりません', code: 'USER_NOT_FOUND' },
        { status: 404 }
      );
    }

    return new HttpResponse(null, { status: 204 });
  }),
];
