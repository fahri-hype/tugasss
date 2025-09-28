"use server";

import { revalidatePath } from "next/cache";
import { ref, update, remove } from "firebase/database";
import { db } from "@/lib/firebase";
import { AppUser } from "@/lib/types";

export async function updateUserAction(id: string, data: Partial<Pick<AppUser, 'name' | 'role'>>) {
  try {
    const userRef = ref(db, `users/${id}`);
    await update(userRef, data);
    revalidatePath("/users");
    return { success: true, message: "User updated successfully." };
  } catch (error) {
    return { success: false, message: "Failed to update user." };
  }
}

export async function deleteUserAction(id: string) {
  // Note: This only deletes the user from the Realtime Database, not from Firebase Auth.
  // A robust implementation would use a Firebase Function to handle Auth user deletion.
  try {
    const userRef = ref(db, `users/${id}`);
    await remove(userRef);
    revalidatePath("/users");
    return { success: true, message: "User deleted successfully." };
  } catch (error) {
    return { success: false, message: "Failed to delete user." };
  }
}

// Creating a new user is handled on the client-side during registration
// as it requires creating a user in Firebase Auth first.
