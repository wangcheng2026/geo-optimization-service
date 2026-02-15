import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import Layout from '../components/Layout';
import SEO from '../components/SEO';

const Articles = () => {
  const { data: session } = useSession();
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch('/api/articles');
        if (response.ok) {
          const data = await response.json();
          setArticles(data);
        }
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Layout>
      <SEO
        title="文章 - GEO优化"
        description="查看关于GEO优化、AI模型、品牌曝光等相关的专业文章和指南。"
        keywords="GEO优化, AI模型, 品牌曝光, 文章, 指南, 教程"
      />
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">文章</h1>
            {session && (
              <Link href="/articles/new" className="btn btn-primary">
                发布文章
              </Link>
            )}
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="spinner w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
          ) : articles.length === 0 ? (
            <div className="card text-center py-12">
              <h2 className="text-2xl font-semibold mb-4">暂无文章</h2>
              <p className="text-gray-600 mb-6">
                {session ? '点击上方按钮发布第一篇文章' : '登录后即可发布文章'}
              </p>
              {!session && (
                <Link href="/auth/signin" className="btn btn-primary">
                  登录 / 注册
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <div key={article.id} className="card hover:shadow-md transition-shadow duration-200">
                  {article.image && (
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                  <h2 className="text-xl font-semibold mb-2">
                    <Link href={`/articles/${article.id}`} className="hover:text-primary transition-colors duration-200">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{formatDate(article.date)}</span>
                    <span>作者: {article.author}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Articles;