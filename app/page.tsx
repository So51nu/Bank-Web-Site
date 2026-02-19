// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { ArrowRight, ChevronDown } from "lucide-react"

// export default function Home() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-grow">
//         <section className="relative h-[85vh] flex items-center overflow-hidden">
//           {/* Background Gradient Overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-amber-400/90 via-orange-400/80 to-transparent z-10" />
//           <img
//             src="/professional-business-office-background.jpg"
//             alt="Hero Background"
//             className="absolute inset-0 w-full h-full object-cover"
//           />

//           <div className="container mx-auto px-4 relative z-20">
//             <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-left duration-1000">
//               <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white font-medium border border-white/30">
//                 Our new launch is opening soon <ArrowRight className="h-4 w-4" />
//               </div>
//               <p className="text-xl text-white/90 font-medium">Efficient, Reliable, and Hassle-Free Solutions</p>
//               <h1 className="text-6xl md:text-8xl font-extrabold text-white leading-tight">
//                 Streamline Your <br />
//                 <span className="text-yellow-200">License Acquisitions</span>
//               </h1>
//               <p className="text-lg text-white/80 max-w-xl leading-relaxed">
//                 Streamline your journey with expert guidance and secure your business future with our comprehensive
//                 license acquisition services.
//               </p>
//               <div className="flex flex-wrap gap-4 pt-4">
//                 <Button className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg rounded-xl shadow-xl hover:translate-y-[-2px] transition-all uppercase tracking-wider">
//                   Our Expertise <ArrowRight className="ml-2 h-5 w-5" />
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="h-14 px-8 bg-yellow-400 hover:bg-yellow-500 border-none text-slate-800 font-bold text-lg rounded-xl shadow-xl hover:translate-y-[-2px] transition-all uppercase tracking-wider"
//                 >
//                   About Us <ArrowRight className="ml-2 h-5 w-5" />
//                 </Button>
//               </div>
//             </div>
//           </div>

//           <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
//             <ChevronDown className="h-8 w-8 text-white/50" />
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
          
          {/* Background Image */}
          <img
            src="/professional-business-office-background.jpg"
            alt="Hero Background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark Overlay (for readability) */}
          <div className="absolute inset-0 bg-black/40 z-10" />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/80 via-amber-400/60 to-transparent z-20" />

          {/* CONTENT */}
          <div className="relative z-30 container mx-auto px-4">
            <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-left duration-1000">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white font-semibold border border-white/30">
                Our new launch is opening soon
                <ArrowRight className="h-4 w-4" />
              </div>

              <p className="text-xl text-white/90 font-medium">
                Efficient, Reliable, and Hassle-Free Solutions
              </p>

              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
                Streamline Your <br />
                <span className="text-yellow-300">License Acquisitions</span>
              </h1>

              <p className="text-lg text-white/80 max-w-xl leading-relaxed">
                Streamline your journey with expert guidance and secure your
                business future with our comprehensive license acquisition services.
              </p>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-4 pt-6">
                <Link href="/expertise">
                  <Button className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg rounded-xl shadow-xl uppercase tracking-wider">
                    Our Expertise <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link href="/about">
                  <Button
                    variant="outline"
                    className="h-14 px-8 bg-yellow-400 hover:bg-yellow-500 border-none text-slate-900 font-bold text-lg rounded-xl shadow-xl uppercase tracking-wider"
                  >
                    About Us <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* SCROLL INDICATOR */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
            <ChevronDown className="h-8 w-8 text-white/70" />
          </div>
        </section>
      </main>
      {/* ================= BANK TRUST SECTION (Before Footer) ================= */}
