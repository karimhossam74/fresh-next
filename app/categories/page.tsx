"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/apis/categories.api";
import Image from "next/image";
import Link from "next/link";

export default function CategoriesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  if (isLoading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <i className="fa-solid fa-spinner fa-spin text-6xl text-green-500"></i>
    </div>
  );

  const categories = data?.data || [];

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-10 text-green-600 uppercase tracking-widest">
        Our Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((category: any) => (
          <Link 
            href={`/categories/${category._id}`} 
            key={category._id}
            className="group cursor-pointer border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="relative h-64 w-full">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </div>
            <div className="p-4 bg-white text-center">
              <h2 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors">
                {category.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}