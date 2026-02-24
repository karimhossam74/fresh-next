"use client"; // لازم تكون موجودة فوق خالص
import axios from "axios";
import { useRouter } from "next/navigation"; // التعديل هنا
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";

export default function VerifyCode() {
  const router = useRouter(); // تعريف الـ router هنا
  const { register, handleSubmit } = useForm();

  async function onSubmit(values: any) {
    try {
      const res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", values);
      
      if (res.data.status === "Success") {
        toast.success("Code verified! ");
        router.push("/resetPassword"); // التحويل للخطوة الأخيرة
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Invalid or expired code");
    }
  }

  return (
    <div className="max-w-md mx-auto my-20 p-8 border rounded-2xl shadow-sm bg-white">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Verify Code</h2>
      <p className="text-sm text-gray-500 mb-6">Enter the 6-digit code sent to your email.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input 
          {...register("resetCode")} 
          type="text" 
          placeholder="Enter Reset Code" 
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-green-500"
        />
        <button className="bg-green-500 hover:bg-green-600 text-white w-full p-3 rounded-lg font-bold">
          Verify Code
        </button>
      </form>
    </div>
  );
}