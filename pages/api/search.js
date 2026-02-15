// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { getSession } from 'next-auth/react';

// 模拟用户数据库
const users = [
  {
    id: 1,
    name: '测试用户',
    email: 'test@example.com',
    password: 'password123',
    firstTime: true,
    searchCount: 0
  }
];

const generateMockData = (keyword, models) => {
  return models.map(model => {
    // 生成随机但合理的数据
    const mentions = Math.floor(Math.random() * 100) + 1;
    const frequency = Math.floor(Math.random() * 100);
    const coverage = Math.floor(Math.random() * 100);
    const rank = Math.floor(Math.random() * 20) + 1;

    return {
      model,
      mentions,
      frequency,
      coverage,
      rank
    };
  });
};

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const session = await getSession({ req });
    const { keyword, models } = req.body;

    if (!keyword || !models || !Array.isArray(models)) {
      return res.status(400).json({ error: 'Invalid request data' });
    }

    // 检查用户是否登录
    if (!session || !session.user) {
      return res.status(401).json({ error: '请先登录' });
    }

    // 检查用户是否可以使用搜索功能
    const user = users.find(u => u.email === session.user.email);
    if (!user) {
      return res.status(401).json({ error: '用户不存在' });
    }

    // 检查是否是首次使用
    if (user.firstTime) {
      // 首次使用，允许免费搜索
      user.firstTime = false;
      user.searchCount = 1;
    } else {
      // 非首次使用，检查搜索次数限制
      // 这里可以根据实际需求设置限制
      user.searchCount += 1;
    }

    // 模拟API调用延迟
    setTimeout(() => {
      const results = generateMockData(keyword, models);
      res.status(200).json(results);
    }, 1500);
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}