'use server'
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/auth"; // تأكد من المسار الصحيح لملف authOptions

type address = {
    city: string,
    details: string,
    phone: string
}

export async function onlinePayment(cartId: string, shippingAddress: address) {
    try {
        // 1. جلب الجلسة مباشرة من السيرفر (أضمن من authTokenFun في الـ Actions)
        const session = await getServerSession(authOptions);
        const token = session?.user?.token; // تأكد من اسم الخاصية عندك (token أو accessToken)

        if (!token) {
            throw new Error("unauthenticated");
        }

        // 2. الطلب للـ API الخارجي
        // ملحوظة: تأكد أن الرابط لا يحتوي على مسافات أو سطر جديد (Newline)
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
            {
                method: 'POST',
                body: JSON.stringify({ shippingAddress }),
                cache: 'no-store',
                headers: {
                    "token": token,
                    'Content-Type': 'application/json'
                }
            });

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.message || "Failed to create checkout session");
        }

        return payload;
    } catch (error: any) {
        console.error("ONLINE PAYMENT ERROR:", error.message);
        throw new Error(error.message);
    }
}