"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

export default function AddressesPage() {
  const { data: session } = useSession();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "", // مثال: Home, Work
    details: "",
    phone: "",
    city: "",
  });

  const token = (session?.user as any)?.token;

  // 1. جلب العناوين
  async function getAddresses() {
    try {
      const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/addresses", {
        headers: { token },
      });
      setAddresses(data.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (token) getAddresses();
  }, [token]);

  // 2. إضافة عنوان جديد
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/addresses",
        formData,
        { headers: { token } }
      );
      if (data.status === "success") {
        toast.success("Address added successfully!");
        getAddresses(); // تحديث القائمة
        setFormData({ name: "", details: "", phone: "", city: "" }); // تصفير الفورم
      }
    } catch (err) {
      toast.error("Failed to add address");
    } finally {
      setLoading(false);
    }
  }

  // 3. حذف عنوان
  async function deleteAddress(id: string) {
    try {
      const { data } = await axios.delete(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
        headers: { token },
      });
      if (data.status === "success") {
        toast.success("Address removed");
        getAddresses();
      }
    } catch (err) {
      toast.error("Error removing address");
    }
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">My Addresses</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* فورم الإضافة */}
        <form onSubmit={handleSubmit} className="bg-white p-6 border rounded-2xl shadow-sm h-fit">
          <h2 className="text-xl font-bold mb-4">Add New Address</h2>
          <div className="space-y-4">
            <input placeholder="Address Label (e.g. Home)" className="w-full p-2 border rounded" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} required />
            <input placeholder="City" className="w-full p-2 border rounded" value={formData.city} onChange={(e)=>setFormData({...formData, city: e.target.value})} required />
            <input placeholder="Full Details" className="w-full p-2 border rounded" value={formData.details} onChange={(e)=>setFormData({...formData, details: e.target.value})} required />
            <input placeholder="Phone" className="w-full p-2 border rounded" value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} required />
            <Button disabled={loading} className="w-full bg-green-600">{loading ? "Adding..." : "Add Address"}</Button>
          </div>
        </form>

        {/* عرض العناوين */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr: any) => (
            <div key={addr._id} className="p-5 border-2 border-gray-100 rounded-2xl relative bg-gray-50 hover:border-green-200 transition-colors">
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">{addr.name}</span>
              <p className="font-bold text-gray-800">{addr.city}</p>
              <p className="text-gray-600 text-sm mb-2">{addr.details}</p>
              <p className="text-sm">📞 {addr.phone}</p>
              <button onClick={() => deleteAddress(addr._id)} className="absolute top-4 right-4 text-red-400 hover:text-red-600">
                <i className="fa-solid fa-trash-can"></i>
              </button>
            </div>
          ))}
          {addresses.length === 0 && <p className="text-gray-400">No addresses saved yet.</p>}
        </div>
      </div>
    </div>
  );
}