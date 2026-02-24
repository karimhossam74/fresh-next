import React from "react";
// تأكدي إنك بتنادي على الملف الصح من فولدر الـ components
import CheckoutForm from "@/components/checkoutForm"; 

interface pageProp {
  params: Promise<{ cartId: string }>;
}

export default async function page({ params }: pageProp) {
  // فك الـ params لاستلام الـ id
  const resolvedParams = await params;
  const id = resolvedParams.cartId;

  return (
    <div className="container mx-auto py-10">
      {/* تمرير الـ id للمكون كـ Prop باسم cartId */}
      <CheckoutForm cartId={id} />
    </div>
  );
}