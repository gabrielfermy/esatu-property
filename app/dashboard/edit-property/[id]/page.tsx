import { createClient } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"
import { AddPropertyForm } from "@/components/add-property-form"

interface EditPropertyPageProps {
    params: {
        id: string
    }
}

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect("/login")
    }

    // Fetch property
    const { data: property, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", params.id)
        .single()

    if (error || !property) {
        console.error("Error fetching property:", error)
        notFound()
    }

    // Verify ownership
    if (property.owner_id !== user.id) {
        // Optionally show forbidden
        redirect("/dashboard")
    }

    return (
        <div className="container mx-auto py-10">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold font-heading mb-6">Edit Property</h1>
                <div className="bg-card p-6 rounded-xl border shadow-sm">
                    <AddPropertyForm initialData={property} mode="edit" />
                </div>
            </div>
        </div>
    )
}
