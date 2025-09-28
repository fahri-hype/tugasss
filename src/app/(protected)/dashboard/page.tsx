import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/firebase";
import { AppUser, Product } from "@/lib/types";
import { get, ref } from "firebase/database";
import { Package, Users } from "lucide-react";

async function getStats() {
  try {
    const usersSnapshot = await get(ref(db, "users"));
    const productsSnapshot = await get(ref(db, "products"));
    
    const users: AppUser[] = usersSnapshot.exists() ? Object.values(usersSnapshot.val()) : [];
    const products: Product[] = productsSnapshot.exists() ? Object.values(productsSnapshot.val()) : [];

    return {
      userCount: users.length,
      productCount: products.length,
    };
  } catch (error) {
    console.error("Error fetching stats:", error);
    return {
      userCount: 0,
      productCount: 0,
    };
  }
}

export default async function DashboardPage() {
  const { userCount, productCount } = await getStats();

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userCount}</div>
            <p className="text-xs text-muted-foreground">
              Number of registered users
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productCount}</div>
            <p className="text-xs text-muted-foreground">
              Number of available products
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
