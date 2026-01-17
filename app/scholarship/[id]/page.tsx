import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getScholarshipById, formatCurrency } from "@/lib/data"
import { Building2, User, Users, DollarSign, Calendar, CheckCircle2, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function ScholarshipDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const scholarship = getScholarshipById(id)

  if (!scholarship) {
    notFound()
  }

  const deadlineDate = new Date(scholarship.deadline)
  const formattedDeadline = deadlineDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="container mx-auto max-w-6xl px-4 py-8">
        <Button variant="ghost" size="sm" className="mb-6" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Scholarships
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cover Image */}
            <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-xl bg-muted">
              <Image
                src={scholarship.coverImage || "/placeholder.svg?height=400&width=800"}
                alt={scholarship.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Title and Donor */}
            <div>
              <Badge variant="secondary" className="mb-3">
                {scholarship.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">{scholarship.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                {scholarship.donorType === "organization" ? (
                  <Building2 className="h-5 w-5" />
                ) : (
                  <User className="h-5 w-5" />
                )}
                <span className="text-base">
                  Sponsored by <span className="font-medium text-foreground">{scholarship.donorName}</span>
                </span>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">About This Scholarship</h2>
              <p className="text-muted-foreground leading-relaxed">{scholarship.description}</p>
            </div>

            {/* Requirements */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Eligibility Requirements</h2>
              <ul className="space-y-3">
                {scholarship.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Process */}
            <Card>
              <CardHeader>
                <CardTitle>Application Process</CardTitle>
                <CardDescription>Follow these steps to apply for this scholarship</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  <li className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Review Requirements</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Ensure you meet all eligibility criteria listed above.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Prepare Materials</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Gather all required documents, essays, and recommendations.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Submit Application</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Complete the online application form before the deadline.
                      </p>
                    </div>
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Scholarship Stats Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-center text-3xl font-bold text-primary">
                  {formatCurrency(scholarship.totalAmount)}
                </CardTitle>
                <CardDescription className="text-center">Total Scholarship Amount</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">Students Supported</span>
                  </div>
                  <span className="font-semibold text-foreground">{scholarship.studentsSupported}</span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-sm">Award per Student</span>
                  </div>
                  <span className="font-semibold text-foreground">
                    {formatCurrency(scholarship.totalAmount / scholarship.studentsSupported)}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Application Deadline</span>
                  </div>
                </div>
                <div className="text-center font-semibold text-foreground">{formattedDeadline}</div>

                <Button className="w-full" size="lg" asChild>
                  <Link href={`/apply/${scholarship.id}`}>Apply Now</Link>
                </Button>

                <p className="text-xs text-center text-muted-foreground leading-relaxed">
                  By applying, you agree to our terms and conditions
                </p>
              </CardContent>
            </Card>

            {/* Share Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Share This Scholarship</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  Help others discover this opportunity
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Copy Link
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
