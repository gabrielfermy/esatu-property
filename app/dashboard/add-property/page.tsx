import { AddPropertyForm } from "@/components/add-property-form"

export default function AddPropertyPage() {
    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold tracking-tight">Add New Property</h1>
                <p className="text-muted-foreground">Fill in the details below to list your property.</p>
            </div>

            <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
                <AddPropertyForm />
            </div>
        </div>
    )
}
