"use client"

import { useEffect, useMemo, useState } from "react"
import { Header } from "@/components/header"
import { ScholarshipCard } from "@/components/scholarship-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase/client"
import { getStudentUserCount } from "@/lib/data" // optional, fine for now
import { Search, BookOpen, GraduationCap, Users, Sparkles } from "lucide-react"

// DB row shape (from Supabase)
type ScholarshipRow = {
  id: string
  title: string
  donor_name: string
  donor_type: "individual" | "organization"
  total_amount: number
  students_supported: number
  description: string
  created_at?: string
}

export default function HomePage() {
  const [rows, setRows] = useState<ScholarshipRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)

      const { data, error } = await supabase
        .from("scholarships")
        .select(
          "id,title,donor_name,donor_type,total_amount,students_supported,description,created_at"
        )
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Supabase load error:", error.message)
        setRows([])
      } else {
        setRows((data ?? []) as ScholarshipRow[])
      }

      setLoading(false)
    }

    load()
  }, [])

  const totalScholarshipAmount = useMemo(() => {
  return rows.reduce((sum, r) => sum + (Number(r.total_amount) || 0), 0)
}, [rows])



  // Map DB rows into the shape ScholarshipCard expects
  const scholarships = useMemo(() => {
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      donorName: r.donor_name,
      donorType: r.donor_type,
      totalAmount: r.total_amount,
      studentsSupported: r.students_supported,
      description: r.description,

      // Defaults
      category: "General",
      requirements: [],
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10),
      coverImage: undefined
    }))
  }, [rows])


  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* HERO */}
      <section className="relative bg-gradient-to-b from-primary/5 via-accent/20 to-background border-b border-border overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                repeating-linear-gradient(45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px),
                repeating-linear-gradient(-45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px)
              `,
            }}
          />
        </div>

        <div className="container relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Invest in Knowledge, Empower the Ummah
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Support Islamic education through sadaqah jariyah. Connect generous
              donors with students seeking knowledge and strengthen our community
              through accessible learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Button size="lg" asChild>
                <a href="#scholarships">Explore Scholarships</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/give-sadaqah">Give Sadaqah Jariyah</a>
              </Button>
            </div>
          </div>

     {/* Stats */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
  {/* Total Sadaqah */}
  <div className="bg-card rounded-lg p-6 text-center border border-border shadow-sm">
    <div className="flex justify-center mb-3">
      <div className="h-12 w-12 rounded-full bg-secondary/30 flex items-center justify-center">
        <Sparkles className="h-6 w-6 text-primary" />
      </div>
    </div>
    <div className="text-3xl font-bold text-foreground">
      {formatCurrency(totalScholarshipAmount)}
    </div>
    <div className="text-sm text-muted-foreground mt-1">In Sadaqah Jariyah</div>
  </div>

  {/* Student Users */}
  <div className="bg-card rounded-lg p-6 text-center border border-border shadow-sm">
    <div className="flex justify-center mb-3">
      <div className="h-12 w-12 rounded-full bg-secondary/30 flex items-center justify-center">
        <GraduationCap className="h-6 w-6 text-primary" />
      </div>
    </div>
    <div className="text-3xl font-bold text-foreground">{getStudentUserCount()}</div>
    <div className="text-sm text-muted-foreground mt-1">Student Users</div>
  </div>

  {/* Donors */}
  <div className="bg-card rounded-lg p-6 text-center border border-border shadow-sm">
    <div className="flex justify-center mb-3">
      <div className="h-12 w-12 rounded-full bg-secondary/30 flex items-center justify-center">
        <Users className="h-6 w-6 text-primary" />
      </div>
    </div>
    <div className="text-3xl font-bold text-foreground">24</div>
    <div className="text-sm text-muted-foreground mt-1">Generous Donors</div>
  </div>
</div>

{/* ✅ Close the HERO container + HERO section here (ONLY if Stats is inside Hero) */}
</div>
</section>

{/* Mission */}
<section
  id="mission"
  className="container mx-auto max-w-7xl px-4 py-16 border-b border-border"
>
  <div className="max-w-5xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Mission</h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Making Islamic education accessible through the spirit of giving and community support
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-foreground">Knowledge</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          "Whoever travels a path in search of knowledge, Allah will make easy for them a path to Paradise." Supporting
          students in their pursuit of beneficial knowledge.
        </p>
      </div>

      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Users className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-foreground">Community</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Strengthening the bonds of our ummah through mutual support and collective investment in the education of future
          generations.
        </p>
      </div>

      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-foreground">Sadaqah Jariyah</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Create lasting impact through continuous charity. Your scholarship supports students today and benefits the ummah
          for generations to come.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* SEARCH */}
      <section className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search scholarships by field, level, or institution..."
              className="pl-9"
            />
          </div>
          <Button variant="secondary">Filters</Button>
        </div>
      </section>

      {/* SCHOLARSHIPS */}
      <section
        id="scholarships"
        className="container mx-auto max-w-7xl px-4 py-8 flex-1"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Available Scholarships
            </h2>
            <p className="text-muted-foreground mt-1">
              Discover opportunities for Islamic education
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>
              {loading
                ? "Loading..."
                : `${scholarships.length} active opportunities`}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-16 mt-16">
        <div className="container mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Create Your Sadaqah Jariyah
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Establish a scholarship that continues to benefit students for
            generations.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="/give-sadaqah">Start a Scholarship</a>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          © 2026 Ummah Fund. Making Islamic education accessible through community
          support.
        </div>
      </footer>
    </div>
  )
}

/* Small stat card helper */
function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: string
  label: string
}) {
  return (
    <div className="bg-card rounded-lg p-6 text-center border border-border shadow-sm">
      <div className="flex justify-center mb-3">
        <div className="h-12 w-12 rounded-full bg-secondary/30 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  )
}
