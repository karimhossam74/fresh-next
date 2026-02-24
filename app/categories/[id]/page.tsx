"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getSubCategories } from "@/apis/categories.api";
import { useParams } from "next/navigation";

export default function SubCategoriesPage() {
  const { id } = useParams(); // بناخد الـ ID من الـ URL

  const { data, isLoading } = useQuery({
    queryKey: ["subcategories", id],
    queryFn: () => getSubCategories(id as string),
  });

  if (isLoading) return (
    <div className="flex justify-center items-center h-[40vh]">
      <i className="fa-solid fa-spinner fa-spin text-5xl text-green-500"></i>
    </div>
  );

  const subs = data?.data || [];

  return (
    <div className="container mx-auto py-10 px-6">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-green-600">
        Related Subcategories
      </h2>

      {subs.length === 0 ? (
        <p className="text-center text-gray-500 text-xl">No subcategories found for this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {subs.map((sub: any) => (
            <div 
              key={sub._id}
              className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-green-500 transition-all text-center cursor-default"
            >
              <h3 className="text-xl font-bold text-gray-800 italic">
                {sub.name}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}