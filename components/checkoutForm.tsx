"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

// التعديل هنا: إضافة { cartId } في الـ props
export default function CheckoutForm({ cartId }: { cartId: string }) {
  const { data: session } = useSession();
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ details: "", phone: "", city: "" });
  const [loadingType, setLoadingType] = useState<"cash" | "online" | null>(null);

  const token = (session?.user as any)?.token;

  useEffect(() => {
    if (token) {
      axios.get("https://ecommerce.routemisr.com/api/v1/addresses", { headers: { token } })
        .then(res => setAddresses(res.data.data))
        .catch(err => console.log(err));
    }
  }, [token]);

  async function handlePayment(type: "cash" | "online") {
    // 1. اطبعي الـ Cart ID أول ما تدوسي على الزرار
    console.log("--- Payment Debug Start ---");
    console.log("Current Cart ID in Props:", cartId);
    console.log("Payment Type:", type);

    if (!cartId || cartId === "undefined" || cartId === "null") {
      console.error("CRITICAL ERROR: cartId is empty at the moment of payment!");
      return toast.error("Error: Cart ID is missing!");
    }

    if (!selectedAddress && !showNewAddressForm) {
      return toast.error("Please select or add a shipping address");
    }

    const shippingAddress = showNewAddressForm ? newAddress : addresses.find((a: any) => a._id === selectedAddress);
    console.log("Target Shipping Address:", shippingAddress);

    setLoadingType(type);
    try {
      const url = type === "online" 
        ? `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`
        : `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`;

      console.log("Requesting URL:", url);

      const { data } = await axios.post(url, { shippingAddress }, { headers: { token } });
      
      console.log("API Response Data:", data);

      if (data.status === "success") {
        if (type === "online") {
          window.location.href = data.session.url;
        } else {
          toast.success("Order Placed Successfully! 🚚");
          window.location.href = "/allorders";
        }
      }
    } catch (err: any) {
      console.error("API Error Object:", err.response?.data);
      toast.error(err.response?.data?.message || "Payment Failed");
    } finally {
      setLoadingType(null);
      console.log("--- Payment Debug End ---");
    }
  }

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <h1 className="text-2xl font-bold mb-8 text-gray-800 border-b pb-4">Checkout</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* العناوين */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            <i className="fa-solid fa-location-dot text-green-600"></i> Shipping Address
          </h2>
          
          <div className="space-y-3">
            {addresses.map((addr: any) => (
              <div 
                key={addr._id} 
                onClick={() => {setSelectedAddress(addr._id); setShowNewAddressForm(false);}}
                className={`p-4 border rounded-xl cursor-pointer transition-all ${
                  selectedAddress === addr._id ? "border-green-500 bg-green-50" : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <div className="flex justify-between items-center">
                  <p className="font-bold text-gray-800">{addr.city}</p>
                  {selectedAddress === addr._id && <i className="fa-solid fa-circle-check text-green-500"></i>}
                </div>
                <p className="text-sm text-gray-600">{addr.details}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={() => {setShowNewAddressForm(!showNewAddressForm); setSelectedAddress(null);}}
            className="text-green-600 text-sm font-bold hover:underline"
          >
            {showNewAddressForm ? "- Use saved address" : "+ Add new address"}
          </button>

          {showNewAddressForm && (
            <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <input placeholder="City" className="w-full p-2 border rounded-lg focus:ring-1 focus:ring-green-500 outline-none" onChange={(e)=>setNewAddress({...newAddress, city: e.target.value})} />
              <input placeholder="Details" className="w-full p-2 border rounded-lg focus:ring-1 focus:ring-green-500 outline-none" onChange={(e)=>setNewAddress({...newAddress, details: e.target.value})} />
              <input placeholder="Phone" className="w-full p-2 border rounded-lg focus:ring-1 focus:ring-green-500 outline-none" onChange={(e)=>setNewAddress({...newAddress, phone: e.target.value})} />
            </div>
          )}
        </div>

        {/* أزرار الدفع (بسيطة جداً) */}
        <div className="bg-white p-6 border rounded-2xl shadow-sm h-fit space-y-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Payment Method</h2>
          
          <button 
            disabled={loadingType !== null}
            onClick={() => handlePayment("cash")} 
            className="w-full py-4 rounded-xl font-bold border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition-all flex items-center justify-center gap-2"
          >
            {loadingType === "cash" ? <i className="fa-solid fa-spinner fa-spin"></i> : "Pay Cash on Delivery"}
          </button>

          <button 
            disabled={loadingType !== null}
            onClick={() => handlePayment("online")} 
            className="w-full py-4 rounded-xl font-bold bg-green-600 text-white hover:bg-green-700 transition-all flex items-center justify-center gap-2"
          >
            {loadingType === "online" ? <i className="fa-solid fa-spinner fa-spin"></i> : "Pay Online (Visa/Mastercard)"}
          </button>
        </div>
      </div>
    </div>
  );
}