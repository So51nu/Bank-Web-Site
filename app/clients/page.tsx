// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Factory, Globe, HeartPulse, Hotel, Building2, Cpu, Users, Trophy, Zap } from "lucide-react"

// const clients = [
//   { name: "TechCorp Industries", icon: Factory },
//   { name: "Global Ventures", icon: Globe },
//   { name: "MediHealth Systems", icon: HeartPulse },
//   { name: "Prestige Hotels", icon: Hotel },
//   { name: "Urban Developers", icon: Building2 },
//   { name: "Elite Manufacturing", icon: Cpu },
// ]

// const stats = [
//   { title: "Industry Expertise", desc: "Specialized knowledge across multiple sectors", icon: Building2 },
//   { title: "Dedicated Team", desc: "Expert professionals committed to your success", icon: Users },
//   { title: "Proven Track Record", desc: "Hundreds of successful license acquisitions", icon: Trophy },
//   { title: "Fast Processing", desc: "Streamlined process for quick turnaround", icon: Zap },
// ]

// export default function ClientsPage() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-grow pt-20">
//         <section className="py-24 bg-white">
//           <div className="container mx-auto px-4 text-center mb-16 space-y-4">
//             <h2 className="text-6xl font-extrabold text-slate-800">
//               Our <span className="text-orange-500">Clients</span>
//             </h2>
//             <p className="text-slate-500 text-lg">Trusted by leading businesses across various industries</p>
//           </div>

//           <div className="container mx-auto px-4 mb-32">
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//               {clients.map((client, i) => (
//                 <div
//                   key={i}
//                   className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-2xl hover:border-orange-200 transition-all text-center space-y-4 cursor-pointer"
//                 >
//                   <div className="mx-auto h-14 w-14 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
//                     <client.icon className="h-8 w-8 text-slate-400 group-hover:text-orange-500" />
//                   </div>
//                   <p className="font-semibold text-slate-700 group-hover:text-orange-600 transition-colors">
//                     {client.name}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="bg-slate-50 py-24">
//             <div className="container mx-auto px-4">
//               <div className="grid md:grid-cols-4 gap-8">
//                 {stats.map((stat, i) => (
//                   <div
//                     key={i}
//                     className="bg-white p-8 rounded-[40px] shadow-xl hover:translate-y-[-10px] transition-transform group text-center space-y-6"
//                   >
//                     <div className="mx-auto h-16 w-16 rounded-full bg-orange-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
//                       <stat.icon className="h-8 w-8 text-white" />
//                     </div>
//                     <div className="space-y-2">
//                       <h4 className="text-xl font-bold text-slate-800">{stat.title}</h4>
//                       <p className="text-slate-500 leading-relaxed">{stat.desc}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }


// "use client"

// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import {
//   Factory,
//   Globe,
//   HeartPulse,
//   Hotel,
//   Building2,
//   Cpu,
//   Users,
//   Trophy,
//   Zap,
//   Sparkles,
// } from "lucide-react"

// const clients = [
//   { name: "TechCorp Industries", icon: Factory, color: "from-orange-400 to-amber-400" },
//   { name: "Global Ventures", icon: Globe, color: "from-amber-400 to-yellow-400" },
//   { name: "MediHealth Systems", icon: HeartPulse, color: "from-rose-400 to-orange-400" },
//   { name: "Prestige Hotels", icon: Hotel, color: "from-orange-500 to-red-400" },
//   { name: "Urban Developers", icon: Building2, color: "from-amber-500 to-orange-500" },
//   { name: "Elite Manufacturing", icon: Cpu, color: "from-yellow-400 to-amber-400" },
// ]

// const stats = [
//   {
//     title: "Industry Expertise",
//     desc: "Specialized knowledge across multiple sectors",
//     icon: Building2,
//     color: "from-orange-500 to-amber-400",
//   },
//   {
//     title: "Dedicated Team",
//     desc: "Expert professionals committed to your success",
//     icon: Users,
//     color: "from-amber-400 to-yellow-400",
//   },
//   {
//     title: "Proven Track Record",
//     desc: "Hundreds of successful license acquisitions",
//     icon: Trophy,
//     color: "from-orange-400 to-red-400",
//   },
//   {
//     title: "Fast Processing",
//     desc: "Streamlined process for quick turnaround",
//     icon: Zap,
//     color: "from-yellow-400 to-orange-400",
//   },
// ]

