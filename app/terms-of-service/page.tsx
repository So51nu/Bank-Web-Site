"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FileText, Shield, Sparkles, Gavel, HandshakeIcon, AlertCircle, Mail } from "lucide-react"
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

export default function TermsOfServicePage() {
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
                <Gavel className="h-4 w-4 md:h-5 md:w-5" />
                LEGAL AGREEMENT
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 leading-tight"
              >
                Terms of <span className="text-orange-500">Service</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg md:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                By using our services, you agree to these terms. Please read them carefully as they govern your relationship with Liaison Bank.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-sm md:text-base text-slate-500"
              >
                Effective Date: January 03, 2026
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Terms Content - Full Width Sections */}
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
                    <HandshakeIcon className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Acceptance of Terms</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    By accessing or using Liaison Bank's website, consulting services, or any related materials, you agree to be bound by these Terms of Service. 
                    If you do not agree with any part of these terms, you must not use our services.
                  </p>
                </motion.div>

                {/* Section 2 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <FileText className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Services Provided</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    Liaison Bank provides advisory and consulting services related to:
                  </p>
                  <ul className="space-y-4 text-slate-600">
                    <li className="flex items-start gap-4">
                      <AlertCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>RBI banking license applications (Payment Bank, Small Finance Bank, Universal Bank, NBFC)</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <AlertCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Regulatory compliance and approvals across sectors</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <AlertCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Preparation of documentation, business plans, and regulatory submissions</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <AlertCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Ongoing compliance support and advisory</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Section 3 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Shield className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Client Responsibilities</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    You agree to:
                  </p>
                  <ul className="space-y-4 text-slate-600">
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Provide accurate, complete, and timely information required for applications</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Comply with all applicable laws and regulations</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>Maintain confidentiality of shared advice and materials</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Section 4 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <AlertCircle className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Limitation of Liability</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    While we strive for the highest success rate, Liaison Bank does not guarantee approval of any license application by regulatory authorities. 
                    Our role is advisory — final decisions rest with RBI and other regulators. We are not liable for delays, rejections, or outcomes beyond our control.
                  </p>
                </motion.div>

                {/* Section 5 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Mail className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Contact & Amendments</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    For questions about these Terms of Service, please contact:
                  </p>
                  <p className="text-xl font-semibold text-orange-600 mb-6">
                    legal@liaisonbank.com
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    We reserve the right to update these terms. Continued use of our services after changes constitutes acceptance of the updated terms.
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