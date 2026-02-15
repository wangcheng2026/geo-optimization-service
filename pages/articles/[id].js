import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import SEO from '../../components/SEO';

const ArticleDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      const fetchArticle = async () => {
        try {
          const response = await fetch(`/api/articles/${id}`);
          if (response.ok) {
            const data = await response.json();
            setArticle(data);
          } else {
            setError('文章不存在');
          }
        } catch (error) {
          console.error('Error fetching article:', error);
          setError('获取文章失败');
        } finally {
          setIsLoading(false);
        }
      };

      fetchArticle();
    }
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center items-center py-12">
              <div className="spinner w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (error || !article) {
    return (
      <Layout>
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card text-center py-12">
              <h2 className="text-2xl font-semibold mb-4">{error || '文章不存在'}</h2>
              <a href="/articles" className="btn btn-primary">
                返回文章列表
              </a>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={`${article.title} - GEO优化`}
        description={article.excerpt}
        keywords={`GEO优化, AI模型, 品牌曝光, ${article.title}`}
        image={article.image}
        url={`https://geo-optimization.com/articles/${article.id}`}
      />
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
              <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                <span>作者: {article.author}</span>
                <span>{formatDate(article.date)}</span>
              </div>
              {article.image && (
                <div className="mb-8 overflow-hidden rounded-lg">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
            </div>

            <div className="prose prose-lg max-w-none">
              {article.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <a href="/articles" className="btn btn-outline">
                返回文章列表
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ArticleDetail;