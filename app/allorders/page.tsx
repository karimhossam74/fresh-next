"use client";
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";

export default function AllOrders() {
  const { data: session } = useSession();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // 1. هنجيب التوكن من جوه الـ session اللي ظهر في الـ Console عندك
    const token = (session?.user as any)?.token;

    if (token) {
      try {
        // 2. هنفك التوكن ده عشان نطلع الـ id الحقيقي للمستخدم
        const decoded: any = jwtDecode(token);
        console.log("✅ Decoded ID from Session Token:", decoded.id);
        setUserId(decoded.id);
      } catch (error) {
        console.error("❌ Error decoding session token:", error);
      }
    }
  }, [session]); // هيشتغل أول ما الـ session يجهز

  const { data, isLoading } = useQuery({
    queryKey: ["userOrders", userId],
    queryFn: async () => {
      const res = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);
      return res.data;
    },
    enabled: !!userId, // مش هيبعت الطلب غير لما يفك التوكن ويجيب الـ ID
  });

  if (isLoading) return <div className="text-center py-20 text-green-600 font-bold animate-pulse text-2xl">Loading Your Orders...</div>;

  return (
    <div className="container mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold mb-8 border-b-4 border-green-500 w-fit pb-2">My Orders History</h2>
      
      <div className="grid gap-6">
        {data && data.length > 0 ? (
          data.map((order: any) => (
            <div key={order._id} className="border-2 border-gray-100 rounded-2xl p-6 shadow-sm bg-white hover:border-green-200 transition-all">
              <div className="flex justify-between items-center mb-6 bg-slate-50 p-4 rounded-xl">
                <div>
                  <span className="font-bold text-green-700 block text-sm font-mono">Order: #{order.id}</span>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold">{order.paymentMethodType} Payment</p>
                </div>
                <span className="font-black text-2xl text-gray-900">{order.totalOrderPrice} EGP</span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {order.cartItems?.map((item: any) => (
                  <div key={item._id} className="text-center group border p-2 rounded-xl">
                    <img src={item.product.imageCover} className="w-full h-20 object-contain group-hover:scale-110 transition-transform" alt="" />
                    <p className="text-[10px] font-bold mt-2 line-clamp-1 text-gray-600">{item.product.title}</p>
                    <p className="text-[10px] text-green-600 font-bold">Qty: {item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-3xl bg-gray-50">
             <i className="fa-solid fa-box-open text-5xl text-gray-300 mb-4"></i>
            <h2 className="text-2xl font-bold text-gray-400">No orders found for this account.</h2>
            <p className="text-sm text-gray-400 mt-2 italic">Try to complete a purchase from your cart first!</p>
          </div>
        )}
      </div>
    </div>
  );
}