"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { Database } from "@/types/supabase"

type Property = Database["public"]["Tables"]["properties"]["Row"]

// Zod schema for property form
const propertyFormSchema = z.object({
    title: z.string().min(5, {
        message: "Title must be at least 5 characters.",
    }),
    description: z.string().min(20, {
        message: "Description must be at least 20 characters.",
    }),
    price: z.number().min(1, {
        message: "Price must be a positive number.",
    }),
    address: z.string().min(5, {
        message: "Address is required.",
    }),
    city: z.string().min(2, {
        message: "City is required.",
    }),
    bedrooms: z.number().min(0),
    bathrooms: z.number().min(0),
    sqft: z.number().min(0),
    type: z.enum(["House", "Apartment", "Condo", "Land", "Commercial"]),
    listing_type: z.enum(["sale", "rent"]),
    imageUrl: z.string().url({
        message: "Please enter a valid URL for the main image.",
    }).optional().or(z.literal("")),
})

type PropertyFormValues = z.infer<typeof propertyFormSchema>

interface PropertyFormProps {
    initialData?: Property | null
    mode?: "create" | "edit"
}

export function AddPropertyForm({ initialData, mode = "create" }: PropertyFormProps) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    // Initialize form
    const form = useForm<PropertyFormValues>({
        resolver: zodResolver(propertyFormSchema),
        defaultValues: {
            title: initialData?.title || "",
            description: initialData?.description || "",
            price: initialData?.price || 0,
            address: initialData?.address || "",
            city: initialData?.city || "",
            bedrooms: initialData?.bedrooms || 0,
            bathrooms: initialData?.bathrooms ? Number(initialData.bathrooms) : 0,
            sqft: initialData?.sqft ? Number(initialData.sqft) : 0,
            type: (initialData?.type as PropertyFormValues["type"]) || "House",
            listing_type: (initialData?.listing_type as PropertyFormValues["listing_type"]) || "sale",
            imageUrl: (initialData?.images && initialData.images[0]) || "",
        },
    })

    async function onSubmit(data: PropertyFormValues) {
        setIsLoading(true)

        try {
            const supabase = createClient()

            // Get current user
            const { data: { user }, error: userError } = await supabase.auth.getUser()

            if (userError || !user) {
                throw new Error("You must be logged in.")
            }

            // Prepare data
            const propertyData = {
                owner_id: user.id,
                title: data.title,
                description: data.description,
                price: data.price,
                address: data.address,
                city: data.city,
                type: data.type,
                listing_type: data.listing_type,
                status: "available",
                bedrooms: data.bedrooms,
                bathrooms: data.bathrooms,
                sqft: data.sqft,
                images: data.imageUrl ? [data.imageUrl] : [],
            }

            let error;

            if (mode === "edit" && initialData?.id) {
                const { error: updateError } = await supabase
                    .from("properties")
                    .update(propertyData)
                    .eq("id", initialData.id)
                error = updateError
            } else {
                const { error: insertError } = await supabase
                    .from("properties")
                    .insert(propertyData)
                error = insertError
            }

            if (error) {
                throw error
            }

            // Success
            router.push(mode === "edit" ? `/properties/${initialData?.id}` : "/dashboard")
            router.refresh()
        } catch (error) {
            console.error("Error saving property:", error)
            alert("Failed to save property. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem className="col-span-2">
                                <FormLabel>Property Title</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. Modern Villa in Miami" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="listing_type"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Listing Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="sale">For Sale</SelectItem>
                                        <SelectItem value="rent">For Rent</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Property Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="House">House</SelectItem>
                                        <SelectItem value="Apartment">Apartment</SelectItem>
                                        <SelectItem value="Condo">Condo</SelectItem>
                                        <SelectItem value="Land">Land</SelectItem>
                                        <SelectItem value="Commercial">Commercial</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Price</FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        placeholder="Enter amount"
                                        {...field}
                                        onChange={(e) => field.onChange(+e.target.value)}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="sqft"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Square Feet</FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        {...field}
                                        onChange={(e) => field.onChange(+e.target.value)}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="bedrooms"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Bedrooms</FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        {...field}
                                        onChange={(e) => field.onChange(+e.target.value)}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="bathrooms"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Bathrooms</FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        step="0.5"
                                        {...field}
                                        onChange={(e) => field.onChange(+e.target.value)}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Address</FormLabel>
                                <FormControl>
                                    <Input placeholder="Street address" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                    <Input placeholder="City" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                            <FormItem className="col-span-2">
                                <FormLabel>Main Image URL</FormLabel>
                                <FormControl>
                                    <Input placeholder="https://example.com/image.jpg" {...field} />
                                </FormControl>
                                <FormDescription>
                                    For this MVP, provide a direct link to an image.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem className="col-span-2">
                                <FormLabel>Description</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Describe the property..."
                                        className="resize-none min-h-[120px]"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {mode === "edit" ? "Save Changes" : "Add Property Listing"}
                </Button>
            </form>
        </Form>
    )
}
