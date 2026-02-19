// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import { Search, LogIn, Menu, X } from "lucide-react"
// import { Button } from "@/components/ui/button"

// export function Header() {
//   const [open, setOpen] = useState(false)

//   const navItems = [
//     { label: "Home", href: "/" },
//     { label: "About Us", href: "/about" },
//     { label: "Our Clients", href: "/clients" },
//     { label: "Our Expertise", href: "/expertise" },
//     { label: "Process", href: "/process" },
//     { label: "Contact Us", href: "/contact" },
//     { label: "Feedback", href: "/feedback" }

//   ]

//   return (
//     <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
//       <div className="container mx-auto flex h-20 items-center justify-between px-4">
//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-2">
//           <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-yellow-400 font-bold text-white">
//             LB
//           </div>
//           <span className="text-xl font-bold tracking-tight text-slate-800">
//             Liaison <span className="text-orange-500">Bank</span>
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
//           {navItems.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               className="hover:text-orange-500 transition-colors"
//             >
//               {item.label}
//             </Link>
//           ))}
//         </nav>

//         {/* Right Actions */}
//         <div className="flex items-center gap-2 md:gap-4">
//           <button className="rounded-full p-2 hover:bg-slate-100 transition-colors">
//             <Search className="h-5 w-5 text-orange-500" />
//           </button>

//           <Button className="hidden md:flex bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white font-semibold rounded-full px-6">
//             <LogIn className="mr-2 h-4 w-4" /> Login
//           </Button>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden rounded-lg p-2 hover:bg-slate-100"
//             onClick={() => setOpen((prev) => !prev)}
//           >
//             {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden border-t bg-white shadow-lg">
//           <nav className="flex flex-col gap-4 p-6 text-sm font-medium">
//             {navItems.map((item) => (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 onClick={() => setOpen(false)}
//                 className="hover:text-orange-500 transition-colors"
//               >
//                 {item.label}
//               </Link>
//             ))}

//             <Button className="mt-4 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white font-semibold rounded-full">
//               <LogIn className="mr-2 h-4 w-4" /> Login
//             </Button>
//           </nav>
//         </div>
//       )}
//     </header>
//   )
// }

"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, LogIn, Menu, X, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [open, setOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Clients", href: "/clients" },
    { label: "Our Expertise", href: "/expertise" },
    { label: "Process", href: "/process" },
    { label: "Contact Us", href: "/contact" },
    { label: "Feedback", href: "/feedback" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-yellow-400 font-bold text-white">
            LB
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            Liaison <span className="text-orange-500">Bank</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-orange-500 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="relative flex items-center gap-2 md:gap-4">
          <button className="rounded-full p-2 hover:bg-slate-100 transition-colors">
            <Search className="h-5 w-5 text-orange-500" />
          </button>

          {/* Desktop Login Dropdown */}
          <div className="hidden md:block relative">
            <Button
              onClick={() => setAuthOpen((p) => !p)}
              className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white font-semibold rounded-full px-6"
            >
              <LogIn className="mr-2 h-4 w-4" /> Login
            </Button>

            {authOpen && (
              <div className="absolute right-0 mt-3 w-44 rounded-2xl border bg-white shadow-xl p-2">
                <Link
                  href="/sign-in"
                  onClick={() => setAuthOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm hover:bg-orange-50"
                >
                  <LogIn className="h-4 w-4 text-orange-500" />
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  onClick={() => setAuthOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm hover:bg-orange-50"
                >
                  <UserPlus className="h-4 w-4 text-orange-500" />
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden rounded-lg p-2 hover:bg-slate-100"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-white shadow-lg">
          <nav className="flex flex-col gap-4 p-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="hover:text-orange-500 transition-colors"
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile Auth */}
            <div className="mt-4 border-t pt-4 flex flex-col gap-3">
              <Link
                href="/sign-in"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 font-semibold text-slate-700"
              >
                <LogIn className="h-4 w-4 text-orange-500" />
                Sign In
              </Link>

              <Link
                href="/sign-up"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 font-semibold text-slate-700"
              >
                <UserPlus className="h-4 w-4 text-orange-500" />
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
