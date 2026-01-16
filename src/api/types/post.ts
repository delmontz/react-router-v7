/**
 * Post(投稿)関連のAPI型定義
 * デモ用API
 */

export type Post = {
  id: string;
  title: string;
  body: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  tags: string[];
  likes: number;
  createdAt: string;
};

export type GetPostsResponse = {
  posts: Post[];
  total: number;
};

export type GetPostResponse = {
  post: Post;
};
