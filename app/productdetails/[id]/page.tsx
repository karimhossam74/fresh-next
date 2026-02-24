import { handleSingleProducts } from "@/apis/singlepoduct.api";
import ProductButton from "@/components/ProductButton";
import ProductDetailsCom from "@/components/ProductDetailsCom";
import { Button } from "@/components/ui/button";
import { ProductInterface } from "@/src/interfaces/product.interface";
import Loading from "@/src/Loading";
import Image from "next/image";
import React, { Suspense } from "react";

interface pageProp {
  params: { id: string };
}

export default async function page({ params }: pageProp) {
  const { id } = await params;
  const data: ProductInterface = await handleSingleProducts(id);

  return (
    <Suspense fallback={<Loading></Loading>}>
        <ProductDetailsCom data={data}/>
    </Suspense>
  );
}
