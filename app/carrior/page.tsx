"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Sparkles, Users, Building2, Shield, ArrowRight, Mail } from "lucide-react"
import { motion, Variants } from "framer-motion"

const openPositions = [
  {
    title: "Senior Banking Regulatory Consultant",
    department: "Consulting",
    location: "Mumbai (Hybrid)",
    desc: "Lead complex RBI banking license applications for NBFC, Small Finance Bank, and Universal Bank clients. Requires 10+ years in regulatory compliance.",
  },
  {
    title: "Compliance Officer",
    department: "Compliance & Risk",
    location: "Mumbai",
    desc: "Ensure adherence to RBI, SEBI, and IRDAI guidelines. Manage KYC/AML processes and regulatory reporting.",
  },
  {
    title: "Business Development Manager",
    department: "Sales & Growth",
    location: "Mumbai / Delhi",
    desc: "Drive client acquisition in the banking and financial services sector. Strong network in NBFCs and fintechs preferred.",
  },
  {
    title: "Regulatory Research Analyst",
    department: "Research",
    location: "Mumbai (Remote possible)",
    desc: "Monitor and analyze RBI circulars, policies, and global banking regulations to support consulting deliverables.",
  },
]

const benefits = [
  { icon: Shield, title: "Competitive Salary & Bonus", desc: "Industry-leading compensation with performance incentives" },
  { icon: Building2, title: "Professional Growth", desc: "Work on high-impact banking license projects with top institutions" },
  { icon: Users, title: "Collaborative Culture", desc: "Join a team of ex-RBI officers and banking experts" },
  { icon: Sparkles, title: "Learning Opportunities", desc: "Continuous training on latest RBI & regulatory updates" },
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

export default function CareersPage() {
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
                <Sparkles className="h-5 w-5" />
                JOIN OUR TEAM
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-6xl md:text-7xl font-extrabold text-slate-800"
              >
                Careers at <span className="text-orange-500">Liaison Bank</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                Be part of a leading consultancy helping institutions navigate RBI banking licenses, compliance, and regulatory approvals. 
                Work with ex-regulators and industry experts on transformative financial projects.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                Current Openings
              </h3>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Join our mission to shape the future of banking in India.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto"
            >
              {openPositions.map((job, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -10, transition: { duration: 0.4 } }}
                  className="group bg-white rounded-3xl shadow-xl p-10 border border-slate-100 hover:shadow-2xl hover:border-orange-200 transition-all"
                >
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-2xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors">
                        {job.title}
                      </h4>
                      <p className="text-orange-600 font-semibold mt-2 flex items-center gap-4">
                        <span>{job.department}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </p>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{job.desc}</p>
                    <motion.div whileHover={{ x: 10 }}>
                      <Button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-lg flex items-center gap-3">
                        Apply Now <ArrowRight className="h-5 w-5" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-28 bg-gradient-to-r from-orange-100 via-amber-50 to-orange-100">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                Why Work With Us
              </h3>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We offer an environment that fosters growth, expertise, and impact.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-4 gap-10"
            >
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl text-center space-y-5 group"
                >
                  <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <benefit.icon className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">{benefit.title}</h4>
                  <p className="text-slate-600">{benefit.desc}</p>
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
            <h3 className="text-4xl md:text-6xl font-extrabold">
              Build Your Career in Banking Consultancy
            </h3>
            <p className="text-xl max-w-3xl mx-auto">
              Even if you don't see a perfect match, send us your resume. We're always looking for talented professionals passionate about regulatory excellence.
            </p>
            <motion.a
              href="mailto:careers@liaisonbank.com"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl gap-4 transition-all"
            >
              Send Your Resume <Mail className="h-6 w-6" />
            </motion.a>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}