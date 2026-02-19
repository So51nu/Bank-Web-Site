// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { Layers } from "lucide-react"

// export default function AboutPage() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-grow pt-20">
//         <section className="py-20 bg-slate-50 relative overflow-hidden">
//           <div className="container mx-auto px-4">
//             <div className="grid md:grid-cols-2 gap-16 items-center">
//               <div className="relative">
//                 <div className="grid grid-cols-2 gap-4">
//                   <img src="/business-team-meeting.png" className="rounded-2xl shadow-2xl translate-y-8" alt="Team" />
//                   <div className="space-y-4">
//                     <img src="/professional-office-workspace.png" className="rounded-2xl shadow-xl" alt="Office" />
//                     <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-8 rounded-2xl flex items-center justify-center shadow-xl">
//                       <Layers className="h-20 w-20 text-white" />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-8">
//                 <div className="space-y-2">
//                   <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">
//                     Welcome to, Liaison Bank
//                   </span>
//                   <h2 className="text-5xl font-bold text-slate-800 leading-tight">
//                     Your Partner in Licensing and Liaisoning
//                   </h2>
//                 </div>
//                 <p className="text-slate-600 text-lg leading-relaxed">
//                   We take care of the intricacies and uncertainties, allowing you to redirect your energy towards your
//                   core priorities and business objectives. This ensures a smoother and more efficient experience,
//                   providing you with the peace of mind to concentrate on what matters most to your success.
//                 </p>
//                 <div className="border-l-4 border-orange-500 pl-6 py-2 italic text-xl text-slate-700 font-medium">
//                   "It's not about waiting for things to fall into place, it's about what you make of yourself."
//                 </div>
//                 <div className="flex items-center gap-4">
//                   <div className="h-14 w-14 rounded-full bg-orange-500 flex items-center justify-center font-bold text-white text-xl shadow-lg">
//                     DB
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-slate-800">Deva Biradar</h4>
//                     <p className="text-sm text-slate-500">CEO, Liaison Bank</p>
//                   </div>
//                 </div>
//                 <Button className="h-14 px-10 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-bold rounded-xl shadow-lg uppercase">
//                   CEO'S DESK
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }

"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  Layers,
  ShieldCheck,
  Users,
  Target,
  Sparkles,
  ArrowRight,
} from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow pt-0">

        {/* ================= HERO ABOUT ================= */}
        <section className="relative py-28 overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute -top-20 -left-20 h-72 w-72 bg-orange-400/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 -right-20 h-72 w-72 bg-amber-400/30 rounded-full blur-3xl animate-pulse" />

          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center relative z-10">
            
            {/* LEFT */}
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider">
                <Sparkles className="h-4 w-4" />
                ABOUT LIAISON BANK
              </span>

              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 leading-tight">
                Building Trust in <br />
                <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                  Licensing & Compliance
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                Liaison Bank empowers businesses by simplifying regulatory
                approvals, licensing, and compliance with banking-grade
                transparency and speed.
              </p>

              <Button className="h-14 px-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 hover:scale-105 transition font-bold text-white shadow-xl">
                Explore Our Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white p-6 shadow-2xl hover:-translate-y-2 transition">
                  <ShieldCheck className="h-12 w-12 text-orange-500 mb-4" />
                  <h4 className="font-bold text-slate-800">Compliance First</h4>
                </div>

                <div className="rounded-3xl bg-white p-6 shadow-2xl hover:-translate-y-2 transition delay-75">
                  <Users className="h-12 w-12 text-amber-500 mb-4" />
                  <h4 className="font-bold text-slate-800">Client Centric</h4>
                </div>

                <div className="rounded-3xl bg-white p-6 shadow-2xl hover:-translate-y-2 transition delay-150">
                  <Target className="h-12 w-12 text-orange-500 mb-4" />
                  <h4 className="font-bold text-slate-800">Result Driven</h4>
                </div>

                <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 p-6 shadow-2xl text-white flex items-center justify-center animate-float">
                  <Layers className="h-14 w-14" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MISSION / VISION ================= */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Our Mission",
                desc: "To simplify compliance and licensing through transparent and reliable solutions.",
                color: "from-orange-400 to-orange-500",
              },
              {
                title: "Our Vision",
                desc: "To become India’s most trusted compliance & liaison partner.",
                color: "from-amber-400 to-amber-500",
              },
              {
                title: "Our Promise",
                desc: "Speed, integrity, and long-term partnerships with our clients.",
                color: "from-orange-500 to-amber-400",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group rounded-3xl p-8 shadow-xl border hover:shadow-2xl transition bg-white"
              >
                <div
                  className={`h-12 w-12 rounded-xl bg-gradient-to-r ${item.color} mb-6`}
                />
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CEO DESK ================= */}
        <section className="py-24 bg-gradient-to-r from-orange-500 to-amber-400 text-white">
          <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
            <div className="mx-auto h-20 w-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
              DB
            </div>

            <blockquote className="text-2xl font-medium italic leading-relaxed">
              “It’s not about waiting for things to fall into place,
              it’s about what you make of yourself.”
            </blockquote>

            <div>
              <p className="font-bold text-lg">Deva Biradar</p>
              <p className="text-white/80">CEO, Liaison Bank</p>
            </div>
          </div>
        </section>

        {/* ================= TRUST STATS ================= */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10K+", label: "Licenses Processed" },
              { value: "500+", label: "Corporate Clients" },
              { value: "15+", label: "Years Experience" },
              { value: "99%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white p-8 shadow-xl hover:scale-105 transition"
              >
                <p className="text-4xl font-extrabold text-orange-500 mb-2">
                  {stat.value}
                </p>
                <p className="text-slate-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
