"use client"

import type React from "react"
import { useMemo, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, HeartHandshake } from "lucide-react"
import { supabase } from "@/lib/supabase/client"


type DonationAllocation = "upkeep" | "pooled_ummahfund_scholarship"
type DonorType = "individual" | "organization"

export default function GiveSadaqahPage() {
  const [tab, setTab] = useState<"donation" | "scholarship">("donation")

  // Donation form
  const [donationAmount, setDonationAmount] = useState<string>("")
  const [allocation, setAllocation] = useState<DonationAllocation>("upkeep")

  // Scholarship form
  const [donorType, setDonorType] = useState<DonorType>("individual")
  const [category, setCategory] = useState("ummahfund") // Add this at the top
  const [scholarshipTitle, setScholarshipTitle] = useState("")
  const [scholarshipDescription, setScholarshipDescription] = useState("")
  const [scholarshipAmount, setScholarshipAmount] = useState<string>("1000")
  const [numApplications, setNumApplications] = useState<string>("")
  const [deadline, setDeadline] = useState("")


  // Org info (only if org)
  const [orgName, setOrgName] = useState("")
  const [orgContactName, setOrgContactName] = useState("")
  const [orgEmail, setOrgEmail] = useState("")
  const [orgWebsite, setOrgWebsite] = useState("")

  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState<string>("")

  const parsedDonationAmount = useMemo(() => {
    const n = Number(donationAmount)
    return Number.isFinite(n) ? n : NaN
  }, [donationAmount])

  const parsedScholarshipAmount = useMemo(() => {
    const n = Number(scholarshipAmount)
    return Number.isFinite(n) ? n : NaN
  }, [scholarshipAmount])

  const parsedNumApplications = useMemo(() => {
    const n = Number(numApplications)
    return Number.isFinite(n) ? n : NaN
  }, [numApplications])

  const resetMessages = () => {
    setError("")
    setSuccess("")
  }

  const handleDonationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    resetMessages()
  
    if (!Number.isFinite(parsedDonationAmount) || parsedDonationAmount <= 0) {
      setError("Please enter a valid donation amount greater than $0.")
      return
    }
  
    try {
      // Map allocation to row name
      const rowName = allocation === "upkeep" ? "upkeep" : "pooled_money"
  
      // Fetch current money for that row
      const { data: currentRow, error: fetchError } = await supabase
        .from("ummahfund_money")
        .select("money")
        .eq("name", rowName)
        .single()
  
      if (fetchError || !currentRow) {
        setError("Failed to update funds")
        return
      }
  
      const newAmount = (currentRow.money || 0) + parsedDonationAmount
  
      // Update the table
      const { error: updateError } = await supabase
        .from("ummahfund_money")
        .update({ money: newAmount })
        .eq("name", rowName)
  
      if (updateError) {
        setError(updateError.message)
        return
      }
  
      setSuccess("Thank you for your donation. May Allah accept it 🤍")
  
      // reset form
      setDonationAmount("")
      setAllocation("upkeep")
    } catch (err: any) {
      setError(err.message || "Something went wrong")
    }
  }
  

  const handleScholarshipSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    resetMessages()
  
    // Validate scholarship amount
    if (!Number.isFinite(parsedScholarshipAmount) || parsedScholarshipAmount < 1000) {
      setError("Scholarship amount must be at least $1,000")
      return
    }
  
    if (!Number.isFinite(parsedNumApplications) || parsedNumApplications <= 0) {
      setError("Please enter a valid number of applications")
      return
    }
  
    // Build row for scholarships table
    const row = {
      title: scholarshipTitle.trim(),
      description: scholarshipDescription.trim(),
      total_amount: parsedScholarshipAmount,          // int4 in DB
      students_supported: parsedNumApplications,      // int4 in DB
      donor_type: donorType,  
      category: category,  
      deadline: deadline,                      // "individual" | "organization"
      donor_name:
        donorType === "organization"
          ? orgName.trim()
          : "Anonymous Donor",
    }
  
    // Insert into scholarships table
    const { error: insertError } = await supabase.from("scholarships").insert(row)
  
    if (insertError) {
      setError(insertError.message)
      return
    }
  
    // Update pooled_money in ummahfund_money
    try {
      const { data: currentRow, error: fetchError } = await supabase
        .from("ummahfund_money")
        .select("money")
        .eq("name", "pooled_money")
        .single()
  
      if (fetchError || !currentRow) {
        setError("Failed to update pooled funds")
        return
      }
  
      const newAmount = (currentRow.money || 0) + parsedScholarshipAmount
  
      const { error: updateError } = await supabase
        .from("ummahfund_money")
        .update({ money: newAmount })
        .eq("name", "pooled_money")
  
      if (updateError) {
        setError(updateError.message)
        return
      }
  
      setSuccess("Scholarship submitted successfully. JazakAllahu khayran 🤍")
  
      // Reset form
      setDonorType("individual")
      setScholarshipTitle("")
      setScholarshipDescription("")
      setScholarshipAmount("1000")
      setNumApplications("")
      setOrgName("")
      setOrgContactName("")
      setOrgEmail("")
      setOrgWebsite("")
    } catch (err: any) {
      setError(err.message || "Something went wrong while updating funds")
    }
  }
  

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Button variant="ghost" size="sm" className="mb-6" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back Home
          </Link>
        </Button>

        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Give Sadaqah</h1>
              <p className="text-muted-foreground leading-relaxed">
                Choose to donate for upkeep / pooled UmmahFund scholarships, or create a scholarship campaign (minimum $1,000).
              </p>
            </div>
            <Badge variant="secondary" className="mt-1">
              <HeartHandshake className="h-3.5 w-3.5 mr-2" />
              Sadaqah Jariyah
            </Badge>
          </div>

          {(error || success) && (
            <Card className={error ? "border-destructive" : "border-success"}>
              <CardContent className="py-4">
                <p className={`text-sm ${error ? "text-destructive" : "text-success"} leading-relaxed`}>
                  {error || success}
                </p>
              </CardContent>
            </Card>
          )}

          <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="space-y-6">
            <TabsList>
              <TabsTrigger value="donation">Give Donation</TabsTrigger>
              <TabsTrigger value="scholarship">Start a Scholarship</TabsTrigger>
            </TabsList>

            {/* Donation */}
            <TabsContent value="donation">
              <Card>
                <CardHeader>
                  <CardTitle>Give a Donation</CardTitle>
                  <CardDescription>
                    Your donation will either support Ummah Fund upkeep or be pooled toward Ummah Fund’s own scholarship(s).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleDonationSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="donationAmount">Donation Amount (USD) *</Label>
                      <Input
                        id="donationAmount"
                        type="number"
                        min="1"
                        step="1"
                        required
                        placeholder="100"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Where should this go? *</Label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setAllocation("upkeep")}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            allocation === "upkeep" ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"
                          }`}
                        >
                          <div className="font-semibold text-foreground">Website Upkeep</div>
                          <div className="text-sm text-muted-foreground leading-relaxed mt-1">
                            Supports maintenance, hosting, and operations.
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setAllocation("pooled_ummahfund_scholarship")}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            allocation === "pooled_ummahfund_scholarship"
                              ? "border-primary bg-primary/5"
                              : "border-border hover:bg-muted/40"
                          }`}
                        >
                          <div className="font-semibold text-foreground">Pooled UmmahFund Scholarship</div>
                          <div className="text-sm text-muted-foreground leading-relaxed mt-1">
                            Pooled funds go toward UmmahFund’s own scholarship(s).
                          </div>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <Button type="submit" size="lg">
                        Donate
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Scholarship */}
            <TabsContent value="scholarship">
              <Card>
                <CardHeader>
                  <CardTitle>Start a Scholarship</CardTitle>
                  <CardDescription>
                    Minimum scholarship amount is <span className="font-semibold text-foreground">$1,000</span>. Create as an
                    individual or an organization.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleScholarshipSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label>Start as *</Label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setDonorType("individual")}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            donorType === "individual" ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"
                          }`}
                        >
                          <div className="font-semibold text-foreground">Individual</div>
                          <div className="text-sm text-muted-foreground leading-relaxed mt-1">
                            Create a scholarship in your name.
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDonorType("organization")}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            donorType === "organization" ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"
                          }`}
                        >
                          <div className="font-semibold text-foreground">Organization</div>
                          <div className="text-sm text-muted-foreground leading-relaxed mt-1">
                            Create a scholarship as a masjid, nonprofit, or group.
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Scholarship Category */}
                    <div className="space-y-2">
                      <Label htmlFor="category">Scholarship Category *</Label>
                      <select
                        id="category"
                        required
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border p-2 rounded w-full"
                      >
                        <option value="ummahfund">UmmahFund</option>
                        <option value="general">General</option>
                        <option value="hifdh">Hifdh</option>
                      </select>
                    </div>

                    {/* Scholarship Title */}
                    <div className="space-y-2">
                      <Label htmlFor="scholarshipTitle">Title of the Scholarship *</Label>
                      <Input
                        id="scholarshipTitle"
                        required
                        placeholder="e.g., Hifdh Student Support Scholarship"
                        value={scholarshipTitle}
                        onChange={(e) => setScholarshipTitle(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deadline">Application Deadline *</Label>
                      <Input
                        id="deadline"
                        type="date"
                        required
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="scholarshipDescription">Description of the Scholarship *</Label>
                      <Textarea
                        id="scholarshipDescription"
                        required
                        placeholder="Describe who this scholarship is for, what it supports, and why it exists..."
                        className="min-h-[140px] leading-relaxed"
                        value={scholarshipDescription}
                        onChange={(e) => setScholarshipDescription(e.target.value)}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="scholarshipAmount">Amount (USD) * (min $1,000)</Label>
                        <Input
                          id="scholarshipAmount"
                          type="number"
                          min="1000"
                          step="1"
                          required
                          value={scholarshipAmount}
                          onChange={(e) => setScholarshipAmount(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="numApplications">Number of Applications *</Label>
                        <Input
                          id="numApplications"
                          type="number"
                          min="1"
                          step="1"
                          required
                          placeholder="e.g., 50"
                          value={numApplications}
                          onChange={(e) => setNumApplications(e.target.value)}
                        />
                      </div>
                    </div>

                    {donorType === "organization" && (
                      <Card className="bg-muted/20">
                        <CardHeader>
                          <CardTitle className="text-lg">Organization Info</CardTitle>
                          <CardDescription>Required when creating as an organization</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="orgName">Organization Name *</Label>
                            <Input
                              id="orgName"
                              required
                              placeholder="e.g., Masjid Al-Huda"
                              value={orgName}
                              onChange={(e) => setOrgName(e.target.value)}
                            />
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="orgContactName">Contact Name *</Label>
                              <Input
                                id="orgContactName"
                                required
                                placeholder="Full name"
                                value={orgContactName}
                                onChange={(e) => setOrgContactName(e.target.value)}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="orgEmail">Contact Email *</Label>
                              <Input
                                id="orgEmail"
                                type="email"
                                required
                                placeholder="contact@example.org"
                                value={orgEmail}
                                onChange={(e) => setOrgEmail(e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="orgWebsite">Website (optional)</Label>
                            <Input
                              id="orgWebsite"
                              placeholder="https://..."
                              value={orgWebsite}
                              onChange={(e) => setOrgWebsite(e.target.value)}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    <div className="flex items-center justify-end gap-3">
                      <Button type="submit" size="lg">
                        Create Scholarship
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="pt-2">
            <Button variant="outline" asChild>
              <Link href="/donor/dashboard">Go to Donor Dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}