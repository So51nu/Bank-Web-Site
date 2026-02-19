// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { ArrowRight } from "lucide-react"

// const expertiseCards = [
//   {
//     title: "Residential",
//     desc: "Comprehensive residential licensing solutions for property developers and homeowners.",
//     query: "modern residential apartment building",
//   },
//   {
//     title: "Garment Manufacturing Units & Other Industrial Units",
//     desc: "Expert guidance for manufacturing and industrial licensing compliance.",
//     query: "garment factory textile manufacturing",
//   },
//   {
//     title: "Hospitals & Nursing Homes",
//     desc: "Specialized healthcare licensing and regulatory compliance services.",
//     query: "modern hospital medical facility",
//   },
//   {
//     title: "Hospitality",
//     desc: "Complete hospitality sector licensing and permit management.",
//     query: "luxury hotel lobby interior",
//   },
// ]

// export default function ExpertisePage() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-grow pt-20">
//         <section className="py-24">
//           <div className="container mx-auto px-4 mb-16 space-y-6 max-w-4xl">
//             <h2 className="text-6xl font-extrabold text-orange-500">Our Expertise</h2>
//             <p className="text-xl text-slate-600 leading-relaxed">
//               We bring our expertise to multiple sectors and create customised solutions for diverse set of business
//               needs.
//             </p>
//             <Button className="h-14 px-8 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-xl flex items-center gap-2">
//               View Details <ArrowRight className="h-5 w-5" />
//             </Button>
//           </div>

//           <div className="container mx-auto px-4">
//             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//               {expertiseCards.map((card, i) => (
//                 <div key={i} className="group relative overflow-hidden rounded-[40px] h-[500px] shadow-2xl">
//                   <img
//                     src={`/.jpg?height=1000&width=800&query=${encodeURIComponent(card.query)}`}
//                     className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                     alt={card.title}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-transparent to-transparent z-10" />
//                   <div className="absolute inset-x-0 bottom-0 p-8 z-20 space-y-4">
//                     <h3 className="text-2xl font-bold text-white leading-tight">{card.title}</h3>
//                     <p className="text-white/80 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
//                       {card.desc}
//                     </p>
//                   </div>
//                 </div>
//               ))}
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
import { ArrowRight, Sparkles, CheckCircle, Users, Trophy, Zap } from "lucide-react"
import { motion, Variants } from "framer-motion"

const expertiseCards = [
  {
    title: "Residential",
    desc: "Comprehensive residential licensing solutions for property developers and homeowners.",
    img: "https://media.istockphoto.com/id/488120139/photo/modern-real-estate.jpg?s=612x612&w=0&k=20&c=88jk1VLSoYboMmLUx173sHs_XrZ9pH21as8lC7WINQs=",
  },
  {
    title: "Garment & Industrial Units",
    desc: "Expert guidance for manufacturing and industrial licensing compliance.",
    img: "https://media.istockphoto.com/id/483149047/photo/industrial-textile-factory-interior.jpg?s=1024x1024&w=is&k=20&c=C4x7Ndcc6nOcNyWWXZVFm43kbWl2JKL_dO-O9wTd-S4=",
  },
  {
    title: "Hospitals & Nursing Homes",
    desc: "Specialized healthcare licensing and regulatory compliance services.",
    img: "https://media.istockphoto.com/id/157187378/photo/modern-building.jpg?s=612x612&w=0&k=20&c=uv2GYmOUDRpAL2vEnrdNxnlerEvC3K2OXTk3nyP6V64=",
  },
  {
    title: "Hospitality",
    desc: "Complete hospitality sector licensing and permit management.",
    img: "https://media.gettyimages.com/id/1333257934/photo/3d-render-of-a-hotel-waiting-lounge-with-sofa-and-armchair.jpg?s=612x612&w=gi&k=20&c=2kPod5VYpnwCaT7uMWC8i5ZlnR21NAkNmPDmMSSOmoY=",
  },
  {
    title: "Corporate Offices",
    desc: "Seamless licensing for commercial and corporate real estate projects.",
    img: "https://media.istockphoto.com/id/1958541858/photo/office-building-dusk.jpg?s=612x612&w=0&k=20&c=foJIkTuT63ak-Fg76ts-gc3gyz_3PwqrIZf_T2GHiTE=",
  },
  {
    title: "Pharmaceutical Units",
    desc: "Regulatory approvals and compliance for pharma manufacturing facilities.",
    img: "https://eu-images.contentstack.com/v3/assets/blt14ac89070d5e4751/blt6b1b68da3e624243/6725205cdd4fd46cf015a3a6/IMG_2024-11-01-143828.jpg?width=1280&auto=webp&quality=80&disable=upscale",
  },
]

const whyChooseUs = [
  { icon: Users, title: "Expert Team", desc: "Seasoned professionals with deep industry knowledge" },
  { icon: Trophy, title: "Proven Success", desc: "Hundreds of successful approvals across sectors" },
  { icon: Zap, title: "Fast & Efficient", desc: "Streamlined processes for quicker results" },
  { icon: CheckCircle, title: "End-to-End Support", desc: "From consultation to final approval" },
]

// Properly typed variants to fix TypeScript error
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const cardVariants: Variants = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut", // Valid easing string
    },
  },
}

export default function ExpertisePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />
      <main className="flex-grow pt-0">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 h-96 w-96 bg-orange-300/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 -right-20 h-96 w-96 bg-amber-300/20 rounded-full blur-3xl"
          />

          <div className="container mx-auto px-4 mb-20 space-y-8 max-w-5xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="space-y-6 text-center"
            >
              <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider"
              >
                <Sparkles className="h-5 w-5" />
                OUR EXPERTISE
              </motion.span>

              <h2 className="text-5xl md:text-7xl font-extrabold text-orange-500">
                Sector-Specific Expertise
              </h2>

              <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                We bring deep industry knowledge and customized solutions across diverse sectors to ensure seamless licensing and compliance.
              </p>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="h-14 px-8 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-xl flex items-center gap-3 text-lg">
                  Explore Our Services <ArrowRight className="h-6 w-6" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Expertise Cards Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {expertiseCards.map((card, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ y: -15, transition: { duration: 0.4, ease: "easeOut" } }}
                  className="group relative overflow-hidden rounded-[40px] h-[520px] shadow-2xl cursor-pointer"
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-700/90 via-orange-600/30 to-transparent z-10" />

                  <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />

                  <div className="absolute inset-x-0 bottom-0 p-10 z-20 space-y-4">
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, ease: "easeOut" }}
                      className="text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-lg"
                    >
                      {card.title}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1 }}
                      className="text-white/90 text-lg leading-relaxed group-hover:text-white transition-all duration-500"
                    >
                      {card.desc}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-28 bg-gradient-to-r from-orange-100 via-amber-50 to-orange-100">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center mb-16"
            >
              <h2 className="text-5xl md:text-6xl font-extrabold text-slate-800 mb-6">
                Why Clients Trust Us
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Our commitment to excellence and results-driven approach sets us apart.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-4 gap-10"
            >
              {whyChooseUs.map((item, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-xl text-center space-y-6 group"
                >
                  <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <item.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-28 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container mx-auto px-4 space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-extrabold">
              Ready to Get Started?
            </h2>
            <p className="text-xl max-w-3xl mx-auto">
              Let us handle your licensing needs with expertise and precision. Contact us today for a free consultation.
            </p>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button className="h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl flex items-center gap-4 mx-auto">
                Get in Touch <ArrowRight className="h-7 w-7" />
              </Button>
            </motion.div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  )
}