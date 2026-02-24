'use server'
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/auth"; 

// بنمرر object فيه الـ id والـ count الجديد
export async function updateCart({ id, count }: { id: string; count: number }) {
    try {
        const session = await getServerSession(authOptions);
        const token = session?.user?.token;

        if (!token) throw new Error('Please login first');

        // الـ API الخاص بـ Route بيستخدم PUT لتحديث الكمية
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "token": token,
            },
            body: JSON.stringify({ count }), // بنبعت الـ count الجديد هنا
        });

        const payload = await res.json();
        if (!res.ok) throw new Error(payload.message || "Failed to update cart");

        return payload;
    } catch (error: any) {
        console.error("SERVER UPDATE ERROR:", error.message);
        throw new Error(error.message);
    }
}