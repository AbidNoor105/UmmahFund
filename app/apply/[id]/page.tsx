"use client"

import type React from "react"
import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Upload, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { supabase } from "@/lib/supabase/client"

export default function ApplyPage({ params }: { params: { id: string } }) {
  // ✅ keep your original submitted behavior
  const [submitted, setSubmitted] = useState(false)

  // ✅ NEW: show loading + errors (so it never “does nothing”)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // ✅ NEW: capture form fields
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [institution, setInstitution] = useState("")
  const [major, setMajor] = useState("")
  const [gpa, setGpa] = useState("")
  const [yearLevel, setYearLevel] = useState("")
  const [expectedGraduation, setExpectedGraduation] = useState("")
  const [essay, setEssay] = useState("")
  const [termsAccepted, setTermsAccepted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    // hard guard
    if (!params?.id) {
      setErrorMsg("params.id is missing. Your route must be /apply/[id].")
      return
    }
    if (!termsAccepted) {
      setErrorMsg("Please accept the certification checkbox before submitting.")
      return
    }

    setSubmitting(true)

    // ✅ IMPORTANT: insert row into your Supabase applications table
    // NOTE: adjust column names if your table is different (error will tell you)
    const payload = {
      scholarship_id: params.id,
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      date_of_birth: dateOfBirth || null,
      institution,
      major,
      gpa: gpa ? Number(gpa) : null,
      year_level: yearLevel,
      expected_graduation: expectedGraduation || null,
      essay,
    }

    console.log("Submitting payload to Supabase:", payload)

    const { data, error } = await supabase
      .from("applications")
      .insert(payload)
      .select()
      .single()

    if (error) {
      console.error("Supabase insert error:", error)
      setErrorMsg(`${error.message}${error.details ? ` — ${error.details}` : ""}`)
      setSubmitting(false)
      return
    }

    console.log("Inserted row:", data)

    setSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="container mx-auto max-w-2xl px-4 py-16 flex-1 flex items-center justify-center">
          <Card className="w-full text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
              </div>
              <CardTitle className="text-2xl">Application Submitted!</CardTitle>
              <CardDescription className="text-base">
                Your scholarship application has been successfully submitted.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                The donor will review your application and you'll receive a notification via email once a decision has
                been made. Good luck!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <Button asChild>
                  <Link href="/">Browse More Scholarships</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/my-applications">View My Applications</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="container mx-auto max-w-3xl px-4 py-8">
        <Button variant="ghost" size="sm" className="mb-6" asChild>
          <Link href={`/scholarship/${params.id}`}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Scholarship
          </Link>
        </Button>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Scholarship Application</h1>
            <p className="text-muted-foreground leading-relaxed">
              Complete the form below to apply for this scholarship opportunity.
            </p>
          </div>

          {/* ✅ NEW: error banner so it never fails silently */}
          {errorMsg && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Tell us about yourself</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      required
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      required
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    placeholder="(555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Academic Information</CardTitle>
                <CardDescription>Your educational background</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="institution">Current Institution *</Label>
                  <Input
                    id="institution"
                    required
                    placeholder="University of Example"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="major">Major/Field of Study *</Label>
                    <Input
                      id="major"
                      required
                      placeholder="Computer Science"
                      value={major}
                      onChange={(e) => setMajor(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gpa">Current GPA *</Label>
                    <Input
                      id="gpa"
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      required
                      placeholder="3.75"
                      value={gpa}
                      onChange={(e) => setGpa(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="yearLevel">Year Level *</Label>
                    <Input
                      id="yearLevel"
                      required
                      placeholder="Junior"
                      value={yearLevel}
                      onChange={(e) => setYearLevel(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expectedGraduation">Expected Graduation *</Label>
                    <Input
                      id="expectedGraduation"
                      type="month"
                      required
                      value={expectedGraduation}
                      onChange={(e) => setExpectedGraduation(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Essay */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Statement</CardTitle>
                <CardDescription>Why do you deserve this scholarship? (500-1000 words)</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  id="essay"
                  required
                  placeholder="Share your story, achievements, goals, and why this scholarship would make a difference..."
                  className="min-h-[300px] leading-relaxed"
                  value={essay}
                  onChange={(e) => setEssay(e.target.value)}
                />
              </CardContent>
            </Card>

            {/* Documents (UI kept as-is; not uploading yet) */}
            <Card>
              <CardHeader>
                <CardTitle>Supporting Documents</CardTitle>
                <CardDescription>Upload required materials</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="transcript">Academic Transcript *</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX (Max 10MB)</p>
                    <Input id="transcript" type="file" accept=".pdf,.doc,.docx" required className="hidden" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recommendation">Letter of Recommendation *</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX (Max 10MB)</p>
                    <Input id="recommendation" type="file" accept=".pdf,.doc,.docx" required className="hidden" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additional">Additional Documents (Optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX (Max 10MB)</p>
                    <Input id="additional" type="file" accept=".pdf,.doc,.docx" className="hidden" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Terms */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="terms"
                    required
                    checked={termsAccepted}
                    onCheckedChange={(v) => setTermsAccepted(Boolean(v))}
                  />
                  <div className="space-y-1">
                    <Label htmlFor="terms" className="text-sm font-normal leading-relaxed cursor-pointer">
                      I certify that all information provided in this application is true and accurate to the best of my
                      knowledge. I understand that any false information may result in disqualification. *
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <Button type="button" variant="outline" asChild disabled={submitting}>
                <Link href={`/scholarship/${params.id}`}>Cancel</Link>
              </Button>
              <Button type="submit" size="lg" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
