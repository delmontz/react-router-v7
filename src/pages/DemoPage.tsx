import { useState, useEffect, useCallback } from 'react';
import type {
  User,
  Notification,
  CreateUserRequest,
  CreateNotificationRequest,
} from '@/api/types';
import {
  getUsers,
  createUser,
  getNotifications,
  createNotification,
  markAsRead,
} from '@/api/endpoints';

export function DemoPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ユーザー作成フォームの状態
  const [newUser, setNewUser] = useState<CreateUserRequest>({
    email: '',
    name: '',
    password: '',
    role: 'user',
  });

  // お知らせ作成フォームの状態
  const [newNotification, setNewNotification] =
    useState<CreateNotificationRequest>({
      title: '',
      content: '',
      type: 'info',
    });

  // データを取得
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [usersResponse, notificationsResponse] = await Promise.all([
        getUsers(),
        getNotifications(),
      ]);

      setUsers(usersResponse.users);
      setNotifications(notificationsResponse.notifications);
      setUnreadCount(notificationsResponse.unreadCount);
    } catch (err) {
      setError('データの取得に失敗しました');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ユーザー作成
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUser(newUser);
      setNewUser({ email: '', name: '', password: '', role: 'user' });
      await fetchData();
    } catch (err) {
      console.error('ユーザー作成に失敗しました', err);
    }
  };

  // お知らせ作成
  const handleCreateNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createNotification(newNotification);
      setNewNotification({ title: '', content: '', type: 'info' });
      await fetchData();
    } catch (err) {
      console.error('お知らせ作成に失敗しました', err);
    }
  };

  // お知らせを既読にする
  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await markAsRead({ notificationIds: [notificationId] });
      await fetchData();
    } catch (err) {
      console.error('既読にする処理に失敗しました', err);
    }
  };

  // ロール表示用
  const getRoleBadge = (role: User['role']) => {
    const roleStyles: Record<User['role'], string> = {
      admin: 'bg-accent/20 text-accent',
      user: 'bg-blue-500/20 text-blue-400',
      guest: 'bg-text-secondary/20 text-text-secondary',
    };
    const roleLabels: Record<User['role'], string> = {
      admin: '管理者',
      user: '一般',
      guest: 'ゲスト',
    };
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide rounded-full ${roleStyles[role]}`}
      >
        {roleLabels[role]}
      </span>
    );
  };

  // お知らせタイプ表示用
  const getNotificationTypeBadge = (type: Notification['type']) => {
    const typeStyles: Record<Notification['type'], string> = {
      info: 'bg-blue-500/20 text-blue-400',
      warning: 'bg-yellow-500/20 text-yellow-400',
      success: 'bg-green-500/20 text-green-400',
      error: 'bg-red-500/20 text-red-400',
    };
    const typeLabels: Record<Notification['type'], string> = {
      info: '情報',
      warning: '警告',
      success: '成功',
      error: 'エラー',
    };
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide rounded-full ${typeStyles[type]}`}
      >
        {typeLabels[type]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-text-secondary">
        <div className="w-12 h-12 border-3 border-border border-t-accent rounded-full animate-spin" />
        <p>読み込み中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-red-400">
        <p>{error}</p>
        <button
          onClick={fetchData}
          className="px-6 py-2 bg-gradient-to-r from-accent to-accent-dark text-white font-medium rounded-lg shadow-glow hover:-translate-y-0.5 hover:shadow-lg transition-all"
        >
          再試行
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold gradient-text mb-2">API デモページ</h1>
      <p className="text-lg text-text-secondary mb-8">
        MSWでモックされたAPIを使用して、ユーザーとお知らせの操作をデモします。
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* ユーザーセクション */}
        <section className="flex flex-col gap-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary">
            <span className="text-2xl">👥</span>
            ユーザー管理
          </h2>

          {/* ユーザー作成フォーム */}
          <form
            onSubmit={handleCreateUser}
            className="bg-bg-secondary border border-border rounded-xl p-6 shadow-lg hover:border-border-hover hover:shadow-xl transition-all"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4 pb-2 border-b border-border">
              新規ユーザー作成
            </h3>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="user-email"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  メールアドレス
                </label>
                <input
                  id="user-email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  placeholder="user@example.com"
                  required
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="user-name"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  名前
                </label>
                <input
                  id="user-name"
                  type="text"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, name: e.target.value })
                  }
                  placeholder="山田 太郎"
                  required
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="user-password"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  パスワード
                </label>
                <input
                  id="user-password"
                  type="password"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="user-role"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  ロール
                </label>
                <select
                  id="user-role"
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      role: e.target.value as User['role'],
                    })
                  }
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                >
                  <option value="user">一般</option>
                  <option value="admin">管理者</option>
                  <option value="guest">ゲスト</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-2.5 bg-gradient-to-r from-accent to-accent-dark text-white font-medium rounded-lg shadow-glow hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all"
              >
                ユーザーを作成
              </button>
            </div>
          </form>

          {/* ユーザー一覧 */}
          <div className="bg-bg-secondary border border-border rounded-xl p-6 shadow-lg hover:border-border-hover hover:shadow-xl transition-all">
            <h3 className="text-lg font-semibold text-text-primary mb-4 pb-2 border-b border-border">
              ユーザー一覧 ({users.length})
            </h3>
            <ul className="flex flex-col gap-2">
              {users.map((user) => (
                <li
                  key={user.id}
                  className="flex items-center gap-4 p-4 bg-bg-tertiary rounded-lg hover:bg-bg-hover transition-colors"
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center bg-gradient-to-r from-accent to-accent-dark text-white font-semibold text-xl">
                        {user.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 font-medium text-text-primary">
                      {user.name}
                      {getRoleBadge(user.role)}
                    </div>
                    <div className="text-sm text-text-muted truncate">
                      {user.email}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* お知らせセクション */}
        <section className="flex flex-col gap-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary">
            <span className="text-2xl">🔔</span>
            お知らせ
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full ml-2">
                {unreadCount} 未読
              </span>
            )}
          </h2>

          {/* お知らせ作成フォーム */}
          <form
            onSubmit={handleCreateNotification}
            className="bg-bg-secondary border border-border rounded-xl p-6 shadow-lg hover:border-border-hover hover:shadow-xl transition-all"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4 pb-2 border-b border-border">
              新規お知らせ作成
            </h3>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="notification-title"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  タイトル
                </label>
                <input
                  id="notification-title"
                  type="text"
                  value={newNotification.title}
                  onChange={(e) =>
                    setNewNotification({
                      ...newNotification,
                      title: e.target.value,
                    })
                  }
                  placeholder="お知らせのタイトル"
                  required
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="notification-content"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  内容
                </label>
                <textarea
                  id="notification-content"
                  value={newNotification.content}
                  onChange={(e) =>
                    setNewNotification({
                      ...newNotification,
                      content: e.target.value,
                    })
                  }
                  placeholder="お知らせの内容を入力してください"
                  rows={3}
                  required
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-y min-h-20"
                />
              </div>
              <div>
                <label
                  htmlFor="notification-type"
                  className="block text-sm font-medium text-text-secondary mb-1"
                >
                  種類
                </label>
                <select
                  id="notification-type"
                  value={newNotification.type}
                  onChange={(e) =>
                    setNewNotification({
                      ...newNotification,
                      type: e.target.value as Notification['type'],
                    })
                  }
                  className="w-full px-4 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                >
                  <option value="info">情報</option>
                  <option value="warning">警告</option>
                  <option value="success">成功</option>
                  <option value="error">エラー</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-2.5 bg-gradient-to-r from-accent to-accent-dark text-white font-medium rounded-lg shadow-glow hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all"
              >
                お知らせを作成
              </button>
            </div>
          </form>

          {/* お知らせ一覧 */}
          <div className="bg-bg-secondary border border-border rounded-xl p-6 shadow-lg hover:border-border-hover hover:shadow-xl transition-all">
            <h3 className="text-lg font-semibold text-text-primary mb-4 pb-2 border-b border-border">
              お知らせ一覧 ({notifications.length})
            </h3>
            <ul className="flex flex-col gap-2">
              {notifications.map((notification) => (
                <li
                  key={notification.id}
                  className={`p-4 bg-bg-tertiary rounded-lg border-l-3 transition-colors hover:bg-bg-hover ${
                    notification.isRead
                      ? 'border-l-transparent'
                      : 'border-l-accent bg-accent/5'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {getNotificationTypeBadge(notification.type)}
                    <span className="text-xs text-text-muted ml-auto">
                      {new Date(notification.createdAt).toLocaleDateString(
                        'ja-JP'
                      )}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-text-primary mb-1">
                    {notification.title}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed mb-2">
                    {notification.content}
                  </p>
                  {!notification.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="px-3 py-1 text-sm bg-bg-tertiary text-text-primary border border-border rounded-lg hover:bg-bg-hover hover:border-border-hover transition-all"
                    >
                      既読にする
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
