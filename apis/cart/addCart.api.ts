'use server'
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/auth"; 

export async function addToCart(productId: string) {
    try {
        const session = await getServerSession(authOptions);
        const token = session?.user?.token;

        if (!token) {
            throw new Error('Please login first');
        }

        // جرب تحط اللينك ده مباشر بدل الـ variable
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "token": token,
            },
            body: JSON.stringify({ productId }),
        });

        const payload = await res.json();
        
        if (!res.ok) throw new Error(payload.message || "Failed");

        return payload;
    } catch (error: any) {
        // ده اللي هيخليك تشوف الغلط فين بالظبط في الـ Terminal
        console.error("SERVER ACTION ERROR:", error.message);
        throw new Error(error.message);
    }
}