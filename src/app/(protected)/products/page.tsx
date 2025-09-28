import { get, ref } from "firebase/database";
import { db } from "@/lib/firebase";
import { Product } from "@/lib/types";
import { ProductsClient } from "./client";

async function getProducts(): Promise<Product[]> {
  try {
    const productsRef = ref(db, "products");
    const snapshot = await get(productsRef);
    if (snapshot.exists()) {
      const productsData = snapshot.val();
      return Object.keys(productsData).map(key => ({
        id: key,
        ...productsData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();
  
  return <ProductsClient products={products} />;
}
