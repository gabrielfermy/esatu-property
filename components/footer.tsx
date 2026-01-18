import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full border-t bg-background py-6 md:py-12">
            <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-2">
                    <Link href="/" className="font-heading text-xl font-bold tracking-tight text-primary">
                        E1 Property
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        Premium properties for your lifestyle.
                    </p>
                </div>
                <div className="flex gap-4 text-sm text-muted-foreground">
                    <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
                </div>
                <p className="text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} E1 Property. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
