import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt", // تأكد إنها jwt
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });

        const data = await res.json();

        if (res.ok && data.message === "success") {
          // رجع البيانات بالشكل ده، ولازم حقل اسمه id
          return {
            id: data.user.email, // NextAuth بيحتاج id ضروري
            name: data.user.name,
            email: data.user.email,
            token: data.token, // هنخزن التوكن ده
          };
        }
        return null;
      },
    }),
  ],
 // src/auth.ts

callbacks: {
  async jwt({ token, user, trigger, session }) {
    if (user) {
      token.user = user;
    }

    // التعديل هنا: استخدام (token as any) عشان TypeScript يسكت ويعدي الـ Build
    if (trigger === "update" && session?.user?.name) {
      (token as any).user.name = session.user.name; 
    }

    return token;
  },
  async session({ session, token }: any) {
    session.user = token.user;
    return session;
  },
},
}