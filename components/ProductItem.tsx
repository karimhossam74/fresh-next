"use client";
import { ProductInterface } from "@/src/interfaces/product.interface";
import React, { useState, useEffect } from "react"; 
import Link from "next/link";
import ProductButton from "./ProductButton";
import Image from "next/image";
import toast from "react-hot-toast";
import { addToWishlist, removeFromWishlist } from "@/apis/wishlist/wishlist.api";
import { QueryClient, useQueryClient } from "@tanstack/react-query";

// أضفنا isInWishlist كـ prop
export default function ProductItem({
  product,
  isInWishlist, 
}: {
  product: ProductInterface;
  isInWishlist: boolean;
}) {
  // داخل المكون ProductItem
const [wish, setWish] = useState(isInWishlist);
const queryClient = useQueryClient(); // لازم تعملي import لـ useQueryClient
useEffect(() => {
    setWish(isInWishlist);
  }, [isInWishlist]);

const handleWish = async () => {
  const previousWish = wish;
  setWish(!wish);
  
  // فحص أي ID هو الموجود فعلياً
  const productId = product._id || (product as any).id; 
  console.log("Target Product ID:", productId);

  if (!productId) {
    toast.error("Product ID is missing!");
    return;
  }

  setWish(!wish); 

  try {
    if (!previousWish) {
      const res = await addToWishlist(productId);
      console.log("✅ Add Response:", res);
      if (res.status === "success")
        // 2. تحديث البيانات فوراً بدون ريفريش
          queryClient.invalidateQueries({ queryKey: ["wishlist"] });
        toast.success("Added to wishlist! ");
    } else {
      console.log("--- Attempting to Remove ---");
      // نرسل الـ productId المتأكدين من وجوده
      const res = await removeFromWishlist(productId);
      // 2. تحديث البيانات فوراً بدون ريفريش
          queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      console.log("❌ Remove Response Content:", res);
      console.log("Fetching URL:", `/api/wishlist/${productId}`);

      if (res.status === "success") {
        toast.success("Removed from wishlist!");
        queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      } else {
        setWish(true);
        toast.error(res.message || "Failed to remove");
      }
    }
  } catch (error) {
    setWish(previousWish);
    toast.error("Something went wrong");
  }
};
 

  return (
  /* شيلنا الـ w-1/6 تماماً لترك الـ Grid يتحكم في العرض */
  <div className="product h-full flex flex-col justify-between group border border-transparent hover:border-green-500 rounded-lg transition-all relative p-3 shadow-sm hover:shadow-md bg-white">
    
    {/* أيقونة القلب - حافظنا على تصميمك */}
    <div
      onClick={handleWish}
      className="absolute top-2 right-2 z-20 cursor-pointer p-2 rounded-full bg-white/70 hover:bg-white shadow-sm transition-all"
    >
      <i className={`fa-heart text-xl ${wish ? 'fa-solid text-red-500' : 'fa-regular text-gray-400'}`}></i>
    </div>

    <Link href={`/productdetails/${product._id}`} className="flex-grow">
      {/* 1. تثبيت ارتفاع الصورة يمنع مط الكارت */}
      <div className="relative w-full h-52 mb-3">
        <Image
          fill
          src={product.imageCover}
          className="object-contain p-2" 
          alt={product.title}
        />
      </div>

      <div className="px-2">
        <p className="text-green-600 text-xs font-bold uppercase mb-1">
          {product.category?.name}
        </p>
        {/* 2. العنوان مع Trim لضمان تساوي الكروت */}
        <h3 className="font-bold text-gray-800 line-clamp-1 text-sm mb-2">
          {product.title}
        </h3>

        <div className="flex justify-between items-center mt-3">
          <div className="flex flex-col">
            {product.priceAfterDiscount ? (
              <>
                <span className="text-xs text-gray-400 line-through">{product.price} EGP</span>
                <span className="text-sm font-bold text-gray-900">{product.priceAfterDiscount} EGP</span>
              </>
            ) : (
              <span className="text-sm font-bold text-gray-900">{product.price} EGP</span>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold">{product.ratingsAverage}</span>
            <i className="fa-solid fa-star text-yellow-400 text-[10px]"></i>
          </div>
        </div>
      </div>
    </Link>

    <div className="mt-4 px-2 pb-2">
      <ProductButton id={product._id} />
    </div>
  </div>
);
}