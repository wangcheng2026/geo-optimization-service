import React, { useState } from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-primary text-2xl font-bold">GEO优化</span>
            </Link>
          </div>

          {/* 桌面端导航 */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="nav-link active">首页</Link>
            <Link href="/search" className="nav-link">关键词查询</Link>
            <Link href="/articles" className="nav-link">文章</Link>
            <Link href="/about" className="nav-link">关于我们</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <>
                <span className="text-sm text-gray-600">欢迎, {session.user?.name || '用户'}</span>
                <button
                  onClick={() => signOut()}
                  className="btn btn-outline"
                >
                  退出登录
                </button>
              </>
            ) : (
              <button
                onClick={() => signIn()}
                className="btn btn-primary"
              >
                登录/注册
              </button>
            )}
          </div>

          {/* 移动端菜单按钮 */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 移动端导航菜单 */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/" className="block nav-link active">首页</Link>
            <Link href="/search" className="block nav-link">关键词查询</Link>
            <Link href="/articles" className="block nav-link">文章</Link>
            <Link href="/about" className="block nav-link">关于我们</Link>
            <div className="pt-2 space-y-2">
              {session ? (
                <>
                  <div className="px-3 py-2">
                    <span className="text-sm text-gray-600">欢迎, {session.user?.name || '用户'}</span>
                  </div>
                  <button
                    onClick={() => signOut()}
                    className="w-full btn btn-outline"
                  >
                    退出登录
                  </button>
                </>
              ) : (
                <button
                  onClick={() => signIn()}
                  className="w-full btn btn-primary"
                >
                  登录/注册
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;