import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Bed, Bath, Square, User } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export const revalidate = 60 // Revalidate every minute

interface PropertyDetailsPageProps {
    params: {
        id: string
    }
}

export default async function PropertyDetailsPage({ params }: PropertyDetailsPageProps) {
    const supabase = await createClient()

    const { data: property, error } = await supabase
        .from("properties")
        .select(`
      *,
      profiles:owner_id (
        full_name,
        email,
        phone
      )
    `)
        .eq("id", params.id)
        .single()

    if (error || !property) {
        console.error("Error fetching property:", error)
        notFound()
    }

    // Handle potential array or single string for profile
    const owner = Array.isArray(property.profiles) ? property.profiles[0] : property.profiles

    return (
        <div className="min-h-screen bg-muted/10 pb-12">
            {/* Hero Image Section */}
            <div className="relative h-[400px] w-full overflow-hidden bg-muted">
                {property.images && property.images.length > 0 ? (
                    <Image
                        src={property.images[0]}
                        alt={property.title}
                        fill
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                        No Image Available
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 text-white">
                    <div className="container mx-auto">
                        <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90">
                            {property.type}
                        </Badge>
                        <h1 className="text-4xl font-bold font-heading mb-2">{property.title}</h1>
                        <div className="flex items-center gap-2 text-lg opacity-90">
                            <MapPin className="h-5 w-5" />
                            <span>{property.address}, {property.city}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto mt-8 grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Key Specs */}
                    <div className="grid grid-cols-3 gap-4">
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                                <Bed className="mb-2 h-6 w-6 text-primary" />
                                <span className="text-2xl font-bold">{property.bedrooms}</span>
                                <span className="text-sm text-muted-foreground">Bedrooms</span>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                                <Bath className="mb-2 h-6 w-6 text-primary" />
                                <span className="text-2xl font-bold">{property.bathrooms}</span>
                                <span className="text-sm text-muted-foreground">Bathrooms</span>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                                <Square className="mb-2 h-6 w-6 text-primary" />
                                <span className="text-2xl font-bold">{property.sqft}</span>
                                <span className="text-sm text-muted-foreground">Sq Ft</span>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Description */}
                    <Card>
                        <CardHeader>
                            <CardTitle>About this property</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="leading-relaxed text-muted-foreground whitespace-pre-line">
                                {property.description}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Property Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="flex justify-between border-b pb-2">
                                    <dt className="font-medium text-muted-foreground">Status</dt>
                                    <dd className="capitalize">{property.status}</dd>
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <dt className="font-medium text-muted-foreground">Type</dt>
                                    <dd className="capitalize">{property.type}</dd>
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <dt className="font-medium text-muted-foreground">Listing Type</dt>
                                    <dd className="capitalize">{property.listing_type}</dd>
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <dt className="font-medium text-muted-foreground">Listed On</dt>
                                    <dd>{new Date(property.created_at).toLocaleDateString()}</dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Price Card */}
                    <Card className="overflow-hidden border-primary/20 shadow-lg">
                        <CardHeader className="bg-primary/5 border-b border-primary/10">
                            <p className="text-sm font-medium text-muted-foreground text-center uppercase tracking-wider">Price</p>
                            <div className="text-center">
                                <span className="text-4xl font-bold text-primary">
                                    {formatCurrency(property.price)}
                                </span>
                                {property.listing_type === 'rent' && <span className="text-muted-foreground">/mo</span>}
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <Button className="w-full h-12 text-lg" size="lg">
                                Schedule a Viewing
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Owner Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Contact Seller
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                                    {/* Placeholder avatar if no image */}
                                    <User className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="font-medium">{owner?.full_name || "Property Owner"}</p>
                                    <p className="text-sm text-muted-foreground">Member since {new Date().getFullYear()}</p>
                                </div>
                            </div>

                            <Button variant="outline" className="w-full">
                                Contact Agent
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