// export default function ClientsPage() {
//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
//       <Header />

//       <main className="flex-grow pt-24">

//         {/* ================= HERO ================= */}
//         <section className="relative py-28 overflow-hidden text-center">
//           {/* floating blobs */}
//           <div className="absolute -top-20 -left-20 h-80 w-80 bg-orange-400/30 rounded-full blur-3xl animate-pulse" />
//           <div className="absolute top-40 -right-20 h-80 w-80 bg-amber-400/30 rounded-full blur-3xl animate-pulse" />

//           <div className="container mx-auto px-4 relative z-10 space-y-6">
//             <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider">
//               <Sparkles className="h-4 w-4" />
//               OUR CLIENTS
//             </span>

//             <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800">
//               Trusted by <br />
//               <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
//                 Leading Businesses
//               </span>
//             </h1>

//             <p className="text-lg text-slate-600 max-w-2xl mx-auto">
//               We proudly partner with organizations across industries, delivering
//               reliable licensing and compliance solutions.
//             </p>
//           </div>
//         </section>

//         {/* ================= CLIENT LOGOS ================= */}
//         <section className="py-24">
//           <div className="container mx-auto px-4">
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
//               {clients.map((client, i) => (
//                 <div
//                   key={i}
//                   className="group relative p-8 rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-3 cursor-pointer"
//                 >
//                   <div
//                     className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-10 transition`}
//                   />

//                   <div className="relative z-10 space-y-4 text-center">
//                     <div
//                       className={`mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br ${client.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
//                     >
//                       <client.icon className="h-8 w-8 text-white" />
//                     </div>

//                     <p className="font-semibold text-slate-700 group-hover:text-orange-600 transition">
//                       {client.name}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= STATS ================= */}
//         <section className="py-28 bg-white">
//           <div className="container mx-auto px-4">
//             <div className="grid md:grid-cols-4 gap-10">
//               {stats.map((stat, i) => (
//                 <div
//                   key={i}
//                   className="group relative rounded-[40px] p-10 shadow-xl border bg-white hover:-translate-y-4 transition-all"
//                 >
//                   <div
//                     className={`absolute inset-0 rounded-[40px] bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition`}
//                   />

//                   <div className="relative z-10 text-center space-y-6">
//                     <div
//                       className={`mx-auto h-18 w-18 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}
//                     >
//                       <stat.icon className="h-8 w-8 text-white" />
//                     </div>

//                     <h3 className="text-xl font-bold text-slate-800">
//                       {stat.title}
//                     </h3>

//                     <p className="text-slate-600 leading-relaxed">
//                       {stat.desc}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= CTA ================= */}
//         <section className="py-24 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
//           <h2 className="text-4xl font-extrabold mb-6">
//             Want to Join Our Client Network?
//           </h2>
//           <p className="text-lg mb-8 max-w-2xl mx-auto">
//             Partner with Liaison Bank and experience compliance, licensing,
//             and approvals done the right way.
//           </p>

//           <a
//             href="/contact"
//             className="inline-flex items-center justify-center h-14 px-10 bg-white text-slate-900 font-bold rounded-full shadow-xl hover:scale-105 transition"
//           >
//             Become Our Client
//           </a>
//         </section>

//       </main>

//       <Footer />
//     </div>
//   )
// }

"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  Factory,
  Globe,
  HeartPulse,
  Hotel,
  Building2,
  Cpu,
  Users,
  Trophy,
  Zap,
  Sparkles,
} from "lucide-react"
import { motion } from "framer-motion"

