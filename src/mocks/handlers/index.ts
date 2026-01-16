import { userHandlers } from './user';
import { notificationHandlers } from './notification';
import { postHandlers } from './post';

/**
 * 全てのMSWハンドラーを統合
 */
export const handlers = [...userHandlers, ...notificationHandlers, ...postHandlers];
