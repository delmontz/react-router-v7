import type { User } from '@/api/types';

/**
 * ユーザーのモックデータ
 */
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    name: '管理者 太郎',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    email: 'user@example.com',
    name: '一般 花子',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    role: 'user',
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-15T00:00:00.000Z',
  },
  {
    id: '3',
    email: 'guest@example.com',
    name: 'ゲスト ユーザー',
    role: 'guest',
    createdAt: '2024-02-01T00:00:00.000Z',
    updatedAt: '2024-02-01T00:00:00.000Z',
  },
];

// モックデータを管理する簡易ストア
let users = [...mockUsers];

export const getUsersData = () => users;

export const getUserData = (id: string) => users.find((u) => u.id === id);

export const addUserData = (user: User) => {
  users = [...users, user];
  return user;
};

export const updateUserData = (id: string, data: Partial<User>) => {
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...data, updatedAt: new Date().toISOString() };
    return users[index];
  }
  return null;
};

export const deleteUserData = (id: string) => {
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users = users.filter((u) => u.id !== id);
    return true;
  }
  return false;
};

export const resetUsersData = () => {
  users = [...mockUsers];
};
