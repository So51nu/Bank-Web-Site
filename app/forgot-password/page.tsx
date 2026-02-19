"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, ArrowLeft, Sparkles, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return

    setLoading(true)

    // Simulate sending reset email
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-[36px] bg-white shadow-2xl border border-slate-100 p-8 md:p-10"
          >
            {/* Back to Sign In */}
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium mb-6 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Sign In
            </Link>

            {/* Header */}
            <div className="mb-8 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-400 shadow-lg">
                {submitted ? (
                  <CheckCircle className="h-8 w-8 text-white" />
                ) : (
                  <Mail className="h-8 w-8 text-white" />
                )}
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">
                  {submitted ? "Check Your Email" : "Forgot Password?"}
                </h1>
                <p className="mt-3 text-slate-600 max-w-sm mx-auto">
                  {submitted
                    ? "We’ve sent a password reset link to your email address."
                    : "No worries! Enter your email and we’ll send you a link to reset your password."}
                </p>
              </div>
            </div>

            {/* Success State */}
            {submitted ? (
              <div className="text-center space-y-6 py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100"
                >
                  <CheckCircle className="h-14 w-14 text-green-600" />
                </motion.div>
                <div className="space-y-3">
                  <p className="text-lg font-medium text-slate-800">
                    Password reset link sent!
                  </p>
                  <p className="text-slate-600">
                    If <span className="font-semibold">{email}</span> is registered, you’ll receive an email shortly.
                  </p>
                  <p className="text-sm text-slate-500">
                    Didn’t receive it? Check your spam folder or try again.
                  </p>
                </div>
                <Button
                  asChild
                  className="h-14 px-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-lg shadow-xl"
                >
                  <Link href="/sign-in">
                    Return to Sign In
                  </Link>
                </Button>
              </div>
            ) : (
              /* Form State */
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="h-12 pl-12 rounded-xl border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full h-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-lg shadow-xl transition-all disabled:opacity-70"
                >
                  {loading ? "Sending Link..." : "Send Reset Link"}
                </Button>
              </form>
            )}

            {/* Additional Links */}
            {!submitted && (
              <div className="mt-8 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  Remember your password?{" "}
                  <Link href="/sign-in" className="text-orange-600 font-bold hover:underline">
                    Sign In
                  </Link>
                </p>
                <p className="text-sm text-slate-500">
                  New here?{" "}
                  <Link href="/sign-up" className="text-orange-600 font-bold hover:underline">
                    Create an account
                  </Link>
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}