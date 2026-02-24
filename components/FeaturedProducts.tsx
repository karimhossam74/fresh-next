"use client"; // لازم يكون Client Component عشان نستخدم useQuery

import { handleProducts } from '@/apis/products.api';
import { ProductInterface } from '@/src/interfaces/product.interface';
import React from 'react';
import ProductItem from './ProductItem';
import { useQuery } from '@tanstack/react-query';
import { getWishlist } from '@/apis/wishlist/wishlist.api'; // تأكدي من وجود الفانكشن دي

export default function FeaturedProducts() {
  // 1. جلب قائمة المنتجات
  const { data: products, isLoading: isLoadingProducts } = useQuery({
    queryKey: ['products'],
    queryFn: handleProducts,
  });

  // 2. جلب قائمة الـ Wishlist عشان نعرف مين واخد "قلب"
  const { data: wishlistData } = useQuery({
    queryKey: ['wishlist'],
    queryFn: getWishlist,
  });

  if (isLoadingProducts) return <p className="text-center p-10"><i className='fa-solid fa-spin fa-spinner text-4xl'></i></p>;

  return (
    <div className="container mx-auto py-10">
      
      {/* السطر اللي جاي ده هو اللي هيخلي الصور متبقاش عملاقة ويقسمهم أعمدة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 px-4">
        {products?.map((product: any) => {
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
  );
}