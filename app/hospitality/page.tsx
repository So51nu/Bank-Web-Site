// "use client"

// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { Hotel, Shield, FileText, Clock, CheckCircle, ArrowRight, Sparkles } from "lucide-react"
// import { motion, Variants } from "framer-motion"

// const processSteps = [
//   { icon: FileText, title: "Document Preparation", desc: "Expert assistance in compiling FSSAI food safety documents, liquor license applications, and statutory filings." },
//   { icon: Shield, title: "Regulatory Compliance", desc: "Ensuring adherence to FSSAI standards, liquor laws, fire safety norms, and local municipal regulations." },
//   { icon: Clock, title: "Application Submission", desc: "Efficient submission to FSSAI, excise department, fire services, and municipal authorities with proactive tracking." },
//   { icon: CheckCircle, title: "License Approval", desc: "Securing FSSAI certification, bar/restaurant liquor license, fire NOC, and all hospitality permits." },
// ]

// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2, delayChildren: 0.3 },
//   },
// }

// const itemVariants: Variants = {
//   hidden: { y: 60, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: { duration: 0.8, ease: "easeOut" },
//   },
// }

// export default function HospitalityPage() {
//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
//       <Header />

//       <main className="flex-grow pt-20">
//         {/* Hero Section */}
//         <section className="py-28 relative overflow-hidden">
//           <motion.div
//             animate={{ scale: [1, 1.2, 1] }}
//             transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -top-20 -left-20 h-96 w-96 bg-orange-300/30 rounded-full blur-3xl"
//           />
//           <motion.div
//             animate={{ scale: [1.1, 1, 1.1] }}
//             transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute bottom-0 -right-20 h-96 w-96 bg-amber-300/30 rounded-full blur-3xl"
//           />

//           <div className="container mx-auto px-4 text-center relative z-10">
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="space-y-8"
//             >
//               <motion.span
//                 variants={itemVariants}
//                 className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider"
//               >
//                 <Hotel className="h-5 w-5" />
//                 HOSPITALITY SECTOR
//               </motion.span>

//               <motion.h2
//                 variants={itemVariants}
//                 className="text-6xl md:text-7xl font-extrabold text-slate-800"
//               >
//                 Hospitality <span className="text-orange-500">Licensing</span>
//               </motion.h2>

//               <motion.p
//                 variants={itemVariants}
//                 className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
//               >
//                 Comprehensive support for hotels, resorts, restaurants, bars, and hospitality businesses in obtaining FSSAI certification, liquor licenses, fire NOC, 
//                 and all regulatory approvals to ensure seamless operations and compliance.
//               </motion.p>

//               <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                 <Button className="h-14 px-8 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-xl flex items-center gap-3 text-lg">
//                   Get Started <ArrowRight className="h-6 w-6" />
//                 </Button>
//               </motion.div>
//             </motion.div>
//           </div>
//         </section>

//         {/* Process Steps */}
//         <section className="py-24">
//           <div className="container mx-auto px-4">
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               className="text-center mb-16"
//             >
//               <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
//                 Our Efficient Process
//               </h3>
//               <p className="text-xl text-slate-600 max-w-3xl mx-auto">
//                 We guide you through every step to secure all necessary licenses and approvals for your hospitality business.
//               </p>
//             </motion.div>

//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.3 }}
//               className="grid md:grid-cols-4 gap-10"
//             >
//               {processSteps.map((step, i) => (
//                 <motion.div
//                   key={i}
//                   variants={itemVariants}
//                   whileHover={{ y: -12, scale: 1.05 }}
//                   className="bg-white rounded-3xl shadow-xl p-8 text-center space-y-6 group border border-slate-100 hover:border-orange-200 transition-all"
//                 >
//                   <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
//                     <step.icon className="h-10 w-10 text-white" />
//                   </div>
//                   <h4 className="text-xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors">
//                     {step.title}
//                   </h4>
//                   <p className="text-slate-600 leading-relaxed">{step.desc}</p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </section>

