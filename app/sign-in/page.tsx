"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lock, Mail, LogIn } from "lucide-react"

export default function SignInPage() {
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    // 🔧 connect API later
    setTimeout(() => {
      setLoading(false)
      alert("Signed in successfully")
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white">
      <Header />

      <main className="flex-grow pt-0 pb-20">
        <div className="container mx-auto px-4 max-w-md">
          <div className="rounded-[36px] bg-white shadow-2xl border p-10">
            <div className="mb-8 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100">
                <Lock className="h-7 w-7 text-orange-500" />
              </div>
              <h1 className="text-3xl font-extrabold text-slate-800">
                Welcome Back
              </h1>
              <p className="text-slate-600">
                Sign in to continue to Liaison Bank
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="h-12 pl-12 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="password"
                    required
                    placeholder="Enter your password"
                    className="h-12 pl-12 rounded-xl"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500 text-white font-bold flex items-center justify-center gap-2"
              >
                {loading ? "Signing in..." : "Sign In"}
                <LogIn className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Don’t have an account?{" "}
              <Link href="/sign-up" className="text-orange-500 font-semibold">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
