"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ChevronDown, Sparkles, HelpCircle, ArrowRight } from "lucide-react"
import { motion, Variants, AnimatePresence } from "framer-motion"
import { useState } from "react"

const faqs = [
  {
    question: "What types of banking licenses do you help with?",
    answer:
      "We specialize in assisting with RBI approvals for Payment Banks, Small Finance Banks, Universal Banks, NBFCs, and various other regulated financial entities. We also support cross-sector licensing including healthcare, hospitality, industrial, and residential projects.",
  },
  {
    question: "How long does it typically take to obtain a banking license?",
    answer:
      "The timeline varies depending on the type of license and complexity of the application. Small Finance Bank or Payment Bank applications usually take 12–24 months, while NBFC registration can take 6–12 months. We ensure the fastest possible processing through accurate documentation and proactive follow-up.",
  },
  {
    question: "What documents are required for RBI banking license applications?",
    answer:
      "Key documents include business plan, financial projections, promoter background details, capital structure, KYC documents, IT & cybersecurity policies, and compliance undertakings. We provide a complete checklist and assist in preparation of every document.",
  },
  {
    question: "Do you assist with foreign investment approvals (FDI) in banking/NBFC?",
    answer:
      "Yes. We help with FDI proposals under automatic and government routes, including FEMA compliance, Press Note approvals, and coordination with DPIIT/FIPB when required.",
  },
  {
    question: "What is your success rate for license approvals?",
    answer:
      "We maintain a very high success rate (over 98%) due to our deep understanding of RBI guidelines, experienced team (including former regulators), and meticulous application preparation.",
  },
  {
    question: "Do you offer post-license compliance support?",
    answer:
      "Absolutely. We provide ongoing compliance support including annual filings, board-level policy formulation, RBI inspection preparation, KYC/AML updates, and regulatory audit assistance.",
  },
  {
    question: "How much does your service cost?",
    answer:
      "Our fees are project-specific and depend on the license type, complexity, and scope of work. We offer transparent pricing after initial consultation. Contact us for a detailed quote.",
  },
  {
    question: "How can I get started with your services?",
    answer:
      "Simply reach out through our contact form, call us, or email us. We’ll schedule a free initial consultation (virtual or in-person) to understand your requirements and provide a clear roadmap.",
  },
]

// Animation variants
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

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
                <HelpCircle className="h-5 w-5" />
                FREQUENTLY ASKED QUESTIONS
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-6xl md:text-7xl font-extrabold text-slate-800"
              >
                Frequently Asked <span className="text-orange-500">Questions</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                Find quick answers to the most common questions about banking licenses, RBI approvals, compliance, and our services.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-orange-50 transition-colors"
                  >
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 pr-8">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <ChevronDown className="h-8 w-8 text-orange-600 flex-shrink-0" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 pt-2">
                          <p className="text-slate-600 leading-relaxed text-lg">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="py-28 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container mx-auto px-4 space-y-8"
          >
            <h3 className="text-4xl md:text-6xl font-extrabold">
              Still Have Questions?
            </h3>
            <p className="text-xl max-w-3xl mx-auto">
              Our team is ready to provide clear, personalized answers. Reach out today for a free consultation.
            </p>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button className="h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl flex items-center gap-4 mx-auto">
                Contact Us Now <ArrowRight className="h-7 w-7" />
              </Button>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}