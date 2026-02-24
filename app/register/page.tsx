"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { registerSchemamValidation, registerScheme } from "@/src/scheme/register.scheme";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import axios from "axios"; // 1. استيراد axios
import toast from "react-hot-toast"; // لو بتستخدمي toaster

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // حالة التحميل

  const form = useForm<registerSchemamValidation>({
    resolver: zodResolver(registerScheme),
    defaultValues: {
      email: '',
      name: '',
      password: '',
      rePassword: '',
      phone: '',
    }
  });

  // 2. تعديل دالة الـ Submit عشان تبعت للـ API
  async function onSubmit(values: registerSchemamValidation) {
    setLoading(true);
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup", 
        values
      );

      if (data.message === "success") {
        toast.success("Account created successfully! 🎉");
        router.push("/login"); // التوجيه بعد النجاح
      }
    } catch (err: any) {
      // عرض الخطأ اللي جاي من الـ API (مثلاً Account already exists)
      console.error(err.response?.data?.message);
      toast.error(err.response?.data?.message || "Registration failed!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Form {...form}>
        <form className="my-5 w-1/2 mx-auto border p-8 rounded-xl shadow-sm" onSubmit={form.handleSubmit(onSubmit)}>
          <h2 className="text-2xl font-bold text-green-600 mb-6">Create New Account</h2>
          
          {/* حقول الإدخال كما هي عندك */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Name:</FormLabel>
                <FormControl><Input type="text" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Email:</FormLabel>
                <FormControl><Input type="email" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Password:</FormLabel>
                <FormControl><Input type="password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Confirm Password:</FormLabel>
                <FormControl><Input type="password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Phone:</FormLabel>
                <FormControl><Input type="tel" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* زرار مع حالة Loading */}
          <Button 
            disabled={loading} 
            className="bg-green-500 hover:bg-green-600 w-full text-white font-bold"
          >
            {loading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : "Register Now"}
          </Button>
        </form>
      </Form>
    </>
  );
}