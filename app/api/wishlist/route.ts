import { authOptions } from "@/src/auth";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const { productId } = await req.json();

    // الحل الجذري: تحويل التوكن لنص وضمان عدم وجود undefined
    const token = (session?.user as any)?.token || "";

    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { 
        // استخدام Cast لإخبار TypeScript أن هذا نص حتماً
        "token": token as string, 
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ productId })
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const token = (session?.user as any)?.token || "";

    const res = await fetch(BASE_URL, {
      headers: { 
        "token": token as string // نفس التعديل هنا لضمان نجاح الـ Build
      },
      cache: 'no-store'
    });
    
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}