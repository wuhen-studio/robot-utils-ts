import { LarkRobot } from './robot';

describe('LarkRobot', () => {
  let mockFetch: jest.Mock;

  beforeEach(() => {
    mockFetch = jest.fn().mockResolvedValue({
      json: async () => ({ code: 0, msg: 'success' })
    });
    global.fetch = mockFetch as any;
  });

  test('构造函数', () => {
    const robot = new LarkRobot({ webhook: 'https://example.com/hook' });
    expect(robot).toBeDefined();
  });

  test('sendText 发送文本消息', async () => {
    const robot = new LarkRobot({ webhook: 'https://example.com/hook' });
    const result = await robot.sendText('测试消息');

    expect(result.code).toBe(0);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toBe('https://example.com/hook');

    const body = JSON.parse(options.body);
    expect(body.msg_type).toBe('text');
    expect(body.content.text).toBe('测试消息');
  });

  test('sendText 使用签名', async () => {
    const robot = new LarkRobot({
      webhook: 'https://example.com/hook',
      secret: 'test-secret'
    });
    await robot.sendText('测试');

    const [, options] = mockFetch.mock.calls[0];
    const body = JSON.parse(options.body);

    expect(body.timestamp).toBeDefined();
    expect(body.sign).toBeDefined();
  });

  test('sendPost 发送富文本消息', async () => {
    const robot = new LarkRobot({ webhook: 'https://example.com/hook' });
    await robot.sendPost({
      zh_cn: {
        title: '标题',
        content: [[{ tag: 'text', text: '内容' }]]
      }
    });

    const [, options] = mockFetch.mock.calls[0];
    const body = JSON.parse(options.body);

    expect(body.msg_type).toBe('post');
  });

  test('sendImage 发送图片消息', async () => {
    const robot = new LarkRobot({ webhook: 'https://example.com/hook' });
    await robot.sendImage('img_xxx');

    const [, options] = mockFetch.mock.calls[0];
    const body = JSON.parse(options.body);

    expect(body.msg_type).toBe('image');
    expect(body.content.image_key).toBe('img_xxx');
  });

  test('sendShareChat 发送群名片', async () => {
    const robot = new LarkRobot({ webhook: 'https://example.com/hook' });
    await robot.sendShareChat('oc_xxx');

    const [, options] = mockFetch.mock.calls[0];
    const body = JSON.parse(options.body);

    expect(body.msg_type).toBe('share_chat');
    expect(body.content.share_chat_id).toBe('oc_xxx');
  });

  test('sendCard 发送卡片消息', async () => {
    const robot = new LarkRobot({ webhook: 'https://example.com/hook' });
    await robot.sendCard({ header: { title: '卡片' } });

    const [, options] = mockFetch.mock.calls[0];
    const body = JSON.parse(options.body);

    expect(body.msg_type).toBe('interactive');
    expect(body.card).toEqual({ header: { title: '卡片' } });
  });
});

describe('LarkRobot 真实发送测试', () => {
  const config = {
    webhook: 'https://open.feishu.cn/open-apis/bot/v2/hook/xxxxxx-xxxxx-xxx-xxxx-xxxxxxxxx',
    secret: 'xxxxxxxxxxxx'
  };

  test('sendText 发送文本消息', async () => {
    const robot = new LarkRobot(config);
    const response = await robot.sendText('测试文本消息');
    console.log('文本消息响应:', response);
    expect(response.code).toBe(0);
  });

  test('sendPost 发送富文本消息', async () => {
    const robot = new LarkRobot(config);
    const response = await robot.sendPost({
      zh_cn: {
        title: '测试富文本',
        content: [[{ tag: 'text', text: '这是一条富文本消息' }]]
      }
    });
    console.log('富文本消息响应:', response);
    expect(response.code).toBe(0);
  });

  test('sendCard 发送服务上线通知卡片', async () => {
    const robot = new LarkRobot(config);
    const card = {
      header: {
        title: {
          tag: 'plain_text',
          content: '🚀 服务上线通知'
        },
        template: 'blue'
      },
      elements: [
        {
          tag: 'div',
          fields: [
            {
              is_short: true,
              text: {
                tag: 'lark_md',
                content: '**服务名称：** svc-notification'
              }
            },
            {
              is_short: true,
              text: {
                tag: 'lark_md',
                content: '**版本号：** v1.2.3'
              }
            }
          ]
        },
        {
          tag: 'div',
          fields: [
            {
              is_short: true,
              text: {
                tag: 'lark_md',
                content: '**上线时间：** 2025-09-03 20:00'
              }
            },
            {
              is_short: true,
              text: {
                tag: 'lark_md',
                content: '**负责人：** @hello'
              }
            }
          ]
        },
        {
          tag: 'hr'
        },
        {
          tag: 'note',
          elements: [
            {
              tag: 'plain_text',
              content: '请相关同事关注服务运行情况，如有问题及时反馈 🙏'
            }
          ]
        }
      ]
    };

    console.log('发送的卡片数据:', JSON.stringify({ msg_type: 'interactive', card }, null, 2));
    const response = await robot.sendCard(card);

    console.log('Response:', response);
    expect(response.code).toBe(0);
  });
});
