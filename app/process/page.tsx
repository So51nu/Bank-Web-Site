// // import { Header } from "@/components/header"
// // import { Footer } from "@/components/footer"
// // import { FileText, Clock, CheckCircle, ThumbsUp } from "lucide-react"

// // const steps = [
// //   {
// //     title: "Initial Consultation",
// //     desc: "We understand your business needs and licensing requirements",
// //     icon: FileText,
// //   },
// //   { title: "Documentation", desc: "Prepare and organize all necessary documents and applications", icon: Clock },
// //   {
// //     title: "Application Process",
// //     desc: "Submit applications and manage the entire approval process",
// //     icon: CheckCircle,
// //   },
// //   { title: "License Delivery", desc: "Successful acquisition and delivery of your business license", icon: ThumbsUp },
// // ]

// // export default function ProcessPage() {
// //   return (
// //     <div className="min-h-screen flex flex-col">
// //       <Header />
// //       <main className="flex-grow pt-20">
// //         <section className="py-24 bg-white relative overflow-hidden">
// //           {/* Subtle Grid Background */}
// //           <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

// //           <div className="container mx-auto px-4 text-center mb-24 relative z-10 space-y-4">
// //             <h2 className="text-6xl font-extrabold text-slate-800">
// //               Our <span className="text-orange-500">Process</span>
// //             </h2>
// //             <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
// //               A streamlined, efficient process designed to make your license acquisition journey smooth and hassle-free
// //             </p>
// //           </div>

// //           <div className="container mx-auto px-4 relative z-10">
// //             <div className="relative grid md:grid-cols-4 gap-8">
// //               {/* Connecting Line */}
// //               <div className="hidden md:block absolute top-[40%] left-0 right-0 h-1 bg-gradient-to-r from-orange-500/20 via-orange-500 to-orange-500/20 z-0" />

// //               {steps.map((step, i) => (
// //                 <div key={i} className="relative z-10 space-y-8 text-center group">
// //                   <div className="relative mx-auto">
// //                     <div className="h-24 w-24 rounded-[30px] bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-transform">
// //                       <step.icon className="h-10 w-10 text-white" />
// //                     </div>
// //                     <div className="absolute -top-4 -right-4 h-10 w-10 rounded-full bg-orange-500 border-4 border-white flex items-center justify-center font-bold text-white text-sm shadow-md">
// //                       {i + 1}
// //                     </div>
// //                   </div>
// //                   <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-50 group-hover:border-orange-200 transition-colors">
// //                     <h4 className="text-2xl font-bold text-slate-800 mb-4">{step.title}</h4>
// //                     <p className="text-slate-500 leading-relaxed">{step.desc}</p>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </section>
// //       </main>
// //       <Footer />
// //     </div>
// //   )
// // }

// "use client"

// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { FileText, Clock, CheckCircle, ThumbsUp, ArrowRight, Sparkles } from "lucide-react"
// import { motion } from "framer-motion"

// const steps = [
//   {
//     title: "Initial Consultation",
//     desc: "We understand your business needs and licensing requirements in detail.",
//     icon: FileText,
//   },
//   {
//     title: "Documentation",
//     desc: "We prepare and organize all required documents with precision and care.",
//     icon: Clock,
//   },
//   {
//     title: "Application Process",
//     desc: "We submit applications and proactively manage the entire approval journey.",
//     icon: CheckCircle,
//   },
//   {
//     title: "License Delivery",
//     desc: "Your license is successfully acquired and delivered — ready to launch!",
//     icon: ThumbsUp,
//   },
// ]

// // Properly typed variants to avoid TypeScript errors
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2, delayChildren: 0.3 },
//   },
// }

// const stepVariants = {
//   hidden: { y: 60, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: { duration: 0.8, ease: "easeOut" },
//   },
// }

// export default function ProcessPage() {
//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
//       <Header />

//       <main className="flex-grow pt-20">
//         {/* Hero Section */}
//         <section className="py-28 relative overflow-hidden">
//           {/* Animated background blobs */}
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

//           <div className="container mx-auto px-4 text-center relative z-10 space-y-8">
//             <motion.span
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider"
//             >
//               <Sparkles className="h-5 w-5" />
//               OUR PROCESS
//             </motion.span>

//             <motion.h2
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1, delay: 0.2 }}
//               className="text-6xl md:text-7xl font-extrabold text-slate-800"
//             >
//               Our <span className="text-orange-500">Process</span>
//             </motion.h2>

//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.6, duration: 0.9 }}
//               className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
//             >
//               A streamlined, transparent, and efficient 4-step process designed to make your license acquisition journey smooth, predictable, and hassle-free.
//             </motion.p>
//           </div>
//         </section>

//         {/* Process Steps */}
//         <section className="py-24 relative">
//           <div className="container mx-auto px-4">
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.3 }}
//               className="relative grid md:grid-cols-4 gap-12"
//             >
//               {/* Connecting Line */}
//               <div className="hidden md:block absolute top-[120px] left-0 right-0 h-1 bg-gradient-to-r from-orange-400/30 via-orange-500 to-orange-400/30 z-0" />

