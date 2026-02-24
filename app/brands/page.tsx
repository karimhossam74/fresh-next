"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBrands } from "@/apis/brands.api";
import Image from "next/image";

export default function BrandsPage() {
  const [selectedBrand, setSelectedBrand] = useState<any>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["brands"],
    queryFn: getBrands,
  });

  if (isLoading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <i className="fa-solid fa-spinner fa-spin text-6xl text-green-500"></i>
    </div>
  );

  return (
    <div className="container mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold text-center mb-10 text-green-600 uppercase tracking-widest">
        All Brands
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.data.map((brand: any) => (
          <div 
            key={brand._id}
            onClick={() => setSelectedBrand(brand)}
            className="cursor-pointer border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all transform hover:scale-[1.02] bg-white"
          >
            <div className="p-4 flex flex-col items-center">
              <Image
                src={brand.image}
                alt={brand.name}
                width={200}
                height={200}
                className="w-full h-40 object-contain"
              />
              <p className="mt-4 text-xl font-medium text-gray-800 text-center">{brand.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* الـ Modal - تم تصحيح الأقواس هنا */}
      {selectedBrand && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setSelectedBrand(null)}
        >
          <div 
            className="bg-white rounded-lg shadow-xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()} 
          >
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-2xl font-bold text-green-600">{selectedBrand.name}</h3>
              <button 
                onClick={() => setSelectedBrand(null)} 
                className="text-gray-500 hover:text-red-500 text-3xl leading-none"
              >
                &times;
              </button>
            </div>
            
            <div className="p-6 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-4xl font-extrabold text-green-600 mb-2">{selectedBrand.name}</h4>
                <p className="text-gray-600 lowercase">{selectedBrand.slug}</p>
              </div>
              <Image 
                src={selectedBrand.image} 
                alt={selectedBrand.name} 
                width={150} 
                height={150} 
                className="w-32 object-contain"
              />
            </div>

            <div className="p-4 border-t flex justify-end">
              <button 
                onClick={() => setSelectedBrand(null)}
                className="bg-gray-600 text-white px-5 py-2 rounded hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}