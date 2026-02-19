"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Cookie, Shield, Sparkles, Settings, FileText, Eye } from "lucide-react"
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

export default function CookiePolicyPage() {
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
                <Cookie className="h-4 w-4 md:h-5 md:w-5" />
                COOKIE POLICY
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 leading-tight"
              >
                Cookie <span className="text-orange-500">Policy</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg md:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                We use cookies to improve your experience on our website, analyze traffic, and provide essential functionality. 
                This policy explains what cookies are, how we use them, and your choices.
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

        {/* Cookie Policy Content - Full Width Sections */}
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
                    <Cookie className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">What Are Cookies?</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Cookies are small text files placed on your device when you visit a website. They help the site remember your preferences, 
                    improve performance, and provide analytics insights. We use both session cookies (temporary) and persistent cookies (longer-lasting).
                  </p>
                </motion.div>

                {/* Section 2 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Settings className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Types of Cookies We Use</h3>
                  </div>
                  <ul className="space-y-6 text-slate-600">
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Essential Cookies:</strong> Required for basic website functionality (e.g., navigation, form submission). These cannot be disabled.
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Analytics Cookies:</strong> Help us understand how visitors use our site (e.g., pages visited, time spent). We use anonymized data only.
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <FileText className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Functional Cookies:</strong> Remember your preferences (e.g., language, consent settings) for a better experience.
                      </div>
                    </li>
                  </ul>
                </motion.div>

                {/* Section 3 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Eye className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Third-Party Cookies</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    We may use trusted third-party services (e.g., Google Analytics) that set cookies to provide insights. These partners follow their own privacy policies. 
                    We do not share personal information with third parties for marketing purposes.
                  </p>
                </motion.div>

                {/* Section 4 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <Shield className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Managing Cookies</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    You can control cookies through your browser settings:
                  </p>
                  <ul className="space-y-3 text-slate-600">
                    <li>• Block or delete cookies</li>
                    <li>• Receive alerts when cookies are set</li>
                    <li>• Opt out of analytics tracking</li>
                  </ul>
                  <p className="text-slate-600 leading-relaxed mt-6">
                    Note: Disabling essential cookies may affect website functionality.
                  </p>
                </motion.div>

                {/* Section 5 */}
                <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <FileText className="h-10 w-10 text-orange-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Contact Us</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    For questions about this Cookie Policy or your preferences, please contact:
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