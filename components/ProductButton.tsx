'use client'

import React from 'react'
import { Button } from './ui/button'
import { addToCart } from '@/apis/cart/addCart.api'
import toast from 'react-hot-toast'
import { useMutation,useQueryClient } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'

export default function ProductButton({id}:{id:string}) {

//access the client
const queryClient =useQueryClient()

  // جلب حالة السيشن الحالية
  const { data: session, status } = useSession();
  
  const { mutate, isPending } = useMutation({
    mutationFn: addToCart,
    onSuccess: (data) => {
      toast.success(data.message || "Added to cart");
      queryClient.invalidateQueries({queryKey:['cart']})
    },
    onError: (error: any) => {
      // إظهار الرسالة الحقيقية القادمة من السيرفر
      toast.error(error.message || "Failed to add to cart");
    }
  })

  const handleAddToCart = () => {
    // التأكد إن المستخدم مسجل دخول قبل ما يبعت للمطفر (Mutation)
    if (status === "unauthenticated") {
      toast.error("Please login first");
      return;
    }
    
    if (id) {
      mutate(id);
    } else {
      toast.error("Invalid product ID");
    }
  }

  return (
    <Button 
      onClick={handleAddToCart}
      disabled={isPending || status === "loading"} // قفل الزرار وقت التحميل أو التأكد من السيشن
      variant={'default'} 
      className='cursor-pointer my-4 w-full'
    > 
      {isPending ? <i className='fa-solid fa-spinner fa-spin'></i> : "Add to Cart"}
    </Button>
  )
}