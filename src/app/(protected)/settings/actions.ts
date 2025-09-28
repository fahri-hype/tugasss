"use server";

import { revalidatePath } from "next/cache";
import { update, ref } from "firebase/database";
import { updateProfile, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";
import { db, auth } from "@/lib/firebase";
import { AppUser } from "@/lib/types";

export async function updateProfileAction(userId: string, data: Pick<AppUser, "name">) {
  try {
    if (!auth.currentUser || auth.currentUser.uid !== userId) {
      throw new Error("Unauthorized");
    }

    // Update Firebase Auth profile
    await updateProfile(auth.currentUser, { displayName: data.name });

    // Update Realtime Database
    const userRef = ref(db, `users/${userId}`);
    await update(userRef, { name: data.name });

    revalidatePath("/settings");
    revalidatePath("/"); // To update UserNav
    return { success: true, message: "Profile updated successfully." };
  } catch (error) {
    return { success: false, message: "Failed to update profile." };
  }
}

export async function updateUserEmailAction(userId: string, newEmail: string, currentPassword_NOT_USED: string) {
    // Note: This is a sensitive operation and Firebase requires recent re-authentication.
    // The commented out code shows how you would handle this.
    // For this simplified example, we'll just return a message.
    return { success: false, message: "Updating email requires re-authentication, which is not implemented in this example." };
    
    /*
    try {
        const user = auth.currentUser;
        if (!user || user.uid !== userId) {
            throw new Error("Unauthorized");
        }

        // Re-authenticate user
        const credential = EmailAuthProvider.credential(user.email!, currentPassword);
        await reauthenticateWithCredential(user, credential);
        
        // Update email in Firebase Auth
        // This is where you'd call updateEmail, but it's not available in the admin-like server environment
        // await updateEmail(user, newEmail);
        
        // Update email in Realtime Database
        const userRef = ref(db, `users/${userId}`);
        await update(userRef, { email: newEmail });

        revalidatePath("/settings");
        return { success: true, message: "Email updated successfully. Please check your new email for verification." };
    } catch (error: any) {
        return { success: false, message: getFirebaseErrorMessage(error) };
    }
    */
}
