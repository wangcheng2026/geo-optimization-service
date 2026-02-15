import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';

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

export default NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'mock-client-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'mock-client-secret',
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: {
          label: 'Email',
          type: 'email',
          placeholder: 'your@email.com'
        },
        password: {
          label: 'Password',
          type: 'password'
        }
      },
      async authorize(credentials) {
        // 模拟用户验证
        const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
        if (user) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            firstTime: user.firstTime,
            searchCount: user.searchCount
          };
        }
        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.firstTime = user.firstTime;
        token.searchCount = user.searchCount;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.firstTime = token.firstTime;
        session.user.searchCount = token.searchCount;
      }
      return session;
    }
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error'
  }
});