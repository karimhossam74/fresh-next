"use client"; 
import React, { useState, useEffect } from 'react'
import ProductButton from './ProductButton'
import Image from 'next/image'
import { ProductInterface } from '@/src/interfaces/product.interface'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getWishlist, addToWishlist, removeFromWishlist } from '@/apis/wishlist/wishlist.api'
import toast from 'react-hot-toast'

export default function ProductDetailsCom({data}:{data:ProductInterface}) {
  const queryClient = useQueryClient();
  const [wish, setWish] = useState(false);

 
  const { data: wishlistData } = useQuery({
    queryKey: ['wishlist'],
    queryFn: getWishlist
  });

 
  useEffect(() => {
    const isFav = wishlistData?.data?.some((item: any) => item._id === data._id || item.id === data._id);
    setWish(!!isFav);
  }, [wishlistData, data._id, data.id]);

  
  const handleWish = async () => {
    const previousWish = wish;
    const productId = data._id || data.id;
    setWish(!wish);

    try {
      if (!previousWish) {
        const res = await addToWishlist(productId);
        if (res.status === "success") toast.success("Added to wishlist ");
      } else {
        const res = await removeFromWishlist(productId);
        if (res.status === "success") toast.success("Removed from wishlist ");
      }
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    } catch (error) {
      setWish(previousWish);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex flex-wrap items-center md:flex-nowrap md:gap-20 relative">
      <div className="md:w-1/3 w-full relative">
        {}
        <div 
          onClick={handleWish}
          className="absolute top-2 right-2 z-10 cursor-pointer p-3 rounded-full bg-white shadow-md hover:scale-110 transition-all"
        >
          <i className={`fa-heart text-2xl ${wish ? 'fa-solid text-red-500' : 'fa-regular text-gray-400'}`}></i>
        </div>

        <Image
          width={400} 
          height={400}
          src={data.imageCover}
          className="h-[400px] w-full object-contain" 
          alt={data.title}
        />
        <ul className="flex gap-2 justify-center my-10 overflow-x-auto">
          {data.images.map((img) => (
            <li key={img} className="border rounded p-1 hover:border-green-500 transition-all"> 
              <Image
                width={80}
                height={80}
                src={img}
                className="h-20 w-20 object-cover cursor-pointer"
                alt=""
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="md:w-2/3 w-full">
        <div className="flex justify-between items-start">
           <h1 className="my-2 font-bold text-2xl text-gray-800">{data.title}</h1>
        </div>
        
        <p className="text-gray-600 leading-relaxed my-4">{data.description}</p>
        
        <p className="text-green-600 font-semibold mb-2">{data.category?.name}</p>

        <div className="flex justify-between items-center my-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <p className={`text-xl font-bold ${data.priceAfterDiscount ? "line-through text-gray-400 text-sm" : "text-green-600"}`}>
              {data.price} EGP
            </p>
            {data.priceAfterDiscount && (
              <p className="text-2xl font-bold text-green-600">{data.priceAfterDiscount} EGP</p>
            )}
          </div>
          
          <p className="flex items-center gap-1 font-medium">
            {data.ratingsAverage}
            <i className="fa-solid fa-star text-yellow-400"></i>
          </p>
        </div>

        <div className="w-full">
           <ProductButton id={data._id || data.id}></ProductButton>
        </div>
      </div>
    </div>
  )
}