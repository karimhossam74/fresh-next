export async function getCategories() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}
export async function getSubCategories(categoryId: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`);
  if (!res.ok) throw new Error("Failed to fetch subcategories");
  return res.json();
}