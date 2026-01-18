import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle"; // We'll need this too

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" className="font-heading text-xl font-bold tracking-tight text-primary">
                        E1 Property
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link href="/properties" className="text-sm font-medium hover:text-primary/80 transition-colors">
                            Properties
                        </Link>
                        <Link href="/agents" className="text-sm font-medium hover:text-primary/80 transition-colors">
                            Agents
                        </Link>
                        <Link href="/about" className="text-sm font-medium hover:text-primary/80 transition-colors">
                            About
                        </Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <div className="hidden md:flex gap-2">
                        <Button variant="ghost" asChild>
                            <Link href="/login">Log in</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/register">Sign up</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
