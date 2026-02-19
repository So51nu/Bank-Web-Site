"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, Sparkles, FileText, Lock, Eye, Mail, CheckCircle } from "lucide-react"
import { motion, Variants } from "framer-motion"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
}

const itemVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow pt-0">
        {/* Hero Section - Full Width */}
        <section className="py-16 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-100/50 to-transparent" />
          
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 h-72 w-72 md:h-96 md:w-96 bg-orange-300/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 -right-20 h-72 w-72 md:h-96 md:w-96 bg-amber-300/30 rounded-full blur-3xl"
          />

          <div className="relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6 md:space-y-8 text-center px-4"
            >
              <motion.span
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-full bg-orange-100 text-orange-600 font-bold text-xs md:text-sm tracking-wider"
              >
                <Shield className="h-4 w-4 md:h-5 md:w-5" />
                PRIVACY & SECURITY
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 leading-tight"
              >
                Privacy <span className="text-orange-500">Policy</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg md:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                At Liaison Bank, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This policy explains how we collect, use, and safeguard your data.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-sm md:text-base text-slate-500"
              >
                Last updated: January 03, 2026
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Privacy Policy Content - Full Width Sections */}
        <section className="py-12 md:py-20">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-12 md:space-y-16"
              >
                {/* Section 1 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Lock className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Information We Collect</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    We collect information you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us.
                  </p>
                  <ul className="space-y-4 text-slate-600">
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Name, email address, phone number, and company details</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Information about your licensing or compliance requirements</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Communication records (emails, call notes)</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Section 2 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Eye className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">How We Use Your Information</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    We use the information we collect to:
                  </p>
                  <ul className="space-y-4 text-slate-600">
                    <li className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Provide consulting services and respond to your inquiries</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Improve our services and client experience</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Send periodic updates about regulatory changes (only with your consent)</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Comply with legal obligations</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Section 3 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Shield className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Data Security & Protection</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    We implement industry-standard security measures to protect your information:
                  </p>
                  <ul className="space-y-4 text-slate-600">
                    <li className="flex items-start gap-4">
                      <Lock className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Encrypted data transmission and storage</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <Lock className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Restricted access to personal information</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <Lock className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Regular security audits and compliance checks</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Section 4 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Mail className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Contact Us</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    If you have any questions about this Privacy Policy or wish to exercise your data rights, please contact us at:
                  </p>
                  <p className="mt-6 text-xl font-semibold text-orange-600">
                    privacy@liaisonbank.com
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}