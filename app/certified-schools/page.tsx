"use client"

import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"
import { Header } from "@/components/header"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

type CertifiedSchool = {
  id: number
  name: string
  type?: string
  location?: string
  orientation_madhab?: string
  curriculum_focus?: string
  language?: string
  typical_cost?: string
  notes?: string
  contact?: string
  description?: string
}

export default function CertifiedSchoolsPage() {
  const [schools, setSchools] = useState<CertifiedSchool[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSchools = async () => {
      const { data, error } = await supabase
        .from("certified_schools")
        .select("*")
      if (error) {
        console.error("Error fetching certified schools:", error)
        setLoading(false)
        return
      }
      setSchools(data as CertifiedSchool[])
      setLoading(false)
    }

    fetchSchools()
  }, [])

  return (
    <>
      <Header />
      <div className="container mx-auto mt-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certified Schools</h1>

        {loading ? (
          <p>Loading schools...</p>
        ) : schools.length === 0 ? (
          <p>No certified schools found.</p>
        ) : (
          <div className="grid gap-6">
            {schools.map((school) => (
              <div key={school.id} className="bg-white shadow-md rounded-lg p-6">
                <h2 className="text-2xl font-semibold mb-2">{school.name}</h2>
                {school.description && <p className="mb-2">{school.description}</p>}

                <ul className="text-gray-700 space-y-1">
                  {school.type && <li><strong>Type:</strong> {school.type}</li>}
                  {school.location && <li><strong>Location:</strong> {school.location}</li>}
                  {school.orientation_madhab && <li><strong>Orientation/Madhab:</strong> {school.orientation_madhab}</li>}
                  {school.curriculum_focus && <li><strong>Curriculum Focus:</strong> {school.curriculum_focus}</li>}
                  {school.language && <li><strong>Language:</strong> {school.language}</li>}
                  {school.typical_cost && <li><strong>Typical Cost:</strong> {school.typical_cost}</li>}
                  {school.notes && <li><strong>Notes:</strong> {school.notes}</li>}
                  {school.contact && (
                    <li>
                      <strong>Contact:</strong>{" "}
                      <a href={school.contact} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                        {school.contact}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
