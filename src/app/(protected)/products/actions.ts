"use server";

import { revalidatePath } from "next/cache";
import { ref, push, set, update, remove } from "firebase/database";
import { db } from "@/lib/firebase";
import { Product } from "@/lib/types";

type ProductData = Omit<Product, 'id'>;

export async function addProductAction(data: ProductData) {
  try {
    const productsRef = ref(db, "products");
    const newProductRef = push(productsRef);
    await set(newProductRef, data);
    revalidatePath("/products");
    return { success: true, message: "Product added successfully." };
  } catch (error) {
    return { success: false, message: "Failed to add product." };
  }
}

export async function updateProductAction(id: string, data: Partial<ProductData>) {
  try {
    const productRef = ref(db, `products/${id}`);
    await update(productRef, data);
    revalidatePath("/products");
    return { success: true, message: "Product updated successfully." };
  } catch (error) {
    return { success: false, message: "Failed to update product." };
  }
}

export async function deleteProductAction(id: string) {
  try {
    const productRef = ref(db, `products/${id}`);
    await remove(productRef);
    revalidatePath("/products");
    return { success: true, message: "Product deleted successfully." };
  } catch (error) {
    return { success: false, message: "Failed to delete product." };
  }
}
