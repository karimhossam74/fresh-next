import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";

  // لو مش مسجل ومش في صفحات الدخول، ابعته للـ login فوراً
  if (!token && !isLoginPage && !isRegisterPage) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  // الـ regex ده بيحمي الـ Home (/) وأي مسار تاني، وبيستثني بس ملفات السيستم والصور
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.svg).*)'],
};