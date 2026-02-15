import React from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import SEO from '../components/SEO';

const Home = () => {
  return (
    <Layout>
      <SEO
        title="GEO优化 - 提升品牌在AI模型中的曝光"
        description="专业的GEO优化服务，帮助您的品牌在豆包、千问、元宝、文小言、Deepseek、Kimi等大模型中获得更好的曝光和排名。新用户首次免费查询。"
        keywords="GEO优化, AI模型, 品牌曝光, 关键词分析, 大模型优化, 豆包, 千问, 元宝, 文小言, Deepseek, Kimi"
      />
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                GEO优化服务
                <span className="text-primary block">提升品牌在AI模型中的曝光</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                为个人和小团队提供专业的GEO优化服务，帮助您的品牌在豆包、千问、元宝、文小言、Deepseek、Kimi等大模型中获得更好的曝光和排名。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/search" className="btn btn-primary text-center">
                  开始查询
                </Link>
                <Link href="/articles" className="btn btn-outline text-center">
                  了解更多
                </Link>
              </div>
              <p className="mt-4 text-sm text-gray-500">
                新用户首次免费查询
              </p>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=GEO%20optimization%20dashboard%20with%20keyword%20analysis%20charts%20and%20AI%20model%20comparison&image_size=landscape_16_9"
                alt="GEO优化服务" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">核心功能</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card fade-in">
              <div className="text-primary text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-3">关键词分析</h3>
              <p className="text-gray-600">
                分析品牌关键词在各大AI模型中的提及次数、频率、覆盖率和排名位次，为您提供详细的数据分析报告。
              </p>
            </div>
            <div className="card fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-primary text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-3">多模型对比</h3>
              <p className="text-gray-600">
                同时查询豆包、千问、元宝、文小言、Deepseek、Kimi等大模型，提供全面的对比分析，帮助您制定更有效的优化策略。
              </p>
            </div>
            <div className="card fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-primary text-4xl mb-4">📈</div>
              <h3 className="text-xl font-semibold mb-3">优化建议</h3>
              <p className="text-gray-600">
                基于分析结果，为您提供针对性的GEO优化建议，帮助您提升品牌在AI模型中的曝光度和排名。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">支持的AI模型</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: '豆包', icon: '🧠' },
              { name: '千问', icon: '💡' },
              { name: '元宝', icon: '💰' },
              { name: '文小言', icon: '📝' },
              { name: 'Deepseek', icon: '🔍' },
              { name: 'Kimi', icon: '🤖' }
            ].map((model, index) => (
              <div key={index} className="card text-center fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-3xl mb-3">{model.icon}</div>
                <h3 className="text-lg font-semibold">{model.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">如何使用</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: '输入关键词', desc: '输入您需要查询的品牌关键词' },
              { step: 2, title: '选择模型', desc: '选择需要查询的AI模型' },
              { step: 3, title: '开始分析', desc: '点击开始按钮，系统会自动分析关键词在各模型中的表现' },
              { step: 4, title: '查看报告', desc: '查看详细的分析报告和优化建议' }
            ].map((item) => (
              <div key={item.step} className="text-center fade-in">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">准备好提升您的品牌曝光了吗？</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            立即开始使用我们的GEO优化服务，提升您的品牌在AI模型中的曝光和排名。新用户首次免费查询！
          </p>
          <Link href="/search" className="btn btn-primary">
            开始免费查询
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Home;