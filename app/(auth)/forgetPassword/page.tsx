"use client";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { forgotPasswordScheme, forgotPasswordType } from "@/src/scheme/forgetPassword.scheme"; 
import { useState } from "react"; // ضيفنا state للـ loading

export default function ForgotPassword() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<forgotPasswordType>({
    resolver: zodResolver(forgotPasswordScheme)
  });

  async function onSubmit(data: forgotPasswordType) {
    setLoading(true);
    try {
      const res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", data);
      
      // الـ API بتاع Route بيرجع success في حالة الإرسال الناجح
      if (res.data.statusMsg === "success") {
        toast.success(res.data.message || "Reset code sent to your email");
        router.push("/verifyCode"); 
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto my-20 p-8 border rounded-2xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Forgot Password?</h2>
      <p className="text-sm text-gray-500 mb-6">Enter your email to receive a verification code.</p>
      
      <div className="space-y-4">
        <div>
          <input 
            {...register("email")} 
            type="email" 
            placeholder="example@gmail.com" 
            className={`w-full p-3 border rounded-lg focus:outline-green-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`} 
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <button 
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white w-full p-3 rounded-lg font-bold transition-all disabled:bg-gray-400"
        >
          {loading ? "Sending..." : "Send Reset Code"}
        </button>
      </div>
    </form>
  );
}