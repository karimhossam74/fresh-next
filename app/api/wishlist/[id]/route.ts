// app/api/wishlist/[id]/route.ts
import { authOptions } from "@/src/auth";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest, 
  // التعديل الجذري هنا: تعريف params كـ Promise
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const session = await getServerSession(authOptions);
    
    // 1. عمل await للـ params لاستخراج الـ id بشكل آمن
    const resolvedParams = await params;
    const id = resolvedParams.id;

    if (!id || id === "undefined") {
        return NextResponse.json({ message: "ID is missing in Route" }, { status: 400 });
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {
      method: "DELETE",
      headers: { 
        "token": (session?.user as any)?.token 
      }
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}