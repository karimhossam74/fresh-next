"use client";
import { getWishlist } from "@/apis/wishlist/wishlist.api";
import { cartRes } from "@/src/interfaces/cart.interface";
import { useQuery } from "@tanstack/react-query";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { usePathname } from "next/navigation";

// تعريف واجهة مستخدم مخصصة لتشمل التوكن
interface CustomUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  token?: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [toggle, setToggle] = useState<boolean>(false);

  const isAuthenticated = status === "authenticated";
  const user = session?.user as CustomUser;

  // جلب بيانات الـ Wishlist
  const { data: wishlistData } = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
    enabled: isAuthenticated,
  });
  const wishlistCount = wishlistData?.count || wishlistData?.data?.length || 0;

  // جلب بيانات الـ Cart
  const { data: cartData } = useQuery<cartRes>({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token: user?.token || "" },
      });
      if (!res.ok) throw new Error("Failed to fetch cart");
      return res.json();
    },
    enabled: isAuthenticated,
  });
  const cartCount = cartData?.numOfCartItems || 0;

  const links = [
    { path: "/products", content: "products" },
    { path: "/brands", content: "brands" },
    { path: "/categories", content: "categories" },
    { path: "/allorders", content: "Orders" },
    { path: "/addresses", content: "addresses" },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-[9999] shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between h-auto md:h-20 py-3 md:py-0">
        
        {/* 1. Logo */}
        <Link href="/" className="flex items-center z-20">
          <Image
            width={140}
            height={50}
            src="/freshcart-logo.svg"
            className="h-9 w-auto object-contain"
            alt="FreshCart Logo"
            priority
          />
        </Link>

        {/* 2. Mobile Toggle Button */}
        <button
          onClick={() => setToggle(!toggle)}
          type="button"
          className="inline-flex items-center p-2 text-gray-500 rounded-lg md:hidden hover:bg-gray-50 focus:outline-none z-20"
        >
          <i className={`fa-solid ${toggle ? "fa-xmark" : "fa-bars-staggered"} text-2xl text-green-600`}></i>
        </button>

        {/* 3. Navigation Menu */}
        <div className={`${toggle ? "flex animate-in slide-in-from-top-2 duration-300" : "hidden"} md:flex flex-col md:flex-row w-full md:w-auto md:flex-grow items-center bg-white md:bg-transparent pb-4 md:pb-0`}>
          
          <ul className="flex flex-col md:flex-row items-center md:mx-auto gap-2 md:gap-6 lg:gap-8 w-full md:w-auto mt-4 md:mt-0">
            {isAuthenticated && links.map((ele) => (
              <li key={ele.content} className="w-full md:w-auto text-center">
                <Link 
                  href={ele.path} 
                  onClick={() => setToggle(false)}
                  className={`block py-2 px-4 text-sm uppercase font-black tracking-wide transition-colors ${
                    pathname === ele.path ? "text-green-600 bg-green-50 md:bg-transparent rounded-lg" : "text-gray-600 hover:text-green-600"
                  }`}
                >
                  {ele.content}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col md:flex-row items-center gap-6 mt-6 md:mt-0 pt-6 md:pt-0 border-t md:border-0 border-gray-100 w-full md:w-auto">
            {isAuthenticated ? (
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-5">
                  <Link href="/wishlist" onClick={() => setToggle(false)} className="relative group text-gray-700 hover:text-red-500 transition-all">
                    <i className="fa-solid fa-heart text-xl"></i>
                    {wishlistCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>

                  <Link href="/cart" onClick={() => setToggle(false)} className="relative group text-gray-700 hover:text-green-600 transition-all">
                    <i className="fa-solid fa-cart-shopping text-xl"></i>
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </div>

                <Link href="/profile" onClick={() => setToggle(false)} className="flex items-center gap-2 group border-l pl-6 border-gray-200">
                  <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-black shadow-sm group-hover:scale-110 transition-transform">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="hidden lg:inline text-xs font-black text-green-600 uppercase tracking-wide">
                    {user?.name?.split(" ")[0] || "User"}
                  </span>
                </Link>

                <button 
                  onClick={() => signOut({ callbackUrl: "/login" })} 
                  className="text-gray-400 hover:text-red-600 transition-colors p-1"
                >
                  <i className="fa-solid fa-right-from-bracket text-xl"></i>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" onClick={() => setToggle(false)} className="text-xs font-black uppercase text-gray-700 hover:text-green-600 px-4 py-2">login</Link>
                <Link href="/register" onClick={() => setToggle(false)} className="text-xs font-black uppercase bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 shadow-md transition-all">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
  
}