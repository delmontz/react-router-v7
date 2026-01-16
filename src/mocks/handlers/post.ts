import { http, HttpResponse, delay } from 'msw';
import type { GetPostsResponse, GetPostResponse } from '@/api/types';
import { getPostsData, getPostData } from '../data';

/**
 * 投稿関連のMSWハンドラー
 */
export const postHandlers = [
  // 投稿一覧取得
  http.get('/api/posts', async () => {
    await delay(300);

    const posts = getPostsData();
    const response: GetPostsResponse = {
      posts,
      total: posts.length,
    };

    return HttpResponse.json(response);
  }),

  // 投稿詳細取得
  http.get('/api/posts/:postId', async ({ params }) => {
    await delay(200);

    const { postId } = params;
    const post = getPostData(postId as string);

    if (!post) {
      return HttpResponse.json(
        { message: '投稿が見つかりません', code: 'POST_NOT_FOUND' },
        { status: 404 }
      );
    }

    const response: GetPostResponse = { post };
    return HttpResponse.json(response);
  }),
];