//         {/* Benefits / Why Choose Us */}
//         <section className="py-28 bg-gradient-to-r from-orange-100 via-amber-50 to-orange-100">
//           <div className="container mx-auto px-4 text-center">
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               className="max-w-4xl mx-auto space-y-8"
//             >
//               <h3 className="text-4xl md:text-5xl font-bold text-slate-800">
//                 Trusted by Hospitality Leaders
//               </h3>
//               <p className="text-xl text-slate-600">
//                 Proven expertise in securing approvals for luxury hotels, boutique resorts, fine-dining restaurants, and bars across India.
//               </p>
//               <div className="grid md:grid-cols-3 gap-8 mt-12">
//                 <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl">
//                   <h4 className="text-5xl font-extrabold text-orange-500 mb-2">600+</h4>
//                   <p className="text-slate-700 font-semibold">Hospitality Businesses Supported</p>
//                 </div>
//                 <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl">
//                   <h4 className="text-5xl font-extrabold text-orange-500 mb-2">98%</h4>
//                   <p className="text-slate-700 font-semibold">Approval Success Rate</p>
//                 </div>
//                 <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl">
//                   <h4 className="text-5xl font-extrabold text-orange-500 mb-2">17+</h4>
//                   <p className="text-slate-700 font-semibold">Years of Hospitality Expertise</p>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         <section className="py-28 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="container mx-auto px-4 space-y-8"
//           >
//             <h3 className="text-4xl md:text-6xl font-extrabold">
//               Ready to Elevate Your Hospitality Business?
//             </h3>
//             <p className="text-xl max-w-3xl mx-auto">
//               Let our experts handle FSSAI certification, liquor licenses, fire NOC, and all approvals while you focus on creating memorable guest experiences.
//             </p>
//             <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//               <Button className="h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl flex items-center gap-4 mx-auto">
//                 Consult Our Experts <ArrowRight className="h-7 w-7" />
//               </Button>
//             </motion.div>
//           </motion.div>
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
import { Building2, Shield, FileText, Clock, CheckCircle, ArrowRight, Sparkles } from "lucide-react"
import { motion, Variants } from "framer-motion"

const processSteps = [
  { 
    icon: FileText, 
    title: "Document Preparation", 
    desc: "Assistance in preparing all required documents: layout plans, fire safety drawings, liquor license applications (if applicable), health & trade licenses." 
  },
  { 
    icon: Shield, 
    title: "Regulatory Compliance", 
    desc: "Ensuring compliance with FSSAI, Fire NOC, Health & Sanitary permits, Liquor licensing (if bar/restaurant), Pollution clearance (if kitchen-heavy)." 
  },
  { 
    icon: Clock, 
    title: "Application & Liaison", 
    desc: "Timely submission to municipal corporations, fire department, excise department, food safety authority and follow-up with authorities." 
  },
  { 
    icon: CheckCircle, 
    title: "License Approval", 
    desc: "Obtaining Hotel & Restaurant license, Bar license (where applicable), Eating House license, Fire Safety Certificate and all mandatory permits." 
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
}

const itemVariants: Variants = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

export default function HospitalityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow pt-0">
        {/* Hero Section */}
        <section className="py-28 relative overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 h-96 w-96 bg-orange-300/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 -right-20 h-96 w-96 bg-amber-300/30 rounded-full blur-3xl"
          />

          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.span
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider"
              >
                <Building2 className="h-5 w-5" />
                HOSPITALITY SECTOR
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-6xl md:text-7xl font-extrabold text-slate-800"
              >
                Hospitality <span className="text-orange-500">Licensing</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                Comprehensive support for hotels, resorts, restaurants, bars, cafes, banquet halls and other hospitality businesses 
                in obtaining all necessary licenses, registrations and regulatory approvals across India.
              </motion.p>

              <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="h-14 px-8 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-xl flex items-center gap-3 text-lg">
                  Get Started <ArrowRight className="h-6 w-6" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                Our Structured Process
              </h3>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We manage the complete licensing journey so you can focus on delivering exceptional guest experiences.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid md:grid-cols-4 gap-10"
            >
              {processSteps.map((step, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -12, scale: 1.05 }}
                  className="bg-white rounded-3xl shadow-xl p-8 text-center space-y-6 group border border-slate-100 hover:border-orange-200 transition-all"
                >
                  <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Benefits / Why Choose Us */}
        <section className="py-28 bg-gradient-to-r from-orange-100 via-amber-50 to-orange-100">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-slate-800">
                Trusted by Hospitality Brands
              </h3>
              <p className="text-xl text-slate-600">
                Proven track record in securing approvals for luxury hotels, boutique resorts, fine-dining restaurants, bars, banquet halls and quick-service chains.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl">
                  <h4 className="text-5xl font-extrabold text-orange-500 mb-2">350+</h4>
                  <p className="text-slate-700 font-semibold">Hospitality Projects Supported</p>
                </div>
                <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl">
                  <h4 className="text-5xl font-extrabold text-orange-500 mb-2">98%</h4>
                  <p className="text-slate-700 font-semibold">Success Rate</p>
                </div>
                <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl">
                  <h4 className="text-5xl font-extrabold text-orange-500 mb-2">15+</h4>
                  <p className="text-slate-700 font-semibold">Years of Hospitality Expertise</p>
                </div>
              </div>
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
            <h3 className="text-4xl md:text-6xl font-extrabold">
              Ready to Launch Your Hospitality Venture?
            </h3>
            <p className="text-xl max-w-3xl mx-auto">
              Let our experts handle the complex licensing process while you focus on creating memorable guest experiences.
            </p>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button className="h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl flex items-center gap-4 mx-auto">
                Consult Our Experts <ArrowRight className="h-7 w-7" />
              </Button>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}