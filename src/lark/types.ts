export interface LarkRobotConfig {
  webhook: string;
  secret?: string;
}

export type MsgType = 'text' | 'post' | 'image' | 'share_chat' | 'interactive';

export interface TextMessage {
  text: string;
}

export interface PostContent {
  tag: 'text' | 'a' | 'at' | 'img';
  text?: string;
  href?: string;
  user_id?: string;
  user_name?: string;
  image_key?: string;
}

export interface PostMessage {
  zh_cn?: {
    title?: string;
    content: PostContent[][];
  };
  en_us?: {
    title?: string;
    content: PostContent[][];
  };
}

export interface ImageMessage {
  image_key: string;
}

export interface ShareChatMessage {
  share_chat_id: string;
}

export interface CardMessage {
  [key: string]: any;
}

export interface LarkResponse {
  code: number;
  msg: string;
  data?: any;
}
