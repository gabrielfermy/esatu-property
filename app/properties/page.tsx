import { createClient } from "@/lib/supabase/server"
import { PropertyCard } from "@/components/property-card"
import { SearchForm } from "@/components/search-form"
import { Suspense } from "react"

export const revalidate = 0 // Dynamic (no caching) to reflect search results

interface PropertiesPageProps {
    searchParams: {
        location?: string
        type?: string
        price?: string
    }
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
    const supabase = await createClient()

    let query = supabase.from("properties").select("*")

    // Apply filters
    if (searchParams.location) {
        // Simple ILIKE search for now. Could be improved with full text search.
        // Searching across address or city
        query = query.or(`address.ilike.%${searchParams.location}%,city.ilike.%${searchParams.location}%`)
    }

    if (searchParams.type) {
        query = query.eq("type", searchParams.type)
    }

    if (searchParams.price) {
        const [min, max] = searchParams.price.split("-")
        if (min) query = query.gte("price", Number(min))
        if (max && max !== "+") query = query.lte("price", Number(max))
        else if (max === "+") query = query.gte("price", Number(min)) // Handles 5000000+
    }

    // Order by newest first
    query = query.order("created_at", { ascending: false })

    const { data: properties, error } = await query

    return (
        <div className="min-h-screen pb-12">
            {/* Header / Search Bar */}
            <div className="bg-muted/30 border-b">
                <div className="container mx-auto py-12 px-4">
                    <h1 className="text-3xl font-heading font-bold mb-6">Find Your Dream Home</h1>
                    <div className="max-w-4xl">
                        <Suspense>
                            <SearchForm />
                        </Suspense>
                    </div>
                </div>
            </div>

            {/* Results */}
            <div className="container mx-auto mt-12 px-4">
                {error ? (
                    <div className="text-red-500">Error loading properties: {error.message}</div>
                ) : (
                    <>
                        <p className="mb-6 text-muted-foreground">
                            Showing {properties?.length || 0} properties
                            {searchParams.location && ` in "${searchParams.location}"`}
                        </p>
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {properties?.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>

                        {properties?.length === 0 && (
                            <div className="text-center py-20 bg-muted/20 rounded-xl">
                                <h3 className="text-xl font-medium mb-2">No properties found</h3>
                                <p className="text-muted-foreground">Try adjusting your filters used to broaden your search.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}
