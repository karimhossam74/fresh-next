export async function addToWishlist(productId: string) {
  const res = await fetch("/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  return res.json();
}

export async function removeFromWishlist(productId: string) {
  // تم دمج التعديلات لضمان وصول الـ ID بشكل سليم للمسار
  const res = await fetch(`/api/wishlist/${productId}`, { 
    method: "DELETE",
  });

  const data = await res.json();
  
  if (!res.ok) {
    throw new Error(data.message || "Failed to remove");
  }
  
  return data;
}

export async function getWishlist() {
  const res = await fetch("/api/wishlist");
  if (!res.ok) throw new Error("Failed to fetch wishlist");
  return res.json();
}