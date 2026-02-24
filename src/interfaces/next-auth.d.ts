// import NextAuth, { User } from "next-auth";
// import { JWT } from "next-auth/jwt";
// declare module "next-auth" {
//   /** * Returned by useSession, getSession and received as a prop on the SessionProvider React Context */
//   interface User {
//     user: { name: string; role: string; email: string };
//     token: string;
//   }
//   interface Session {
//     user: User["user" ];
//   }
// }
// declare module "next-auth/jwt" {
//   /** Returned by the jwt callback and getToken, when using JWT sessions */
//   interface JWT extends User {
//     /** OpenID ID Token */
//   }
// }
import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      token?: string; // ضيفي التوكن هنا
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    token?: string; // ضيفي التوكن هنا كمان
  }
}
