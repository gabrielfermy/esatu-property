import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property-card";
import { SearchForm } from "@/components/search-form";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { data: properties } = await supabase
    .from("properties")
    .select("*")
    .limit(6)
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png" // Using the generated image
            alt="Modern Luxury Villa"
            className="h-full w-full object-cover brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto flex h-full flex-col items-center justify-center px-4 pt-20 text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl drop-shadow-md">
            Discover Your <span className="text-secondary-foreground font-light italic">Sanctuary</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 drop-shadow-sm font-medium">
            Explore an exclusive collection of organic, earthy, and premium properties designed for modern living.
          </p>

          <div className="mt-10 w-full max-w-4xl">
            <SearchForm />
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="container mx-auto py-20 px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Featured Properties</h2>
            <p className="mt-2 text-muted-foreground">Handpicked properties just for you.</p>
          </div>
          <Button variant="ghost" className="hidden md:flex group" asChild>
            <Link href="/properties">
              View All Properties <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {properties?.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}

          {(!properties || properties.length === 0) && (
            <div className="col-span-full text-center py-12 text-muted-foreground border border-dashed rounded-xl">
              No properties found. Run the seed data script to see examples here.
            </div>
          )}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="ghost" className="group" asChild>
            <Link href="/properties">
              View All Properties <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-muted/50 py-20 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Why Choose E1 Property?</h2>
              <p className="text-lg text-muted-foreground">We believe in finding not just a house, but a home that connects with your lifestyle and nature.</p>

              <ul className="space-y-4 mt-6">
                {[
                  "Curated selection of premium, organic-style homes.",
                  "Transparent and seamless buying/renting process.",
                  "Dedicated support from expert agents.",
                  "Verified listings with high-quality tours."
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-primary/10 p-1">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/hero.png"
                alt="Interior"
                className="object-cover h-full w-full"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto py-20 px-4">
        <div className="rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground md:px-12 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">Ready to find your dream home?</h2>
            <p className="text-primary-foreground/80 text-lg">Join us today and explore the best properties available on the market.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 -ml-16 -mt-16 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 -mr-16 -mb-16 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        </div>
      </section>
    </div>
  );
}
