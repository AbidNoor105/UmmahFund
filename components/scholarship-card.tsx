import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, User, Users, DollarSign } from "lucide-react"
import { formatCurrency, type Scholarship } from "@/lib/data"

interface ScholarshipCardProps {
  scholarship: Scholarship
}

export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <Image
          src={scholarship.coverImage || "/placeholder.svg?height=200&width=400"}
          alt={scholarship.title}
          fill
          className="object-cover"
        />
      </div>

      <CardHeader className="flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {scholarship.category}
          </Badge>
        </div>

        <CardTitle className="text-xl leading-tight line-clamp-2">{scholarship.title}</CardTitle>

        <CardDescription className="flex items-center gap-1.5 mt-2">
          {scholarship.donorType === "organization" ? <Building2 className="h-4 w-4" /> : <User className="h-4 w-4" />}
          <span className="text-sm">{scholarship.donorName}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{scholarship.description}</p>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5">
            <DollarSign className="h-4 w-4 text-primary" />
            <span className="font-semibold text-lg text-primary">{formatCurrency(scholarship.totalAmount)}</span>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm font-medium">
              {scholarship.studentsSupported} {scholarship.studentsSupported === 1 ? "student" : "students"}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/scholarship/${scholarship.id}`}>
            View Scholarship
          </Link>
        </Button>
      </CardFooter>
      
    </Card>
  )
}