const clients = [
  { name: "TechCorp Industries", icon: Factory, color: "from-orange-400 to-amber-400" },
  { name: "Global Ventures", icon: Globe, color: "from-amber-400 to-yellow-400" },
  { name: "MediHealth Systems", icon: HeartPulse, color: "from-rose-400 to-orange-400" },
  { name: "Prestige Hotels", icon: Hotel, color: "from-orange-500 to-red-400" },
  { name: "Urban Developers", icon: Building2, color: "from-amber-500 to-orange-500" },
  { name: "Elite Manufacturing", icon: Cpu, color: "from-yellow-400 to-amber-400" },
]

const stats = [
  {
    title: "Industry Expertise",
    desc: "Specialized knowledge across multiple sectors",
    icon: Building2,
    color: "from-orange-500 to-amber-400",
  },
  {
    title: "Dedicated Team",
    desc: "Expert professionals committed to your success",
    icon: Users,
    color: "from-amber-400 to-yellow-400",
  },
  {
    title: "Proven Track Record",
    desc: "Hundreds of successful license acquisitions",
    icon: Trophy,
    color: "from-orange-400 to-red-400",
  },
  {
    title: "Fast Processing",
    desc: "Streamlined process for quick turnaround",
    icon: Zap,
    color: "from-yellow-400 to-orange-400",
  },
]

// Fixed animation variants with proper easing types
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const, // Fixed: use 'as const' or proper easing
    },
  },
}

const cardVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
}

export default function ClientsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow pt-0">
        {/* ================= HERO ================= */}
        <section className="relative py-28 overflow-hidden text-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 h-80 w-80 bg-orange-400/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-40 -right-20 h-80 w-80 bg-amber-400/30 rounded-full blur-3xl"
          />

          <div className="container mx-auto px-4 relative z-10 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider"
            >
              <Sparkles className="h-4 w-4" />
              OUR CLIENTS
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-5xl md:text-7xl font-extrabold text-slate-800"
            >
              Trusted by <br />
              <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                Leading Businesses
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
              className="text-lg text-slate-600 max-w-2xl mx-auto"
            >
              We proudly partner with organizations across industries, delivering
              reliable licensing and compliance solutions.
            </motion.p>
          </div>
        </section>

        {/* ================= CLIENT LOGOS ================= */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
            >
              {clients.map((client, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{
                    scale: 1.12,
                    y: -12,
                    transition: { duration: 0.4, ease: "easeOut" },
                  }}
                  className="group relative p-8 rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all cursor-pointer"
                >
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-10 transition duration-500`}
                  />

                  <div className="relative z-10 space-y-4 text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={`mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br ${client.color} flex items-center justify-center shadow-lg`}
                    >
                      <client.icon className="h-8 w-8 text-white" />
                    </motion.div>

                    <motion.p
                      whileHover={{ scale: 1.1 }}
                      className="font-semibold text-slate-700 group-hover:text-orange-600 transition"
                    >
                      {client.name}
                    </motion.p>
                  </div>

                  <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="py-28 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid md:grid-cols-4 gap-10"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.08,
                    y: -15,
                    transition: { duration: 0.4, ease: "easeOut" },
                  }}
                  className="group relative rounded-[40px] p-10 shadow-xl border bg-white transition-all"
                >
                  <div
                    className={`absolute inset-0 rounded-[40px] bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition duration-500`}
                  />

                  <div className="relative z-10 text-center space-y-6">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className={`mx-auto h-18 w-18 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-xl`}
                    >
                      <stat.icon className="h-8 w-8 text-white" />
                    </motion.div>

                    <h3 className="text-xl font-bold text-slate-800">
                      {stat.title}
                    </h3>

                    <p className="text-slate-600 leading-relaxed">
                      {stat.desc}
                    </p>
                  </div>

                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-300 to-amber-300 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700 -z-10" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="py-24 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl font-extrabold mb-6"
          >
            Want to Join Our Client Network?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="text-lg mb-8 max-w-2xl mx-auto"
          >
            Partner with Liaison Bank and experience compliance, licensing,
            and approvals done the right way.
          </motion.p>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ ease: "easeOut" }}
            className="inline-flex items-center justify-center h-14 px-10 bg-white text-slate-900 font-bold rounded-full shadow-xl transition"
          >
            Become Our Client
          </motion.a>
        </section>
      </main>

      <Footer />
    </div>
  )
}