// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { UserPlus, Mail, Lock, User } from "lucide-react"

// export default function SignUpPage() {
//   const [loading, setLoading] = useState(false)

//   function handleSubmit(e: React.FormEvent) {
//     e.preventDefault()
//     setLoading(true)

//     // 🔧 connect API later
//     setTimeout(() => {
//       setLoading(false)
//       alert("Account created successfully")
//     }, 1000)
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white">
//       <Header />

//       <main className="flex-grow pt-0 pb-20">
//         <div className="container mx-auto px-4 max-w-lg">
//           <div className="rounded-[36px] bg-white shadow-2xl border p-10">
//             <div className="mb-8 text-center space-y-3">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100">
//                 <UserPlus className="h-7 w-7 text-orange-500" />
//               </div>
//               <h1 className="text-3xl font-extrabold text-slate-800">
//                 Create Account
//               </h1>
//               <p className="text-slate-600">
//                 Join Liaison Bank today
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block mb-2 font-semibold text-slate-700">
//                   Full Name
//                 </label>
//                 <div className="relative">
//                   <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
//                   <Input
//                     required
//                     placeholder="Enter your name"
//                     className="h-12 pl-12 rounded-xl"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block mb-2 font-semibold text-slate-700">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
//                   <Input
//                     type="email"
//                     required
//                     placeholder="Enter your email"
//                     className="h-12 pl-12 rounded-xl"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block mb-2 font-semibold text-slate-700">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <Lock className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
//                   <Input
//                     type="password"
//                     required
//                     placeholder="Create a password"
//                     className="h-12 pl-12 rounded-xl"
//                   />
//                 </div>
//               </div>

//               <Button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full h-14 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500 text-white font-bold"
//               >
//                 {loading ? "Creating account..." : "Sign Up"}
//               </Button>
//             </form>

//             <p className="mt-6 text-center text-sm text-slate-600">
//               Already have an account?{" "}
//               <Link href="/sign-in" className="text-orange-500 font-semibold">
//                 Sign In
//               </Link>
//             </p>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   )
// }


"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  UserPlus, 
  Mail, 
  Lock, 
  User, 
  Facebook, 
  Chrome, 
  Github,
  Instagram 
} from "lucide-react"
import { motion } from "framer-motion"  // ← Fixed: Added missing import

export default function SignUpPage() {
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    // 🔧 Connect real backend API later
    setTimeout(() => {
      setLoading(false)
      alert("Account created successfully! 🎉")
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
            {/* Header */}
            <div className="mb-8 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-400 shadow-lg">
                <UserPlus className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">
                  Create Account
                </h1>
                <p className="mt-2 text-slate-600">
                  Join Liaison Bank and get started today
                </p>
              </div>
            </div>

            {/* Social Sign Up Buttons */}
            <div className="space-y-3 mb-8">
              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
              >
                <Chrome className="h-5 w-5 mr-3 text-slate-700" />
                Continue with Google
              </Button>

              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
              >
                <Facebook className="h-5 w-5 mr-3 text-blue-600" />
                Continue with Facebook
              </Button>

              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
              >
                <Github className="h-5 w-5 mr-3 text-slate-900" />
                Continue with GitHub
              </Button>

              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
              >
                <Instagram className="h-5 w-5 mr-3 text-pink-600" />
                Continue with Instagram
              </Button>
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-slate-500 font-medium">OR</span>
              </div>
            </div>

            {/* Email Sign Up Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <Input
                    required
                    placeholder="John Doe"
                    className="h-12 pl-12 rounded-xl border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <Input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="h-12 pl-12 rounded-xl border-slate-300 focus:border-orange-500 focus:ring-orange-500"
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
                    minLength={8}
                    placeholder="Create a strong password"
                    className="h-12 pl-12 rounded-xl border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  Minimum 8 characters
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-lg shadow-xl transition-all disabled:opacity-70"
              >
                {loading ? "Creating Account..." : "Sign Up with Email"}
              </Button>
            </form>

            {/* Sign In Link */}
            <p className="mt-8 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link href="/sign-in" className="text-orange-600 font-bold hover:underline">
                Sign In
              </Link>
            </p>

            {/* Forgot Password Link */}
            <p className="mt-3 text-center text-sm text-slate-500">
              <Link href="/forgot-password" className="text-orange-600 hover:underline font-medium">
                Forgot your password?
              </Link>
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}