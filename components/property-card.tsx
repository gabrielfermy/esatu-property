"use strict"

import Link from "next/link";
import { MapPin, Bed, Bath, Square, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Database } from "@/types/supabase";

type Property = Database["public"]["Tables"]["properties"]["Row"];

interface PropertyCardProps {
    property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
    const {
        id,
        title,
        price,
        address,
        city,
        bedrooms,
        bathrooms,
        sqft,
        images,
        listing_type,
    } = property;

    const mainImage = images && images.length > 0 ? images[0] : "/hero.png";
    const displayAddress = city ? `${address}, ${city}` : address;

    return (
        <Card className="group overflow-hidden rounded-2xl border-border/50 bg-card transition-all hover:shadow-lg dark:hover:shadow-primary/5">
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={mainImage}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                    <Badge variant={listing_type === "sale" ? "default" : "secondary"} className="uppercase">
                        For {listing_type === "sale" ? "Sale" : "Rent"}
                    </Badge>
                </div>
                <div className="absolute top-4 right-4">
                    {/* Placeholder for Favorite button */}
                </div>
            </div>

            <CardHeader className="p-5">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="font-heading text-xl font-bold text-foreground line-clamp-1">
                            {title}
                        </h3>
                        <div className="mt-2 flex items-center text-muted-foreground">
                            <MapPin className="mr-1 h-4 w-4 text-primary" />
                            <span className="text-sm line-clamp-1">{displayAddress}</span>
                        </div>
                    </div>
                </div>
                <div className="mt-2">
                    <span className="text-2xl font-bold text-primary">
                        ${price.toLocaleString()}
                    </span>
                </div>
            </CardHeader>

            <CardContent className="px-5 pb-5">
                <div className="grid grid-cols-3 gap-4 border-y py-4">
                    <div className="flex flex-col items-center justify-center gap-1 text-center">
                        <Bed className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{bedrooms} Beds</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 text-center border-x">
                        <Bath className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{bathrooms} Baths</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 text-center">
                        <Square className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{sqft} Sqft</span>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="p-5 pt-0">
                <Button className="w-full rounded-full group-hover:bg-primary group-hover:text-primary-foreground" asChild>
                    <Link href={`/properties/${id}`}>
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
