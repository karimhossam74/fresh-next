"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginSchemamValidation, loginScheme } from "@/src/scheme/login.shceme";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Link from "next/link"; // 1. استيراد Link
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export default function Page() {
  const [loading, setLoading] = useState(false);
  const form = useForm<loginSchemamValidation>({
    resolver: zodResolver(loginScheme),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: loginSchemamValidation) {
    try {
      setLoading(true);
      const response = await signIn("credentials", {
        email: data.email,
        password: data.password,
        callbackUrl: "/",
        redirect: false,
      });

      if (response?.ok) {
        toast.success("Login successful");
        window.location.href = response.url || "/";
      } else {
        toast.error("Incorrect email or password");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Form {...form}>
        <form
          className="my-5 w-1/2 mx-auto"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Email:</FormLabel>
                <FormControl>
                  <Input type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="my-2"> {/* قللنا المارجن هنا شوية */}
                <FormLabel>Password:</FormLabel>
                <FormControl>
                  <Input type="password" {...field} autoComplete="off" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 2. إضافة لينك Forgot Password هنا */}
          <div className="text-right mb-4">
            <Link 
              href="/forgetPassword" 
              className="text-sm font-medium text-green-600 hover:text-green-500 transition-colors"
            >
              Forget password?
            </Link>
          </div>

          <Button
            type="submit"
            className="bg-green-500 hover:bg-green-400 ms-auto block text-white w-full md:w-fit px-10"
          >
            {loading ? (
              <i className="fa-solid fa-spin fa-spinner text-white"></i>
            ) : (
              "Login"
            )}
          </Button>

          {/* اختيار إضافي: لو حابة تضيفي لينك للـ Register برضه */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-green-600 font-bold hover:underline">
              Register now
            </Link>
          </p>
        </form>
      </Form>
    </>
  );
}