"use client"

import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 flex items-center justify-center rounded bg-orange-500 font-bold">LB</div>
              <span className="text-xl font-bold">Liaison Bank</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Your trusted partner in licensing and liaisoning services. Streamlining your business journey with expert
              guidance.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <button
                  key={i}
                  className="h-10 w-10 flex items-center justify-center rounded bg-white/10 hover:bg-orange-500 transition-all"
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400">
              <li>
                <Link href="/about" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> About Us
                </Link>
              </li>
              <li>
                <Link href="/ourteam" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Our Team
                </Link>
              </li>
              <li>
                <Link href="/carrior" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Careers
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> News
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li>
                <Link href="/residential" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Residential
                </Link>
              </li>
              <li>
                <Link href="/industrial" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Industrial
                </Link>
              </li>
              <li>
                <Link href="/healthcare" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Healthcare
                </Link>
              </li>
              <li>
                <Link href="/hospitality" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Hospitality
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li>
                <Link href="/faq" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Privacy Policy
                </Link>
              </li>
               <li>
                <Link href="/terms-of-service" className="hover:text-orange-400 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2026 Liaison Bank. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
            
          </div>
        </div>
      </div>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 h-12 w-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition-colors z-50"
      >
        <ArrowUp className="h-6 w-6" />
      </button>
    </footer>
  )
}
