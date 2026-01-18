export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string | null
                    full_name: string | null
                    avatar_url: string | null
                    role: 'buyer' | 'seller' | 'admin' | null
                    created_at: string | null
                    updated_at: string | null
                }
                Insert: {
                    id: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    role?: 'buyer' | 'seller' | 'admin' | null
                    created_at?: string | null
                    updated_at?: string | null
                }
                Update: {
                    id?: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    role?: 'buyer' | 'seller' | 'admin' | null
                    created_at?: string | null
                    updated_at?: string | null
                }
            }
            properties: {
                Row: {
                    id: string
                    owner_id: string
                    title: string
                    description: string | null
                    price: number
                    currency: string | null
                    address: string | null
                    city: string | null
                    country: string | null
                    type: 'House' | 'Apartment' | 'Condo' | 'Land' | 'Commercial' | null
                    status: 'available' | 'sold' | 'rented' | null
                    listing_type: 'sale' | 'rent' | null
                    bedrooms: number | null
                    bathrooms: number | null
                    sqft: number | null
                    images: string[] | null
                    features: Json | null
                    created_at: string | null
                    updated_at: string | null
                }
                Insert: {
                    id?: string
                    owner_id: string
                    title: string
                    description?: string | null
                    price: number
                    currency?: string | null
                    address?: string | null
                    city?: string | null
                    country?: string | null
                    type?: 'House' | 'Apartment' | 'Condo' | 'Land' | 'Commercial' | null
                    status?: 'available' | 'sold' | 'rented' | null
                    listing_type?: 'sale' | 'rent' | null
                    bedrooms?: number | null
                    bathrooms?: number | null
                    sqft?: number | null
                    images?: string[] | null
                    features?: Json | null
                    created_at?: string | null
                    updated_at?: string | null
                }
                Update: {
                    id?: string
                    owner_id?: string
                    title?: string
                    description?: string | null
                    price?: number
                    currency?: string | null
                    address?: string | null
                    city?: string | null
                    country?: string | null
                    type?: 'House' | 'Apartment' | 'Condo' | 'Land' | 'Commercial' | null
                    status?: 'available' | 'sold' | 'rented' | null
                    listing_type?: 'sale' | 'rent' | null
                    bedrooms?: number | null
                    bathrooms?: number | null
                    sqft?: number | null
                    images?: string[] | null
                    features?: Json | null
                    created_at?: string | null
                    updated_at?: string | null
                }
            }
        }
    }
}
