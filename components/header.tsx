import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      
      {/* HEADER CONTAINER */}
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        {/* LEFT SIDE OF HEADER: LOGO + BRAND NAME */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-foreground">Ummah Fund</span>
        </Link>

        {/* CENTER OF HEADER: PRIMARY NAVIGATION */}
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="/scholarships"
            className="text-sm font-medium hover:text-primary transition-colors"
  >
    Scholarships
  </a>
  <a
    href="#mission"
    className="text-sm font-medium hover:text-primary transition-colors"
  >
    Our Mission
  </a>
</nav>

        {/* RIGHT SIDE OF HEADER: USER ACTIONS */}
        <div className="flex items-center gap-3">

          {/* USER PROFILE */}
          <Button variant="ghost" size="sm" asChild>
            <Link href="/profile">Profile</Link>
          </Button>

          {/* CERTIFIED SCHOOLS DIRECTORY */}
          <Button variant="outline" size="sm" asChild>
            <Link href="/certified-schools">Certified Schools</Link>
          </Button>

          {/* PRIMARY CALL TO ACTION */}
          <Button size="sm" asChild className="bg-primary hover:bg-primary/90">
            <Link href="/give-sadaqah">Give Sadaqah</Link>
          </Button>

        </div>
      </div>
    </header>
  )
}
