import { supabaseServer } from "@/lib/supabase/server"
import type { Scholarship } from "@/lib/data"

function mapScholarship(row: any): Scholarship {
  return {
    id: row.id,
    title: row.title,
    donorName: row.donor_name,
    donorType: row.donor_type, // "individual" | "organization"
    totalAmount: row.total_amount,
    studentsSupported: row.students_supported,
    description: row.description,
    category: row.category,
    deadline: row.deadline,
    requirements: row.requirements ?? [],
    coverImage: row.cover_image ?? undefined,
  }
}

export async function getScholarships(): Promise<Scholarship[]> {
  const { data, error } = await supabaseServer
    .from("scholarships")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("getScholarships error:", error.message)
    return []
  }

  return (data ?? []).map(mapScholarship)
}

export async function getScholarship(id: string): Promise<Scholarship | null> {
  const { data, error } = await supabaseServer
    .from("scholarships")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !data) {
    console.error("getScholarship error:", error?.message)
    return null
  }

  return mapScholarship(data)
}
