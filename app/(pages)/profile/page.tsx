"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (session?.user) {
      setFormData({
        name: session.user.name || "",
        email: session.user.email || "",
        phone: (session.user as any).phone || "",
      });
    }
  }, [session]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // تأكدي إن التوكن موجود قبل الطلب
    const userToken = (session?.user as any)?.token;
    
    if (!userToken) {
      toast.error("Session expired, please login again");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/updateMe",
        {
          name: formData.name,
          phone: formData.phone,
        },
        {
          headers: { 
            token: userToken // إرسال التوكن الصريح
          },
        }
      );

      if (res.data.message === "success") {
        toast.success("Profile updated in database! ");
        
        // السطر ده هو اللي هيغير الاسم في الـ Navbar
        await update({
          ...session,
          user: { 
            ...session?.user, 
            name: formData.name 
          },
        });
      }
    } catch (err: any) {
      console.log("Error Response:", err.response?.data); // ده هيعرفك السيرفر رفض ليه
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white border rounded-3xl p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-8 border-b pb-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-bold uppercase">
            {session?.user?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{session?.user?.name}</h2>
            <p className="text-gray-500 text-sm">Manage your personal information</p>
          </div>
        </div>

        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 required">Phone Number</label>
              <input
              required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              value={formData.email}
              disabled
              className="w-full p-3 border rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed"
            />
          </div>

          <button
            disabled={loading}
            className="w-full md:w-fit px-10 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-all disabled:bg-gray-300"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}