// app/api/wishlist/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/auth"; // تأكدي إن المسار ده صح حسب مشروعك

// تعريف الـ BASE_URL اللي كان ناقص
const BASE_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const { productId } = await req.json();

    // استخراج التوكن وضمان إنه String
    const userToken = (session?.user as any)?.token || ""; 

    if (!userToken) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { 
        "token": userToken as string, 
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
    const userToken = (session?.user as any)?.token || ""; 

    const res = await fetch(BASE_URL, {
      headers: { "token": userToken as string },
      cache: 'no-store'
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}