"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { deleteItem } from "@/apis/cart/deleteItem.api";
import { Loading } from "@/components/Loading";
import { updateCart } from "@/apis/cart/updateCart.api";
import { clearCart } from "@/apis/cart/clearCart.api";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const queryClient = useQueryClient();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // 1. جلب بيانات العربة مع الحفاظ على البيانات القديمة وقت الـ Refresh
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await fetch("/api/cart");
      if (!res.ok) throw new Error("Failed to fetch cart");
      return res.json();
    },
    placeholderData: (previousData) => previousData, 
  });

  // 2. دالة تحديث الكمية (Optimistic) عشان الصفحة متفضي
  const { mutate: updateMutate, isPending: updatePending } = useMutation({
    mutationFn: updateCart,
    onMutate: async ({ id, count }) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });
      const previousCart = queryClient.getQueryData(["cart"]);
      queryClient.setQueryData(["cart"], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            products: old.data.products.map((p: any) =>
              p.product._id === id ? { ...p, count } : p
            ),
          },
        };
      });
      return { previousCart };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(["cart"], context?.previousCart);
      toast.error("Failed to update quantity");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setLoadingId(null);
    },
  });

  // 3. دالة الحذف (Optimistic) عشان الجدول يفضل ظاهر والمنتج بس يختفي
  const { mutate: delMutate, isPending: delPending } = useMutation({
    mutationFn: deleteItem,
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });
      const previousCart = queryClient.getQueryData(["cart"]);
      queryClient.setQueryData(["cart"], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            products: old.data.products.filter((p: any) => p.product._id !== productId),
          },
        };
      });
      return { previousCart };
    },
    onError: (err, productId, context) => {
      queryClient.setQueryData(["cart"], context?.previousCart);
      toast.error("Failed to remove item");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setLoadingId(null);
    },
  });

  // 4. مسح العربة بالكامل
  const { mutate: clearMutate, isPending: clearPending } = useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Cart cleared");
    },
  });

  if (isLoading && !data) return <Loading />;
  if (isError) return <div className="p-10 text-center text-red-500 font-bold">{error.message}</div>;

  return (
    <div className="container mx-auto p-5 max-w-6xl">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">Shopping Cart</h1>

      {data?.numOfCartItems ? (
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* جدول المنتجات */}
          <div className="w-full lg:w-2/3">
            <div className="border rounded-2xl overflow-hidden bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b text-gray-600 uppercase text-xs">
                  <tr>
                    <th className="p-5">Product</th>
                    <th className="p-5 text-center">Qty</th>
                    <th className="p-5 text-center">Price</th>
                    <th className="p-5 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data?.data?.products?.map((prod: any) => (
                    <tr key={prod.product._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-5 flex items-center gap-4">
                        <Image src={prod.product.imageCover} alt={prod.product.title} width={70} height={70} className="rounded-xl border object-cover" />
                        <span className="font-bold text-gray-800 line-clamp-1">{prod.product.title}</span>
                      </td>
                      <td className="p-5">
                        <div className="flex items-center justify-center gap-3">
                          <button 
                            disabled={updatePending && loadingId === prod.product._id}
                            onClick={() => { setLoadingId(prod.product._id); updateMutate({ id: prod.product._id, count: prod.count - 1 }); }}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30"
                          >
                            <i className="fa-solid fa-minus text-[10px]"></i>
                          </button>
                          <span className="w-6 text-center font-bold text-gray-700 text-sm">
                            {updatePending && loadingId === prod.product._id ? <i className="fa-solid fa-spinner fa-spin text-green-500"></i> : prod.count}
                          </span>
                          <button 
                            disabled={updatePending && loadingId === prod.product._id}
                            onClick={() => { setLoadingId(prod.product._id); updateMutate({ id: prod.product._id, count: prod.count + 1 }); }}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30"
                          >
                            <i className="fa-solid fa-plus text-[10px]"></i>
                          </button>
                        </div>
                      </td>
                      <td className="p-5 text-center font-bold text-gray-900">{prod.price} EGP</td>
                      <td className="p-5 text-center">
                        <button 
                          disabled={delPending && loadingId === prod.product._id}
                          onClick={() => { setLoadingId(prod.product._id); delMutate(prod.product._id); }} 
                          className="text-red-500 hover:scale-110 transition-transform disabled:opacity-30"
                        >
                          {delPending && loadingId === prod.product._id ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-trash-can"></i>}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button onClick={() => clearMutate()} disabled={clearPending} variant="ghost" className="mt-5 text-red-500 hover:bg-red-50 hover:text-red-600 font-bold">
              {clearPending ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : "Clear Entire Cart"}
            </Button>
          </div>

          {/* ملخص السعر */}
          <div className="w-full lg:w-1/3 p-8 border rounded-[2rem] bg-gray-50/50 sticky top-24">
            <h3 className="text-xl font-bold mb-6 text-gray-800">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between font-medium text-gray-500">
                <span>Total Items</span>
                <span>{data?.numOfCartItems}</span>
              </div>
              <div className="flex justify-between border-t border-dashed pt-4 text-xl font-black text-green-600">
                <span>Grand Total</span>
                <span>{data?.data.totalCartPrice} EGP</span>
              </div>
            </div>
            <Link href={`/checkout/${data?.cartId}`}>
              <Button className="w-full bg-green-600 hover:bg-green-700 mt-8 py-7 rounded-2xl text-lg font-bold shadow-lg shadow-green-100 transition-all active:scale-95">
                Checkout Now <i className="fa-solid fa-arrow-right ml-2"></i>
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-white border-2 border-dashed rounded-[3rem]">
          <Image src="/loading-3-shopping-cart.png" alt="Empty Cart" width={200} height={200} className="mx-auto mb-6 opacity-40 grayscale" />
          <h2 className="text-2xl font-bold text-gray-700">Your Cart is Empty!</h2>
          <p className="text-gray-400 mb-8 mt-2">Looks like you haven't made your choice yet.</p>
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 px-12 py-6 rounded-xl font-bold transition-all">
              Go Shopping
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}