<section className="py-24 bg-slate-50">
  <div className="container mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">

    {/* LEFT CONTENT */}
    <div>
      <h2 className="text-4xl font-extrabold text-slate-800 mb-6">
        Why Choose <span className="text-orange-500">Liaison Bank</span>?
      </h2>

      <p className="text-slate-600 mb-8 text-lg">
        We are not just a service provider — we are your long-term banking and
        licensing partner, ensuring compliance, speed, and transparency at
        every step.
      </p>

      <ul className="space-y-4 text-slate-700">
        <li className="flex gap-3">
          <span className="text-orange-500 font-bold">✔</span>
          Government-compliant & trusted processes
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500 font-bold">✔</span>
          Dedicated relationship managers
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500 font-bold">✔</span>
          End-to-end documentation & approvals
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500 font-bold">✔</span>
          Faster turnaround with complete transparency
        </li>
      </ul>
    </div>

    {/* RIGHT CARD */}
    <div className="bg-white rounded-3xl p-10 shadow-2xl">
      <h3 className="text-2xl font-bold text-slate-800 mb-6">
        Our Banking Impact
      </h3>

      <div className="grid grid-cols-2 gap-8 text-center">
        <div>
          <p className="text-4xl font-extrabold text-orange-500">10K+</p>
          <p className="text-slate-600">Licenses Processed</p>
        </div>

        <div>
          <p className="text-4xl font-extrabold text-orange-500">99%</p>
          <p className="text-slate-600">Client Satisfaction</p>
        </div>

        <div>
          <p className="text-4xl font-extrabold text-orange-500">15+</p>
          <p className="text-slate-600">Years of Experience</p>
        </div>

        <div>
          <p className="text-4xl font-extrabold text-orange-500">500+</p>
          <p className="text-slate-600">Corporate Clients</p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ================= CTA SECTION ================= */}
{/* <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
  <h2 className="text-4xl font-extrabold mb-6">
    Ready to Start Your Banking Journey?
  </h2>
  <p className="text-lg mb-8">
    Get expert guidance for licensing, compliance, and approvals — all under
    one trusted partner.
  </p>

  <a
    href="/contact"
    className="inline-flex items-center justify-center h-14 px-10 bg-white text-slate-900 font-bold rounded-xl shadow-xl hover:scale-105 transition"
  >
    Contact Liaison Bank
  </a>
</section> */}
{/* ================= ABOUT BANK ================= */}
<section className="py-24 bg-white">
  <div className="container mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
    
    <div>
      <h2 className="text-4xl font-extrabold text-slate-800 mb-6">
        About <span className="text-orange-500">Liaison Bank</span>
      </h2>
      <p className="text-slate-600 text-lg mb-6 leading-relaxed">
        Liaison Bank is a trusted name in licensing, approvals, and regulatory
        compliance. We work closely with businesses to simplify complex
        government processes and ensure seamless approvals.
      </p>
      <p className="text-slate-600 text-lg leading-relaxed">
        Our focus is on transparency, efficiency, and long-term partnerships —
        helping businesses grow without compliance worries.
      </p>
    </div>

    <div className="bg-slate-50 rounded-3xl p-10 shadow-xl">
      <h3 className="text-2xl font-bold text-slate-800 mb-6">
        Our Core Values
      </h3>
      <ul className="space-y-4 text-slate-700">
        <li>✔ Trust & Transparency</li>
        <li>✔ Compliance-first Approach</li>
        <li>✔ Client-centric Services</li>
        <li>✔ Fast & Reliable Execution</li>
      </ul>
    </div>
  </div>
</section>
{/* ================= HOW WE WORK ================= */}
<section className="py-24 bg-slate-50">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-extrabold text-center text-slate-800 mb-16">
      How We Work
    </h2>

    <div className="grid md:grid-cols-4 gap-8">
      {[
        { title: "Consultation", desc: "Understand your business requirements" },
        { title: "Documentation", desc: "Prepare & verify required documents" },
        { title: "Submission", desc: "Submit applications to authorities" },
        { title: "Approval", desc: "Track & deliver final approvals" },
      ].map((step, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition"
        >
          <div className="text-4xl font-extrabold text-orange-500 mb-4">
            {i + 1}
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            {step.title}
          </h3>
          <p className="text-slate-600">{step.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>
{/* ================= WHY CHOOSE US ================= */}
<section className="py-24 bg-white">
  <div className="container mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
    
    <div>
      <h2 className="text-4xl font-extrabold text-slate-800 mb-6">
        Why Choose Our Bank?
      </h2>
      <p className="text-slate-600 text-lg mb-8">
        We combine regulatory expertise with banking-grade service standards
        to deliver reliable and compliant solutions.
      </p>

      <ul className="space-y-4 text-slate-700">
        <li>✔ Government-approved processes</li>
        <li>✔ Dedicated relationship managers</li>
        <li>✔ End-to-end compliance support</li>
        <li>✔ Transparent timelines & pricing</li>
      </ul>
    </div>

    <div className="bg-gradient-to-br from-orange-500 to-amber-400 text-white rounded-3xl p-10 shadow-2xl">
      <h3 className="text-2xl font-bold mb-6">
        Banking Impact
      </h3>
      <div className="grid grid-cols-2 gap-8 text-center">
        <div>
          <p className="text-4xl font-extrabold">10K+</p>
          <p>Licenses Processed</p>
        </div>
        <div>
          <p className="text-4xl font-extrabold">99%</p>
          <p>Client Satisfaction</p>
        </div>
        <div>
          <p className="text-4xl font-extrabold">15+</p>
          <p>Years Experience</p>
        </div>
        <div>
          <p className="text-4xl font-extrabold">500+</p>
          <p>Corporate Clients</p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* ================= FINAL CTA ================= */}
<section className="py-20 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
  <h2 className="text-4xl font-extrabold mb-6">
    Start Your Banking & Licensing Journey Today
  </h2>
  <p className="text-lg mb-8">
    Partner with Liaison Bank for seamless approvals and compliance success.
  </p>

  <a
    href="/contact"
    className="inline-flex items-center justify-center h-14 px-10 bg-white text-slate-900 font-bold rounded-xl shadow-xl hover:scale-105 transition"
  >
    Contact Liaison Bank
  </a>
</section>

      <Footer />
    </div>
  )
}