//               {steps.map((step, i) => (
//                 <motion.div
//                   key={i}
//                   variants={stepVariants}
//                   whileHover={{ y: -12, transition: { duration: 0.4 } }}
//                   className="relative z-10 space-y-8 text-center group"
//                 >
//                   <div className="relative mx-auto">
//                     {/* Icon Circle */}
//                     <motion.div
//                       whileHover={{ rotate: 12, scale: 1.1 }}
//                       transition={{ duration: 0.5 }}
//                       className="h-28 w-28 rounded-[32px] bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-2xl"
//                     >
//                       <step.icon className="h-12 w-12 text-white" />
//                     </motion.div>

//                     {/* Step Number Badge */}
//                     <motion.div
//                       initial={{ scale: 0 }}
//                       whileInView={{ scale: 1 }}
//                       transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200 }}
//                       className="absolute -top-5 -right-5 h-12 w-12 rounded-full bg-orange-500 border-4 border-white flex items-center justify-center font-extrabold text-white text-lg shadow-xl"
//                     >
//                       {i + 1}
//                     </motion.div>
//                   </div>

//                   <motion.div
//                     whileHover={{ borderColor: "#fb923c" }}
//                     className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 group-hover:shadow-2xl transition-all duration-500"
//                   >
//                     <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-orange-600 transition-colors">
//                       {step.title}
//                     </h4>
//                     <p className="text-slate-600 leading-relaxed">{step.desc}</p>
//                   </motion.div>
//                 </motion.div>
//               ))}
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
//             <h2 className="text-4xl md:text-6xl font-extrabold">
//               Ready to Start Your Journey?
//             </h2>
//             <p className="text-xl max-w-3xl mx-auto">
//               Let us guide you through every step with expertise and care. Get in touch today for a free consultation.
//             </p>

//             <motion.a
//               href="/contact"
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.95 }}
//               className="inline-flex items-center justify-center h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl gap-4 mx-auto transition"
//             >
//               Start Now <ArrowRight className="h-7 w-7" />
//             </motion.a>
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
import { FileText, Clock, CheckCircle, ThumbsUp, ArrowRight, Sparkles } from "lucide-react"
import { motion, Variants } from "framer-motion"

const steps = [
  {
    title: "Initial Consultation",
    desc: "We understand your business needs and licensing requirements in detail.",
    icon: FileText,
  },
  {
    title: "Documentation",
    desc: "We prepare and organize all required documents with precision and care.",
    icon: Clock,
  },
  {
    title: "Application Process",
    desc: "We submit applications and proactively manage the entire approval journey.",
    icon: CheckCircle,
  },
  {
    title: "License Delivery",
    desc: "Your license is successfully acquired and delivered — ready to launch!",
    icon: ThumbsUp,
  },
]

// Properly typed variants — this fixes the TypeScript error
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const stepVariants: Variants = {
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

export default function ProcessPage() {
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

          <div className="container mx-auto px-4 text-center relative z-10 space-y-8">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-wider"
            >
              <Sparkles className="h-5 w-5" />
              OUR PROCESS
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-6xl md:text-7xl font-extrabold text-slate-800"
            >
              Our <span className="text-orange-500">Process</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}
              className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            >
              A streamlined, transparent, and efficient 4-step process designed to make your license acquisition journey smooth, predictable, and hassle-free.
            </motion.p>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-24 relative">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative grid md:grid-cols-4 gap-12"
            >
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-[120px] left-0 right-0 h-1 bg-gradient-to-r from-orange-400/30 via-orange-500 to-orange-400/30 z-0" />

              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  variants={stepVariants}
                  whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
                  className="relative z-10 space-y-8 text-center group"
                >
                  <div className="relative mx-auto">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-28 w-28 rounded-[32px] bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-2xl"
                    >
                      <step.icon className="h-12 w-12 text-white" />
                    </motion.div>

                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200 }}
                      viewport={{ once: true }}
                      className="absolute -top-5 -right-5 h-12 w-12 rounded-full bg-orange-500 border-4 border-white flex items-center justify-center font-extrabold text-white text-lg shadow-xl"
                    >
                      {i + 1}
                    </motion.div>
                  </div>

                  <motion.div
                    whileHover={{ borderColor: "#fb923c" }}
                    className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 group-hover:shadow-2xl transition-all duration-500"
                  >
                    <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-orange-600 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                  </motion.div>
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
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl max-w-3xl mx-auto">
              Let us guide you through every step with expertise and care. Get in touch today for a free consultation.
            </p>

            <motion.a
              href="/contact"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ ease: "easeOut" }}
              className="inline-flex items-center justify-center h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl gap-4 mx-auto transition"
            >
              Start Now <ArrowRight className="h-7 w-7" />
            </motion.a>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}