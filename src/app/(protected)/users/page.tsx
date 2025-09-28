import { get, ref } from "firebase/database";
import { db } from "@/lib/firebase";
import { AppUser } from "@/lib/types";
import { UsersClient } from "./client";

async function getUsers(): Promise<AppUser[]> {
  try {
    const usersRef = ref(db, "users");
    const snapshot = await get(usersRef);
    if (snapshot.exists()) {
      const usersData = snapshot.val();
      return Object.keys(usersData).map(key => ({
        id: key,
        ...usersData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
}

export default async function UsersPage() {
  const users = await getUsers();
  
  return <UsersClient users={users} />;
}
