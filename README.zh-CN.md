# 飞书机器人工具库

用于向飞书群聊机器人发送 webhook 消息的 TypeScript 工具库。

## 安装

```bash
npm install @wuhen-kit/robot-utils
```

## 使用

### 基础用法

```typescript
import { LarkRobot } from '@wuhen-kit/robot-utils';

const robot = new LarkRobot({
  webhook: 'https://open.feishu.cn/open-apis/bot/v2/hook/your-webhook-id'
});

// 发送文本消息
await robot.sendText('你好世界');
```

### 使用签名验证

```typescript
const robot = new LarkRobot({
  webhook: 'https://open.feishu.cn/open-apis/bot/v2/hook/your-webhook-id',
  secret: 'your-secret-key'
});
```

### 发送富文本消息

```typescript
await robot.sendPost({
  zh_cn: {
    title: '项目更新',
    content: [
      [
        { tag: 'text', text: '已更新到 ' },
        { tag: 'a', text: 'v2.0', href: 'https://example.com' }
      ],
      [
        { tag: 'at', user_id: 'ou_xxx' },
        { tag: 'text', text: ' 请查看' }
      ]
    ]
  }
});
```

### 发送图片消息

```typescript
await robot.sendImage('img_xxx');
```

### 发送群名片

```typescript
await robot.sendShareChat('oc_xxx');
```

### 发送卡片消息

```typescript
await robot.sendCard({
  header: {
    title: { tag: 'plain_text', content: '卡片标题' }
  },
  elements: [
    { tag: 'div', text: { tag: 'plain_text', content: '卡片内容' } }
  ]
});
```

## API

### LarkRobot

#### 构造函数

```typescript
new LarkRobot(config: LarkRobotConfig)
```

- `config.webhook`: 飞书机器人 webhook 地址
- `config.secret`: 可选，签名密钥

#### 方法

- `sendText(text: string)`: 发送文本消息
- `sendPost(post: PostMessage)`: 发送富文本消息
- `sendImage(imageKey: string)`: 发送图片消息
- `sendShareChat(chatId: string)`: 发送群名片
- `sendCard(card: CardMessage)`: 发送卡片消息

## 环境要求

- Node.js >= 22.0.0

## 许可证

MIT
