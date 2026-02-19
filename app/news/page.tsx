"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, Clock, ArrowRight, Sparkles } from "lucide-react"
import { motion, Variants } from "framer-motion"

const newsArticles = [
  {
    date: "December 28, 2025",
    readTime: "4 min read",
    title: "RBI Issues New Guidelines for Small Finance Bank Licensing 2026",
    desc: "The Reserve Bank of India has released updated eligibility criteria and application framework for aspiring Small Finance Banks, emphasizing financial inclusion and digital innovation.",
    category: "RBI Update",
  },
  {
    date: "December 15, 2025",
    readTime: "3 min read",
    title: "Liaison Bank Successfully Secures Payment Bank License for Fintech Client",
    desc: "Our team guided a leading digital payments company through the complete RBI approval process, marking our 15th successful banking license acquisition this year.",
    category: "Company News",
  },
  {
    date: "November 20, 2025",
    readTime: "5 min read",
    title: "Key Changes in NBFC Registration Requirements Effective 2026",
    desc: "RBI introduces stricter capital adequacy and governance norms for Non-Banking Financial Companies. Expert analysis on how to prepare your application.",
    category: "Regulatory Alert",
  },
  {
    date: "November 08, 2025",
    readTime: "3 min read",
    title: "Universal Banking License: Is Your Institution Ready for 2026 Window?",
    desc: "Insights from former RBI officials on the upcoming application cycle and critical success factors for Universal Bank licensing.",
    category: "Expert Insight",
  },
  {
    date: "October 30, 2025",
    readTime: "4 min read",
    title: "Liaison Bank Recognized as Top Banking Regulatory Consultant 2025",
    desc: "Awarded by the Financial Services Council of India for excellence in banking license and compliance advisory services.",
    category: "Company News",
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

export default function NewsPage() {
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
                LATEST UPDATES
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-6xl md:text-7xl font-extrabold text-slate-800"
              >
                News & <span className="text-orange-500">Insights</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed"
              >
                Stay informed with the latest regulatory developments, RBI guidelines, banking license updates, and success stories from Liaison Bank.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* News Articles Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {newsArticles.map((article, i) => (
                <motion.article
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -12, transition: { duration: 0.4 } }}
                  className="group bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-500 cursor-pointer"
                >
                  {/* Article Image Placeholder */}
                  <div className="h-64 bg-gradient-to-br from-orange-100 to-amber-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <Calendar className="h-16 w-16 text-orange-500 mx-auto mb-4" />
                        <p className="text-orange-600 font-bold text-lg">Banking Update</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                  </div>

                  <div className="p-8 space-y-5">
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {article.readTime}
                      </span>
                    </div>

                    <span className="inline-block px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-semibold text-xs tracking-wider">
                      {article.category}
                    </span>

                    <h3 className="text-2xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-slate-600 leading-relaxed line-clamp-3">
                      {article.desc}
                    </p>

                    <motion.div
                      whileHover={{ x: 8 }}
                      className="flex items-center gap-3 text-orange-600 font-semibold pt-4"
                    >
                      Read More <ArrowRight className="h-5 w-5" />
                    </motion.div>
                  </div>

                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-300 to-amber-300 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700 -z-10" />
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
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
              Stay Ahead in Banking Regulation
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl max-w-3xl mx-auto"
            >
              Subscribe to our newsletter for monthly updates on RBI guidelines, licensing opportunities, and industry insights.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow h-16 px-8 rounded-full text-slate-900 font-medium outline-none focus:ring-4 focus:ring-white/30"
              />
              <button className="h-16 px-10 bg-white text-orange-600 hover:bg-slate-100 font-bold text-lg rounded-full shadow-2xl flex items-center justify-center gap-3 transition-all">
                Subscribe <ArrowRight className="h-6 w-6" />
              </button>
            </motion.form>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}