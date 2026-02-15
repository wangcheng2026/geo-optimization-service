import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">GEO优化</h3>
            <p className="text-gray-600 text-sm">
              为个人和小团队提供专业的GEO优化服务，帮助您的品牌在各大AI模型中获得更好的曝光。
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-600 hover:text-primary">首页</Link></li>
              <li><Link href="/search" className="text-gray-600 hover:text-primary">关键词查询</Link></li>
              <li><Link href="/articles" className="text-gray-600 hover:text-primary">文章</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-primary">关于我们</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">服务</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/search" className="text-gray-600 hover:text-primary">关键词分析</Link></li>
              <li><Link href="/articles" className="text-gray-600 hover:text-primary">优化建议</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-primary">API服务</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-primary">企业解决方案</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">联系我们</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-600">邮箱: contact@geo-optimization.com</li>
              <li className="text-gray-600">电话: +86 123 4567 8910</li>
              <li className="text-gray-600">地址: 北京市朝阳区</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>© 2026 GEO优化. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;