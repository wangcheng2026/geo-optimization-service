import React from 'react';
import { getProviders, signIn } from 'next-auth/react';
import Layout from '../../components/Layout';

export default function SignIn({ providers }) {
  return (
    <Layout>
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center">登录 / 注册</h1>
            
            <div className="card">
              <div className="space-y-6">
                {Object.values(providers).map((provider) => (
                  <div key={provider.name}>
                    <button
                      onClick={() => signIn(provider.id, { callbackUrl: '/' })}
                      className="w-full btn btn-outline flex items-center justify-center space-x-2"
                    >
                      {provider.name === 'Google' && (
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                        </svg>
                      )}
                      <span>使用 {provider.name} 登录</span>
                    </button>
                  </div>
                ))}
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">或</span>
                  </div>
                </div>
                
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const email = e.target.email.value;
                    const password = e.target.password.value;
                    signIn('credentials', { email, password, callbackUrl: '/' });
                  }}
                >
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      邮箱
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="input"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      密码
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      className="input"
                      placeholder="********"
                    />
                  </div>
                  
                  <div>
                    <button
                      type="submit"
                      className="w-full btn btn-primary"
                    >
                      登录
                    </button>
                  </div>
                </form>
                
                <p className="text-center text-sm text-gray-500">
                  测试账号: test@example.com<br />
                  密码: password123
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getServerSideProps() {
  const providers = await getProviders();
  return { props: { providers } };
}