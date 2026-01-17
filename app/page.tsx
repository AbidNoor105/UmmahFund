import { Header } from "@/components/header"
import { ScholarshipCard } from "@/components/scholarship-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { scholarships } from "@/lib/data"
import { Search, BookOpen, GraduationCap, Users, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 via-accent/20 to-background border-b border-border overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px),
                             repeating-linear-gradient(-45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px)`,
            }}
          />
        </div>

        <div className="container relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Invest in Knowledge, Empower the Ummah
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              Support Islamic education through sadaqah jariyah. Connect generous donors with students seeking knowledge
              and strengthen our community through accessible learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Button size="lg" asChild>
                <a href="#scholarships">Explore Scholarships</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/donor/dashboard">Give Sadaqah Jariyah</a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="bg-card rounded-lg p-6 text-center border border-border shadow-sm">
              <div className="flex justify-center mb-3">
                <div className="h-12 w-12 rounded-full bg-secondary/30 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground">$340,000</div>
              <div className="text-sm text-muted-foreground mt-1">In Sadaqah Jariyah</div>
            </div>

            <div className="bg-card rounded-lg p-6 text-center border border-border shadow-sm">
              <div className="flex justify-center mb-3">
                <div className="h-12 w-12 rounded-full bg-secondary/30 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground">68</div>
              <div className="text-sm text-muted-foreground mt-1">Students Supported</div>
            </div>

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
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-4 py-16 border-b border-border">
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
                "Whoever travels a path in search of knowledge, Allah will make easy for them a path to Paradise."
                Supporting students in their pursuit of beneficial knowledge.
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
                Strengthening the bonds of our ummah through mutual support and collective investment in the education
                of future generations.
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
                Create lasting impact through continuous charity. Your scholarship supports students today and benefits
                the ummah for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search scholarships by field of study, level, or institution..." className="pl-9" />
          </div>
          <Button variant="secondary">Filters</Button>
        </div>
      </section>

      {/* Scholarships Grid */}
      <section id="scholarships" className="container mx-auto max-w-7xl px-4 py-8 flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Available Scholarships</h2>
            <p className="text-muted-foreground mt-1">Discover opportunities for Islamic education</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>{scholarships.length} active opportunities</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((scholarship) => (
            <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 mt-16">
        <div className="container mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Create Your Sadaqah Jariyah</h2>
          <p className="text-lg text-primary-foreground/90 leading-relaxed text-pretty max-w-2xl mx-auto">
            Establish a scholarship that continues to benefit students and earn you rewards long after. Invest in
            Islamic education and empower the next generation of Muslim scholars.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="/donor/dashboard">Start a Scholarship</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-3 text-foreground">For Students</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Browse Scholarships
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Application Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Student Stories
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-foreground">For Donors</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Create Scholarship
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Donor Dashboard
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Impact Reports
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-foreground">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Our Mission
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-foreground">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Zakat Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2026 Ummah Fund. Making Islamic education accessible through community support.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
