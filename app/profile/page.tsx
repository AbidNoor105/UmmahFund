"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

type User = {
  id: string
  username: string
  password: string
  about?: string
  scholarships_applied?: string[]
  scholarships_created?: string[]
  role: "student" | "donor"
}

export default function ProfilePage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"student" | "donor">("student")
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null)
  const [error, setError] = useState("")
  const [isSignUp, setIsSignUp] = useState(false) // toggle signup

  // Load logged-in user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser")
    if (savedUser) setLoggedInUser(JSON.parse(savedUser))
  }, [])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    // Try student first
    let { data: student } = await supabase
      .from("student_account")
      .select("*")
      .eq("username", username)
      .eq("password", password)
      .single()

    if (student) {
      setLoggedInUser({ ...student, role: "student" })
      localStorage.setItem("loggedInUser", JSON.stringify({ ...student, role: "student" }))
      return
    }

    // Then donor
    let { data: donor } = await supabase
      .from("donor_account")
      .select("*")
      .eq("username", username)
      .eq("password", password)
      .single()

    if (donor) {
      setLoggedInUser({ ...donor, role: "donor" })
      localStorage.setItem("loggedInUser", JSON.stringify({ ...donor, role: "donor" }))
      return
    }

    setError("Invalid username or password")
  }

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    // Check if username already exists
    const { data: existingUser } = await supabase
      .from(role === "student" ? "student_account" : "donor_account")
      .select("*")
      .eq("username", username)
      .single()

    if (existingUser) {
      setError("Username already exists")
      return
    }

    // Insert new user
    const { data: newUser, error: insertError } = await supabase
      .from(role === "student" ? "student_account" : "donor_account")
      .insert([{ username, password }])
      .select()
      .single()

    if (insertError || !newUser) {
      setError("Failed to create account")
      return
    }

    // Automatically log in after sign up
    setLoggedInUser({ ...newUser, role })
    localStorage.setItem("loggedInUser", JSON.stringify({ ...newUser, role }))
  }

  function handleLogout() {
    setLoggedInUser(null)
    localStorage.removeItem("loggedInUser")
  }

  return (
    <>
      <Header />
      <div className="container mx-auto mt-10 px-4">
        {!loggedInUser && (
          <div className="max-w-md mx-auto bg-white shadow-md p-6 rounded-lg flex flex-col gap-4">
            {isSignUp ? (
              <form onSubmit={handleSignUp} className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-center">Sign Up</h2>
                {error && <p className="text-red-500 text-center">{error}</p>}

                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />

                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as "student" | "donor")}
                  className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="student">Student</option>
                  <option value="donor">Donor</option>
                </select>

                <button
                  type="submit"
                  className="bg-primary text-white p-2 rounded hover:bg-primary/90 transition"
                >
                  Sign Up
                </button>

                <p className="text-sm text-center">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-primary underline"
                    onClick={() => setIsSignUp(false)}
                  >
                    Log In
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-center">Log In</h2>
                {error && <p className="text-red-500 text-center">{error}</p>}

                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary text-white p-2 rounded hover:bg-primary/90 transition"
                >
                  Log In
                </button>

                <p className="text-sm text-center">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="text-primary underline"
                    onClick={() => setIsSignUp(true)}
                  >
                    Sign Up
                  </button>
                </p>
              </form>
            )}
          </div>
        )}

        {loggedInUser && (
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            {/* User Info */}
            <div className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-3xl font-bold">{loggedInUser.username}</h2>
              {loggedInUser.about && <p className="mt-2 text-gray-700">{loggedInUser.about}</p>}
            </div>

            {/* Scholarships */}
            {loggedInUser.role === "student" ? (
              <div className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-2xl font-semibold mb-4">Scholarships Applied To</h3>
                {!loggedInUser.scholarships_applied ||
                loggedInUser.scholarships_applied.length === 0 ? (
                  <p className="text-gray-500">You haven't applied to any scholarships yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {loggedInUser.scholarships_applied.map((sch, idx) => (
                      <li key={idx} className="border p-3 rounded hover:bg-gray-50 transition">
                        {sch}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <div className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-2xl font-semibold mb-4">Scholarships Created</h3>
                {!loggedInUser.scholarships_created ||
                loggedInUser.scholarships_created.length === 0 ? (
                  <p className="text-gray-500">You haven't created any scholarships yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {loggedInUser.scholarships_created.map((sch, idx) => (
                      <li key={idx} className="border p-3 rounded hover:bg-gray-50 transition">
                        {sch}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition self-start"
            >
              Log Out
            </button>
          </div>
        )}
      </div>
    </>
  )
}
