"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Linkedin, Mail, Sparkles, Shield, Award, Users, Building2 } from "lucide-react"
import { motion, Variants } from "framer-motion"

const teamMembers = [
  {
    name: "Rajesh Kumar",
    role: "Managing Director & CEO",
    desc: "Former RBI officer with 25+ years in banking regulation, compliance, and financial services leadership.",
    linkedin: "#",
    email: "rajesh.kumar@liaisonbank.com",
  },
  {
    name: "Anita Desai",
    role: "Chief Compliance Officer",
    desc: "Expert in RBI guidelines, KYC/AML, and banking license acquisition processes.",
    linkedin: "#",
    email: "anita.desai@liaisonbank.com",
  },
  {
    name: "Vikram Singh",
    role: "Head of Banking Operations",
    desc: "Specializes in NBFC, Payment Bank, Small Finance Bank, and Universal Bank licensing.",
    linkedin: "#",
    email: "vikram.singh@liaisonbank.com",
  },
  {
    name: "Priya Malhotra",
    role: "Senior Regulatory Consultant",
    desc: "Deep expertise in SEBI, IRDAI cross-integration and banking regulatory approvals.",
    linkedin: "#",
    email: "priya.malhotra@liaisonbank.com",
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

export default function TeamPage() {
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
                <Shield className="h-5 w-5" />
                LEADERSHIP TEAM
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-6xl md:text-7xl font-extrabold text-slate-800"
              >
                Meet Our <span className="text-orange-500">Banking Experts</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                Our leadership team combines decades of experience from RBI, major banks, and regulatory bodies to guide you through complex banking license applications, compliance, and approvals with precision and trust.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Team Members Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-10"
            >
              {teamMembers.map((member, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -15, transition: { duration: 0.4 } }}
                  className="group relative bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
                >
                  {/* Professional Photo Placeholder */}
                  <div className="h-80 bg-gradient-to-br from-orange-100 to-amber-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="h-40 w-40 mx-auto rounded-full bg-gradient-to-br from-orange-500 to-amber-600 shadow-2xl flex items-center justify-center">
                          <Users className="h-20 w-20 text-white" />
                        </div>
                        <Award className="h-10 w-10 text-orange-600 mx-auto" />
                      </div>
                    </div>
                    <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                  </div>

                  <div className="p-8 text-center space-y-4">
                    <h3 className="text-2xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-orange-600 font-semibold text-lg flex items-center justify-center gap-2">
                      <Building2 className="h-5 w-5" />
                      {member.role}
                    </p>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {member.desc}
                    </p>

                    <div className="flex justify-center gap-4 pt-4">
                      <motion.a
                        href={`mailto:${member.email}`}
                        whileHover={{ scale: 1.2 }}
                        className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 hover:bg-orange-500 hover:text-white transition-all shadow-md"
                      >
                        <Mail className="h-5 w-5" />
                      </motion.a>
                      <motion.a
                        href={member.linkedin}
                        whileHover={{ scale: 1.2 }}
                        className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 hover:bg-orange-500 hover:text-white transition-all shadow-md"
                      >
                        <Linkedin className="h-5 w-5" />
                      </motion.a>
                    </div>
                  </div>

                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-300 to-amber-300 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700 -z-10" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-28 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container mx-auto px-4 space-y-8"
          >
            <motion.h3
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="text-4xl md:text-6xl font-extrabold"
            >
              Partner with Trusted Banking Experts
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl max-w-3xl mx-auto"
            >
              Whether you're applying for a new banking license or ensuring regulatory compliance, our experienced team is ready to support your vision.
            </motion.p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center h-16 px-12 bg-white text-orange-600 hover:bg-slate-100 font-bold text-xl rounded-full shadow-2xl gap-4 transition-all"
            >
              Consult Our Team <Mail className="h-6 w-6" />
            </motion.a>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}