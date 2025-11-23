import { generateSignature } from './signature';
import type {
  LarkRobotConfig,
  TextMessage,
  PostMessage,
  ImageMessage,
  ShareChatMessage,
  CardMessage,
  LarkResponse,
  MsgType
} from './types';

export class LarkRobot {
  private webhook: string;
  private secret?: string;

  constructor(config: LarkRobotConfig) {
    this.webhook = config.webhook;
    this.secret = config.secret;
  }

  private async send(msgType: MsgType, content: any): Promise<LarkResponse> {
    const body: any = { msg_type: msgType, content };

    if (this.secret) {
      const timestamp = Math.floor(Date.now() / 1000);
      body.timestamp = timestamp;
      body.sign = generateSignature(this.secret, timestamp);
    }

    const response = await fetch(this.webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    return response.json() as Promise<LarkResponse>;
  }

  async sendText(text: string): Promise<LarkResponse> {
    return this.send('text', { text } as TextMessage);
  }

  async sendPost(post: PostMessage): Promise<LarkResponse> {
    return this.send('post', { post });
  }

  async sendImage(imageKey: string): Promise<LarkResponse> {
    return this.send('image', { image_key: imageKey } as ImageMessage);
  }

  async sendShareChat(chatId: string): Promise<LarkResponse> {
    return this.send('share_chat', { share_chat_id: chatId } as ShareChatMessage);
  }

  async sendCard(card: CardMessage): Promise<LarkResponse> {
    const body: any = { msg_type: 'interactive', card };

    if (this.secret) {
      const timestamp = Math.floor(Date.now() / 1000);
      body.timestamp = timestamp;
      body.sign = generateSignature(this.secret, timestamp);
    }

    const response = await fetch(this.webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    return response.json() as Promise<LarkResponse>;
  }
}
