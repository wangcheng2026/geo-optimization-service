import React from 'react';
import Head from 'next/head';

const SEO = ({ title, description, keywords, image, url }) => {
  const defaultTitle = 'GEO优化 - 提升品牌在AI模型中的曝光';
  const defaultDescription = '专业的GEO优化服务，帮助您的品牌在豆包、千问、元宝、文小言、Deepseek、Kimi等大模型中获得更好的曝光和排名。';
  const defaultKeywords = 'GEO优化, AI模型, 品牌曝光, 关键词分析, 大模型优化';
  const defaultUrl = 'https://geo-optimization.com';
  const defaultImage = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=GEO%20optimization%20service%20logo&image_size=square';

  return (
    <Head>
      {/* 标题和描述 */}
      <title>{title || defaultTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      
      {/*  canonical URL */}
      <link rel="canonical" href={url || defaultUrl} />
      
      {/* Open Graph 标签 */}
      <meta property="og:title" content={title || defaultTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:url" content={url || defaultUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      
      {/* Twitter 标签 */}
      <meta name="twitter:title" content={title || defaultTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:image" content={image || defaultImage} />
      <meta name="twitter:card" content="summary_large_image" />
      
      {/* 其他SEO标签 */}
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#3B82F6" />
      
      {/* 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: title || defaultTitle,
            description: description || defaultDescription,
            url: url || defaultUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${url || defaultUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string'
            }
          })
        }}
      />
    </Head>
  );
};

export default SEO;