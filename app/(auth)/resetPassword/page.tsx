"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(resetPasswordScheme),
    defaultValues: {
      email: "",
      newPassword: "",
    },
  });

  async function onSubmit(values: any) {
    setLoading(true);
    try {
      // الـ Endpoint الخاص بتغيير كلمة السر بعد التأكد من الكود
      const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        values
      );

      // الـ API بيرجع توكن جديد في حالة النجاح
      if (data.token) {
        toast.success("Password updated successfully! Please login.");
        router.push("/login");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto my-20 p-8 border rounded-2xl shadow-sm bg-white">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Setup New Password</h2>
      <p className="text-sm text-gray-500 mb-6">Enter your email and the new password you want to use.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input placeholder="name@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            disabled={loading} 
            className="w-full bg-green-500 hover:bg-green-600 text-white mt-4"
          >
            {loading ? "Updating..." : "Reset Password"}
          </Button>
        </form>
      </Form>
    </div>
  );
}



import { z } from "zod";

export const resetPasswordScheme = z.object({
  email: z.string().email("Invalid email address"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
});

export type resetPasswordType = z.infer<typeof resetPasswordScheme>;