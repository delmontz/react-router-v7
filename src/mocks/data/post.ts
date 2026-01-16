import type { Post } from '@/api/types';

/**
 * 投稿のモックデータ
 */
export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'React Router v7の新機能について',
    body: 'React Router v7では、データローディングやエラーハンドリングが大幅に改善されました。新しいAPIにより、より直感的にルーティングを設計できるようになっています。特にloaderとactionの概念は、サーバーサイドとクライアントサイドの両方で一貫したデータフローを実現します。',
    author: {
      id: '1',
      name: '田中 太郎',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tanaka',
    },
    tags: ['React', 'Router', 'フロントエンド'],
    likes: 42,
    createdAt: '2024-03-10T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'MSWを使ったモック戦略',
    body: 'Mock Service Worker (MSW) は、Service Workerを利用してネットワークリクエストをインターセプトするライブラリです。開発時やテスト時にバックエンドなしでフロントエンド開発を進めることができます。型定義と組み合わせることで、APIの契約を明確にしながら開発できます。',
    author: {
      id: '2',
      name: '佐藤 花子',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sato',
    },
    tags: ['MSW', 'テスト', 'モック'],
    likes: 38,
    createdAt: '2024-03-09T14:30:00.000Z',
  },
  {
    id: '3',
    title: 'TypeScriptで型安全なAPI設計',
    body: 'フロントエンドとバックエンドで型定義を共有することで、APIの整合性を保証できます。この記事では、zodやtRPCなどのツールを使わずに、シンプルな型定義の共有方法を紹介します。MSWと組み合わせることで、開発効率が大幅に向上します。',
    author: {
      id: '3',
      name: '山田 次郎',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yamada',
    },
    tags: ['TypeScript', 'API', '型安全'],
    likes: 56,
    createdAt: '2024-03-08T09:15:00.000Z',
  },
  {
    id: '4',
    title: 'Tailwind CSS v4の変更点',
    body: 'Tailwind CSS v4では、設定ファイルがCSSベースになり、より直感的にカスタマイズできるようになりました。@themeディレクティブを使って、デザイントークンを定義できます。また、パフォーマンスも大幅に改善されています。',
    author: {
      id: '1',
      name: '田中 太郎',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tanaka',
    },
    tags: ['Tailwind', 'CSS', 'デザイン'],
    likes: 29,
    createdAt: '2024-03-07T16:45:00.000Z',
  },
  {
    id: '5',
    title: 'Viteで高速な開発環境を構築',
    body: 'Viteは、ESモジュールを活用した次世代のフロントエンドビルドツールです。開発サーバーの起動が非常に高速で、HMR（Hot Module Replacement）もほぼ瞬時に反映されます。プラグインエコシステムも充実しており、様々なフレームワークに対応しています。',
    author: {
      id: '2',
      name: '佐藤 花子',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sato',
    },
    tags: ['Vite', 'ビルドツール', '開発環境'],
    likes: 45,
    createdAt: '2024-03-06T11:20:00.000Z',
  },
];

export const getPostsData = () => mockPosts;

export const getPostData = (id: string) => mockPosts.find((p) => p.id === id);
