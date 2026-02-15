import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Layout from '../components/Layout';
import SEO from '../components/SEO';

const Search = () => {
  const { data: session } = useSession();
  const [keyword, setKeyword] = useState('');
  const [selectedModels, setSelectedModels] = useState([
    '豆包', '千问', '元宝', '文小言', 'Deepseek', 'Kimi'
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const models = [
    '豆包', '千问', '元宝', '文小言', 'Deepseek', 'Kimi'
  ];

  const handleModelToggle = (model) => {
    setSelectedModels(prev => {
      if (prev.includes(model)) {
        return prev.filter(m => m !== model);
      } else {
        return [...prev, model];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    if (selectedModels.length === 0) return;

    setIsLoading(true);
    setResults(null);
    setError(null);

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keyword, models: selectedModels }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '请求失败');
      }
      
      const data = await response.json();
      setResults(data);
    } catch (error) {
      setError(error.message);
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="关键词查询 - GEO优化"
        description="查询品牌关键词在豆包、千问、元宝、文小言、Deepseek、Kimi大模型中的提及次数、频率、覆盖率以及排名位次。"
        keywords="关键词查询, GEO优化, AI模型, 品牌曝光, 大模型分析"
      />
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">关键词查询</h1>
          
          {!session ? (
            <div className="card text-center py-12">
              <h2 className="text-2xl font-semibold mb-4">请先登录</h2>
              <p className="text-gray-600 mb-6">登录后即可使用关键词查询功能，新用户首次免费。</p>
              <Link href="/auth/signin" className="btn btn-primary">
                登录 / 注册
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-4 flex justify-between items-center">
                <div>
                  <p className="text-gray-600">
                    欢迎, {session.user.name || '用户'}
                  </p>
                  <p className="text-sm text-gray-500">
                    搜索次数: {session.user.searchCount || 0}
                  </p>
                </div>
                {session.user.firstTime && (
                  <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                    首次查询免费
                  </div>
                )}
              </div>
              
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                  <p className="text-red-700">{error}</p>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="card mb-8">
                <div className="mb-6">
                  <label htmlFor="keyword" className="block text-sm font-medium text-gray-700 mb-2">
                    品牌关键词
                  </label>
                  <input
                    type="text"
                    id="keyword"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="请输入品牌关键词"
                    className="input"
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    选择AI模型 (至少选择一个)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                    {models.map((model) => (
                      <div key={model} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`model-${model}`}
                          checked={selectedModels.includes(model)}
                          onChange={() => handleModelToggle(model)}
                          className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                        />
                        <label htmlFor={`model-${model}`} className="ml-2 block text-sm text-gray-700">
                          {model}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      分析中...
                    </div>
                  ) : (
                    '开始分析'
                  )}
                </button>
              </form>

              {results && (
                <div className="card">
                  <h2 className="text-2xl font-semibold mb-6">分析结果</h2>
                  
                  <div className="mb-8">
                    <h3 className="text-xl font-medium mb-4">关键词: {keyword}</h3>
                    <h4 className="text-lg font-medium mb-2">选择的模型: {selectedModels.join(', ')}</h4>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            模型
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            提及次数
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            频率
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            覆盖率
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            排名位次
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {results.map((result, index) => (
                          <tr key={result.model} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {result.model}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {result.mentions}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {result.frequency}%
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {result.coverage}%
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {result.rank}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-medium mb-4">优化建议</h3>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                      <p className="text-blue-700">
                        根据分析结果，建议您：
                      </p>
                      <ul className="mt-2 list-disc list-inside text-blue-700 space-y-1">
                        <li>增加在{results.filter(r => r.frequency < 30).map(r => r.model).join('、')}中的品牌提及</li>
                        <li>优化品牌关键词的使用方式，提高在各模型中的覆盖率</li>
                        <li>定期监测关键词在各模型中的表现，及时调整优化策略</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Search;