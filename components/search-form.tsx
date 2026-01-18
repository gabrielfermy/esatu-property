"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export function SearchForm() {
    const router = useRouter()
    const searchParams = useSearchParams()

    // Initialize state from URL params if available (for when used on results page)
    const [location, setLocation] = useState(searchParams.get("location") || "")
    const [type, setType] = useState(searchParams.get("type") || "")
    const [priceRange, setPriceRange] = useState(searchParams.get("price") || "")

    const handleSearch = () => {
        const params = new URLSearchParams()
        if (location) params.set("location", location)
        if (type) params.set("type", type)
        if (priceRange) params.set("price", priceRange)

        router.push(`/properties?${params.toString()}`)
    }

    return (
        <div className="flex w-full max-w-4xl flex-col gap-4 rounded-xl bg-background/95 p-6 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80 md:flex-row md:items-center">
            <div className="flex-1">
                <label htmlFor="location" className="mb-2 block text-sm font-medium">
                    Location
                </label>
                <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        id="location"
                        placeholder="City, Neighborhood, or Address"
                        className="pl-9"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 md:flex-[1.5]">
                <div>
                    <label htmlFor="type" className="mb-2 block text-sm font-medium">
                        Type
                    </label>
                    <Select value={type} onValueChange={setType}>
                        <SelectTrigger id="type">
                            <SelectValue placeholder="Property Type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="House">House</SelectItem>
                            <SelectItem value="Apartment">Apartment</SelectItem>
                            <SelectItem value="Condo">Condo</SelectItem>
                            <SelectItem value="Land">Land</SelectItem>
                            <SelectItem value="Commercial">Commercial</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label htmlFor="price" className="mb-2 block text-sm font-medium">
                        Price Range
                    </label>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                        <SelectTrigger id="price">
                            <SelectValue placeholder="Any Price" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="0-500000">Under $500k</SelectItem>
                            <SelectItem value="500000-1000000">$500k - $1M</SelectItem>
                            <SelectItem value="1000000-2000000">$1M - $2M</SelectItem>
                            <SelectItem value="2000000-5000000">$2M - $5M</SelectItem>
                            <SelectItem value="5000000+">$5M+</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="mt-auto md:w-auto">
                <Button className="w-full md:mt-7 md:w-auto" size="lg" onClick={handleSearch}>
                    <Search className="mr-2 h-4 w-4" />
                    Search
                </Button>
            </div>
        </div>
    )
}
