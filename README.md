# Lark Robot Utility

TypeScript utility library for sending webhook messages to Lark (Feishu) group chat robots.

## Installation

```bash
npm install @wuhen-kit/robot-utils
```

## Usage

### Basic Usage

```typescript
import { LarkRobot } from '@wuhen-kit/robot-utils';

const robot = new LarkRobot({
  webhook: 'https://open.larksuite.com/open-apis/bot/v2/hook/your-webhook-id'
});

// Send text message
await robot.sendText('Hello World');
```

### With Signature Verification

```typescript
const robot = new LarkRobot({
  webhook: 'https://open.larksuite.com/open-apis/bot/v2/hook/your-webhook-id',
  secret: 'your-secret-key'
});
```

### Send Rich Text Message

```typescript
await robot.sendPost({
  zh_cn: {
    title: 'Project Update',
    content: [
      [
        { tag: 'text', text: 'Updated to ' },
        { tag: 'a', text: 'v2.0', href: 'https://example.com' }
      ],
      [
        { tag: 'at', user_id: 'ou_xxx' },
        { tag: 'text', text: ' please check' }
      ]
    ]
  }
});
```

### Send Image Message

```typescript
await robot.sendImage('img_xxx');
```

### Send Share Chat

```typescript
await robot.sendShareChat('oc_xxx');
```

### Send Card Message

```typescript
await robot.sendCard({
  header: {
    title: { tag: 'plain_text', content: 'Card Title' }
  },
  elements: [
    { tag: 'div', text: { tag: 'plain_text', content: 'Card Content' } }
  ]
});
```

## API

### LarkRobot

#### Constructor

```typescript
new LarkRobot(config: LarkRobotConfig)
```

- `config.webhook`: Lark robot webhook URL
- `config.secret`: Optional, signature secret key

#### Methods

- `sendText(text: string)`: Send text message
- `sendPost(post: PostMessage)`: Send rich text message
- `sendImage(imageKey: string)`: Send image message
- `sendShareChat(chatId: string)`: Send share chat
- `sendCard(card: CardMessage)`: Send card message

## Requirements

- Node.js >= 22.0.0

## License

MIT
