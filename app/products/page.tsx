"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleProducts } from "@/apis/products.api";
import ProductItem from "@/components/ProductItem";
import { getWishlist } from "@/apis/wishlist/wishlist.api";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // 1. جلب كل المنتجات
  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: handleProducts,
  });

  // 2. جلب الـ Wishlist لضبط حالة القلوب
  const { data: wishlistData } = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
  });

  if (isLoading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <i className="fa-solid fa-cart-shopping fa-bounce text-6xl text-green-500"></i>
    </div>
  );

  // فلترة المنتجات بناءً على البحث
  const filteredProducts = products?.filter((product: any) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-10 px-6">
      {/* Search Bar - زي المرجع */}
      <div className="mb-12 max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm transition-all"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

   <div className="container mx-auto py-10 px-4">
  {/* هذا الـ div هو المسؤول عن رص المنتجات جنب بعضها */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
    {filteredProducts?.map((product: any) => {
      const isFav = wishlistData?.data?.some(
        (item: any) => item._id === product._id || item.id === product._id
      );
      
      return (
        <ProductItem 
          key={product._id} 
          product={product} 
          isInWishlist={!!isFav} 
        />
      );
    })}
  </div>
</div>
      {filteredProducts?.length === 0 && (
        <div className="text-center py-20 text-gray-500 text-xl font-bold italic">
          No products found matching "{searchTerm}"
        </div>
      )}
    </div>
  );
}