import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PropertyCard } from "@/components/property-card";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { data: properties } = await supabase
        .from("properties")
        .select("*")
        .eq("owner_id", user?.id || "") // Handle case where user might be null briefly continuously (though layout protects it)
        .order("created_at", { ascending: false });

    const stats = {
        total: properties?.length || 0,
        active: properties?.filter(p => p.status === 'available').length || 0,
        sold: properties?.filter(p => p.status === 'sold').length || 0,
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-heading text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Welcome back, {user?.email}</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/add-property">
                        <Plus className="mr-2 h-4 w-4" /> Add Property
                    </Link>
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.active}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Properties Sold</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.sold}</div>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="mb-4 font-heading text-2xl font-semibold tracking-tight">Your Properties</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {properties?.map((property) => (
                        <PropertyCard key={property.id} property={property} />
                    ))}
                    {(!properties || properties.length === 0) && (
                        <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed rounded-xl">
                            You haven&apos;t listed any properties yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
