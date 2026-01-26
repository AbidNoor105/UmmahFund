import { notFound } from "next/navigation"
import { createClient } from "@supabase/supabase-js"
import Link from "next/link"
import { Header } from "@/components/header"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default async function ScholarshipDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params

  const { data: scholarship, error } = await supabase
    .from("scholarships")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !scholarship) {
    return notFound()
  }

  return (
  <div className="container mx-auto max-w-4xl mt-12 px-4">
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="p-8 border-b border-border">
        <h1 className="text-4xl font-bold text-foreground leading-tight">
          {scholarship.title}
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          Scholarship Opportunity
        </p>
      </div>

      {/* Body */}
      <div className="p-8 space-y-6">
        <p className="text-lg leading-relaxed text-muted-foreground">
          {scholarship.description}
        </p>

        {/* Meta info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-xl font-semibold">
              ${Number(scholarship.total_amount).toLocaleString()}
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Students Supported</p>
            <p className="text-xl font-semibold">
              {scholarship.students_supported}
            </p>
          </div>
        </div>

        {/* Action */}
        <div className="pt-6">
        <Link
          href={`/apply/${scholarship.id}`}
          className="inline-block w-full sm:w-auto px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-center hover:opacity-90 transition">
          Apply for this Scholarship
        </Link>
        </div>
      </div>
    </div>
  </div>
  )
} 
