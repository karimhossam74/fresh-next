"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getWishlist } from "@/apis/wishlist/wishlist.api";
import ProductItem from "@/components/ProductItem"; // تأكدي من المسار الصح

export default function WishlistPage() {
  // 1. جلب بيانات الـ Wishlist
  const { data, isLoading, isError } = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <i className="fa-solid fa-cart-shopping fa-bounce text-6xl text-green-500 mb-4"></i>
        <h2 className="text-2xl font-bold text-gray-700"><i className="fa-solid fa-spin fa-spinner text-4xl"></i></h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-red-500">
        <i className="fa-solid fa-circle-exclamation text-5xl mb-3"></i>
        <p>Something went wrong while fetching your wishlist.</p>
      </div>
    );
  }

  const wishlistProducts = data?.data || [];

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">
        My Wishlist <span className="text-green-600">({wishlistProducts.length})</span>
      </h1>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-20">
          <i className="fa-regular fa-heart text-8xl text-gray-200 mb-5 italic"></i>
          <p className="text-2xl text-gray-500">Your wishlist is empty!</p>
          <button className="mt-5 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all">
            Go Shopping
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap -m-3">
          {wishlistProducts.map((product: any) => (
            <ProductItem 
              key={product._id} 
              product={product} 
              isInWishlist={true} // في الصفحة دي داياً هيبقوا True
            />
          ))}
        </div>
      )}
    </div>
  );
}