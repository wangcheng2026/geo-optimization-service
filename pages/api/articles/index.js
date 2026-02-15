// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { getSession } from 'next-auth/react';

// 模拟文章数据库
let articles = [
  {
    id: 1,
    title: 'GEO优化入门指南',
    content: 'GEO优化是指通过优化品牌在地理位置相关搜索中的表现，提高品牌的曝光和转化率。\n\n在AI大模型时代，GEO优化变得更加重要，因为用户越来越依赖AI模型来获取信息和建议。\n\n本文将介绍GEO优化的基本概念、重要性以及如何通过我们的服务来实现有效的GEO优化。\n\n首先，我们需要了解什么是GEO优化。GEO优化是指针对特定地理位置的用户，优化品牌在搜索引擎和AI模型中的表现，使其在相关搜索中获得更高的排名和更多的曝光。\n\n其次，GEO优化的重要性体现在以下几个方面：\n1. 提高品牌在特定地区的知名度和影响力\n2. 增加目标用户的转化率\n3. 优化营销资源的分配\n4. 提高品牌在AI模型中的可信度和权威性\n\n最后，通过我们的GEO优化服务，您可以：\n1. 分析品牌关键词在各大AI模型中的表现\n2. 获取详细的数据分析报告\n3. 获得针对性的优化建议\n4. 跟踪优化效果，持续改进策略\n\n希望本文对您了解GEO优化有所帮助。如果您有任何问题或需要进一步的帮助，请随时联系我们。',
    excerpt: 'GEO优化是指通过优化品牌在地理位置相关搜索中的表现，提高品牌的曝光和转化率。在AI大模型时代，GEO优化变得更加重要，因为用户越来越依赖AI模型来获取信息和建议。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=GEO%20optimization%20guide%20with%20maps%20and%20analytics%20charts&image_size=landscape_16_9',
    author: 'GEO优化专家',
    date: '2026-02-10T00:00:00Z'
  },
  {
    id: 2,
    title: '如何提高品牌在AI模型中的曝光',
    content: '在当今数字化时代，AI模型已经成为用户获取信息的重要渠道。提高品牌在AI模型中的曝光，对于品牌的发展和推广至关重要。\n\n本文将分享一些有效的策略，帮助您提高品牌在AI模型中的曝光。\n\n首先，了解目标AI模型的工作原理。不同的AI模型有不同的训练数据和算法，了解它们的工作原理可以帮助您更好地优化品牌内容。\n\n其次，优化品牌关键词的使用。在品牌内容中合理使用关键词，提高关键词的相关性和自然度，有助于AI模型更好地理解和推荐您的品牌。\n\n第三，增加品牌在高质量内容中的提及。AI模型通常会优先推荐高质量、权威的内容，因此增加品牌在这些内容中的提及，可以提高品牌的曝光和可信度。\n\n第四，定期监测品牌在AI模型中的表现。通过我们的GEO优化服务，您可以定期监测品牌关键词在各大AI模型中的提及次数、频率、覆盖率和排名位次，及时调整优化策略。\n\n最后，持续优化品牌内容和策略。AI模型在不断进化，用户的需求也在不断变化，因此持续优化品牌内容和策略，是提高品牌在AI模型中曝光的关键。\n\n通过以上策略，您可以有效地提高品牌在AI模型中的曝光，获得更多的目标用户和商业机会。',
    excerpt: '在当今数字化时代，AI模型已经成为用户获取信息的重要渠道。提高品牌在AI模型中的曝光，对于品牌的发展和推广至关重要。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Brand%20exposure%20in%20AI%20models%20with%20digital%20marketing%20concept&image_size=landscape_16_9',
    author: '品牌营销专家',
    date: '2026-02-08T00:00:00Z'
  }
];

export default async function handler(req, res) {
  if (req.method === 'GET') {
    // 获取文章列表
    res.status(200).json(articles);
  } else if (req.method === 'POST') {
    // 发布新文章
    const session = await getSession({ req });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: '请先登录' });
    }

    const { title, content, image, author } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: '标题和内容不能为空' });
    }

    // 生成文章摘要
    const excerpt = content.substring(0, 200) + '...';

    // 创建新文章
    const newArticle = {
      id: articles.length + 1,
      title,
      content,
      excerpt,
      image,
      author: author || session.user.name || '用户',
      date: new Date().toISOString()
    };

    // 添加到文章列表
    articles.push(newArticle);

    res.status(201).json(newArticle);
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}