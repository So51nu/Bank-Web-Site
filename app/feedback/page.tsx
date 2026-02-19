// "use client"

// import { useState } from "react"
// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { Textarea } from "@/components/ui/textarea"
// import { Input } from "@/components/ui/input"
// import { Star, Send } from "lucide-react"

// export default function FeedbackPage() {
//   const [rating, setRating] = useState<number | null>(null)
//   const [loading, setLoading] = useState(false)

//   function handleSubmit(e: React.FormEvent) {
//     e.preventDefault()
//     setLoading(true)

//     // future API call
//     setTimeout(() => {
//       alert("Feedback received successfully!")
//       setLoading(false)
//       setRating(null)
//     }, 1000)
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white">
//       <Header />

//       <main className="flex-grow pt-28 pb-20">
//         <div className="container mx-auto px-4 max-w-5xl">
//           {/* HERO */}
//           <div className="mb-16 grid md:grid-cols-2 gap-10 items-center">
//             <div className="space-y-6">
//               <h1 className="text-5xl font-extrabold leading-tight text-slate-800">
//                 Share Your <span className="text-orange-500">Experience</span>
//               </h1>
//               <p className="text-lg text-slate-600">
//                 Your experience with Liaison Bank helps us improve our services
//                 and deliver better solutions for businesses like yours.
//               </p>
//             </div>

//             <div className="relative rounded-[32px] bg-gradient-to-br from-orange-400 to-amber-300 p-10 text-white shadow-2xl">
//               <h3 className="text-2xl font-bold mb-4">
//                 Why your feedback matters?
//               </h3>
//               <ul className="space-y-3 text-white/90">
//                 <li>• Helps improve service quality</li>
//                 <li>• Shapes future offerings</li>
//                 <li>• Improves client experience</li>
//               </ul>
//             </div>
//           </div>

//           {/* FORM CARD */}
//           <form
//             onSubmit={handleSubmit}
//             className="rounded-[40px] bg-white shadow-2xl border p-10 space-y-10"
//           >
//             {/* Rating */}
//             <div className="space-y-4">
//               <h2 className="text-xl font-bold text-slate-800">
//                 How was your overall experience?
//               </h2>

//               <div className="flex gap-3">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <button
//                     key={star}
//                     type="button"
//                     onClick={() => setRating(star)}
//                     className="transition-transform hover:scale-110"
//                   >
//                     <Star
//                       className={`h-10 w-10 ${
//                         rating && star <= rating
//                           ? "fill-orange-400 text-orange-400"
//                           : "text-slate-300"
//                       }`}
//                     />
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Fields */}
//             <div className="grid md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block mb-2 font-semibold text-slate-700">
//                   Your Name
//                 </label>
//                 <Input
//                   required
//                   placeholder="Enter your full name"
//                   className="h-12 rounded-xl"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 font-semibold text-slate-700">
//                   Email Address
//                 </label>
//                 <Input
//                   type="email"
//                   required
//                   placeholder="Enter your email"
//                   className="h-12 rounded-xl"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block mb-2 font-semibold text-slate-700">
//                 Your Feedback
//               </label>
//               <Textarea
//                 required
//                 rows={5}
//                 placeholder="Tell us what worked well or what we can improve..."
//                 className="rounded-xl"
//               />
//             </div>

//             {/* Submit */}
//             <div className="flex justify-end">
//               <Button
//                 type="submit"
//                 disabled={loading || !rating}
//                 className="h-14 px-10 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500 text-white font-bold flex items-center gap-2"
//               >
//                 {loading ? "Submitting..." : "Send Feedback"}
//                 <Send className="h-4 w-4" />
//               </Button>
//             </div>
//           </form>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   )
// }


"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Send, Sparkles, Star, ThumbsUp, MessageSquare } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { useState } from "react"

// Properly typed variants to avoid TypeScript errors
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

const itemVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

export default function FeedbackPage() {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow pt-0">
        {/* Hero Section */}
        <section className="py-28 relative overflow-hidden">
          {/* Animated background blobs */}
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
                YOUR VOICE MATTERS
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-6xl md:text-7xl font-extrabold text-slate-800"
              >
                Share Your <span className="text-orange-500">Feedback</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
              >
                We value your experience and insights. Help us improve our services by sharing your thoughts, suggestions, or appreciation.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Feedback Form Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl mx-auto bg-white rounded-[40px] p-10 lg:p-16 shadow-2xl"
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center mb-12 space-y-6"
              >
                <motion.div
                  variants={itemVariants}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="inline-flex p-6 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 shadow-xl"
                >
                  <MessageSquare className="h-12 w-12 text-white" />
                </motion.div>

                <motion.h3 variants={itemVariants} className="text-4xl font-bold text-slate-800">
                  Tell Us How We Did
                </motion.h3>

                <motion.p variants={itemVariants} className="text-lg text-slate-600">
                  Your feedback helps us serve you and others better.
                </motion.p>
              </motion.div>

              <motion.form
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-10"
              >
                {/* Star Rating */}
                <motion.div variants={itemVariants} className="text-center space-y-6">
                  <label className="text-lg font-bold text-slate-700">
                    How would you rate your experience with us?
                  </label>
                  <div className="flex justify-center gap-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        type="button"
                        whileHover={{ scale: 1.3, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        onClick={() => setRating(star)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`h-12 w-12 transition-all duration-500 ${
                            star <= (hoveredRating || rating)
                              ? "fill-orange-500 text-orange-500 drop-shadow-lg"
                              : "text-slate-300"
                          }`}
                        />
                      </motion.button>
                    ))}
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-600 font-medium text-lg"
                  >
                    {rating === 0 && "Click the stars to rate your experience"}
                    {rating === 1 && "We're sorry — tell us how we can improve"}
                    {rating === 2 && "We appreciate your honesty"}
                    {rating === 3 && "Thanks for the feedback!"}
                    {rating === 4 && "Great to hear — we're glad you enjoyed it"}
                    {rating === 5 && "Fantastic! Thank you so much!"}
                  </motion.p>
                </motion.div>

                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-8">
                  <motion.div variants={itemVariants} className="space-y-3">
                    <label className="text-sm font-bold text-slate-600 uppercase tracking-wider">
                      Your Name (Optional)
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="text"
                      placeholder="John Doe"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
                    />
                  </motion.div>
                  <motion.div variants={itemVariants} className="space-y-3">
                    <label className="text-sm font-bold text-slate-600 uppercase tracking-wider">
                      Email (Optional)
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="email"
                      placeholder="john@example.com"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
                    />
                  </motion.div>
                </div>

                {/* Feedback Message */}
                <motion.div variants={itemVariants} className="space-y-3">
                  <label className="text-sm font-bold text-slate-600 uppercase tracking-wider">
                    Your Feedback *
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.02 }}
                    placeholder="Share your experience, suggestions, or any thoughts..."
                    rows={6}
                    required
                    className="w-full p-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all resize-none"
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-center"
                >
                  <Button className="h-16 px-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl rounded-xl shadow-2xl flex items-center justify-center gap-4 mx-auto transition-all">
                    Submit Feedback <Send className="h-6 w-6" />
                  </Button>
                </motion.div>
              </motion.form>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container mx-auto px-4 space-y-6"
          >
            <motion.h3
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="text-4xl md:text-5xl font-extrabold"
            >
              Your Opinion Shapes Our Future
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl max-w-2xl mx-auto"
            >
              Every piece of feedback brings us closer to excellence.
            </motion.p>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}