"use client"

import type React from "react"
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
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"



export default function ApplyPage() {

  const params = useParams()
  const scholarshipId = params.id as string

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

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
  const [scholarshipAppliedTo, setScholarshipAppliedTo] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    if (!scholarshipId) {
      setErrorMsg("Scholarship ID not loaded yet. Please try again.")
      return
    }    

    if (!termsAccepted) {
      setErrorMsg("You must accept the certification checkbox.")
      return
    }

    setSubmitting(true)

    const payload = {
      scholarship_id: scholarshipId,
      scholarship_applied_to: scholarshipAppliedTo,
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      date_of_birth: dateOfBirth,               // ✅ FIX
      institution,
      major,
      gpa,
      year_level: yearLevel,
      expected_graduation: expectedGraduation,  // ✅ FIX
      essay,
      status: "pending",
    }
    

    console.log("Submitting to Supabase:", payload)

    const { error } = await supabase
      .from("applications")
      .insert(payload)

    if (error) {
      console.error(error)
      setErrorMsg(error.message)
      setSubmitting(false)
      return
    }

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
                <CheckCircle2 className="h-12 w-12 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Application Submitted!</CardTitle>
              <CardDescription>
                Your application has been successfully submitted.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/">Browse More Scholarships</Link>
              </Button>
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
            Back
          </Link>
        </Button>

        {errorMsg && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="First Name" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              <Input placeholder="Last Name" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
              <Input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input placeholder="Phone" required value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input type="date" required value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} />
              <div className="space-y-2">
                <Label htmlFor="scholarshipAppliedTo">Scholarship Applied To *</Label>
                <Input
                  id="scholarshipAppliedTo"
                  required
                  placeholder="UmmahFund Scholars Program"
                  value={scholarshipAppliedTo}
                  onChange={(e) => setScholarshipAppliedTo(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Academic Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Institution" required value={institution} onChange={(e) => setInstitution(e.target.value)} />
              <Input placeholder="Major" required value={major} onChange={(e) => setMajor(e.target.value)} />
              <Input placeholder="GPA (text)" required value={gpa} onChange={(e) => setGpa(e.target.value)} />
              <Input placeholder="Year Level" required value={yearLevel} onChange={(e) => setYearLevel(e.target.value)} />
              <Input type="month" required value={expectedGraduation} onChange={(e) => setExpectedGraduation(e.target.value)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Essay</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea required value={essay} onChange={(e) => setEssay(e.target.value)} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <Checkbox checked={termsAccepted} onCheckedChange={(v) => setTermsAccepted(Boolean(v))} />
                <Label>I certify this information is accurate *</Label>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </div>
    </div>
  )
}
