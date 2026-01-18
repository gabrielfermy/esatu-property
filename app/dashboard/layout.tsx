import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Home, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <aside className="w-full border-r bg-muted/40 md:w-64 md:flex-col">
                <div className="flex h-16 items-center border-b px-6">
                    <Link href="/" className="font-heading text-xl font-bold tracking-tight text-primary">
                        E1 Dashboard
                    </Link>
                </div>
                <nav className="flex-1 space-y-1 p-4">
                    <Button variant="secondary" className="w-full justify-start" asChild>
                        <Link href="/dashboard">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Overview
                        </Link>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" asChild>
                        <Link href="/dashboard/properties">
                            <Home className="mr-2 h-4 w-4" />
                            My Properties
                        </Link>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" asChild>
                        <Link href="/dashboard/settings">
                            <Settings className="mr-2 h-4 w-4" />
                            Settings
                        </Link>
                    </Button>
                </nav>
                <div className="border-t p-4">
                    {/* In a real app, this would be a form action to sign out */}
                    <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </aside>
            <main className="flex-1 bg-background p-6 md:p-12">
                {children}
            </main>
        </div>
    );
}
