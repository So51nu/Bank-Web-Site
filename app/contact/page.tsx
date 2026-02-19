// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { MapPin, Phone, Mail, Send } from "lucide-react"

// export default function ContactPage() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-grow pt-20">
//         <section className="bg-gradient-to-br from-orange-400 to-amber-400 py-24 min-h-[80vh] flex items-center">
//           <div className="container mx-auto px-4">
//             <div className="grid lg:grid-cols-2 gap-12 items-stretch">
//               <div className="space-y-12 py-8">
//                 <div className="space-y-6">
//                   <h2 className="text-7xl font-extrabold text-white">
//                     Get In <span className="text-slate-800">Touch</span>
//                   </h2>
//                   <p className="text-white/90 text-xl leading-relaxed max-w-lg">
//                     Ready to streamline your license acquisition process? Contact us today and let's discuss how we can
//                     help your business grow.
//                   </p>
//                 </div>

//                 <div className="space-y-6">
//                   {[
//                     {
//                       icon: MapPin,
//                       label: "Address",
//                       val: "Plot No. 466, New Apollo CHS, 14th road, Khar West, Mumbai-400052",
//                     },
//                     { icon: Phone, label: "Phone", val: "+91 98765 43210" },
//                     { icon: Mail, label: "Email", val: "info@liaisonbank.com" },
//                   ].map((item, i) => (
//                     <div key={i} className="flex items-center gap-6 group">
//                       <div className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:bg-white/40 transition-all">
//                         <item.icon className="h-8 w-8 text-white" />
//                       </div>
//                       <div className="space-y-1">
//                         <p className="text-white/70 font-bold uppercase tracking-widest text-xs">{item.label}</p>
//                         <p className="text-white text-lg font-medium">{item.val}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="bg-white rounded-[40px] p-10 shadow-2xl shadow-orange-900/20">
//                 <h3 className="text-3xl font-bold text-slate-800 mb-8">Send us a message</h3>
//                 <form className="space-y-6">
//                   <div className="grid md:grid-cols-2 gap-6">
//                     <div className="space-y-2">
//                       <label className="text-sm font-bold text-slate-500 uppercase">Full Name *</label>
//                       <input
//                         type="text"
//                         placeholder="John Doe"
//                         className="w-full h-14 px-6 rounded-xl border border-slate-100 bg-slate-50 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label className="text-sm font-bold text-slate-500 uppercase">Email Address *</label>
//                       <input
//                         type="email"
//                         placeholder="john@example.com"
//                         className="w-full h-14 px-6 rounded-xl border border-slate-100 bg-slate-50 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
//                       />
//                     </div>
//                   </div>
//                   <div className="space-y-2">
//                     <label className="text-sm font-bold text-slate-500 uppercase">Phone Number</label>
//                     <input
//                       type="tel"
//                       placeholder="+91 98765 43210"
//                       className="w-full h-14 px-6 rounded-xl border border-slate-100 bg-slate-50 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <label className="text-sm font-bold text-slate-500 uppercase">Message *</label>
//                     <textarea
//                       placeholder="Tell us about your licensing needs..."
//                       rows={4}
//                       className="w-full p-6 rounded-xl border border-slate-100 bg-slate-50 focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
//                     ></textarea>
//                   </div>
//                   <Button className="w-full h-16 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg rounded-xl shadow-xl flex items-center justify-center gap-3">
//                     Send Message <Send className="h-5 w-5" />
//                   </Button>
//                 </form>
//               </div>
//             </div>
//           </div>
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
import { MapPin, Phone, Mail, Send, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    val: "Plot No. 466, New Apollo CHS, 14th road, Khar West, Mumbai-400052",
  },
  { icon: Phone, label: "Phone", val: "+91 98765 43210" },
  { icon: Mail, label: "Email", val: "info@liaisonbank.com" },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <Header />

      <main className="flex-grow pt-0">
        {/* Hero / Contact Section */}
        <section className="bg-gradient-to-br from-orange-400 to-amber-400 py-32 min-h-[90vh] flex items-center relative overflow-hidden">
          {/* Animated background blobs */}
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 h-96 w-96 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-0 h-96 w-96 bg-white/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Side - Text & Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="space-y-12"
              >
                <div className="space-y-8">
                  <motion.span
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-md text-white font-bold text-sm tracking-wider"
                  >
                    <Sparkles className="h-5 w-5" />
                    GET IN TOUCH
                  </motion.span>

                  <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-6xl md:text-7xl font-extrabold text-white leading-tight"
                  >
                    Get In <br />
                    <span className="text-slate-900">Touch</span>
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.9 }}
                    className="text-white/90 text-xl leading-relaxed max-w-lg"
                  >
                    Ready to streamline your license acquisition process? Contact us today and let's discuss how we can help your business grow seamlessly.
                  </motion.p>
                </div>

                {/* Contact Details */}
                <div className="space-y-8">
                  {contactInfo.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + i * 0.15, duration: 0.7 }}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-6 group"
                    >
                      <div className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:bg-white/40 group-hover:scale-110 transition-all duration-500 shadow-lg">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-white/70 font-bold uppercase tracking-widest text-xs">
                          {item.label}
                        </p>
                        <p className="text-white text-lg font-semibold">{item.val}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right Side - Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="bg-white rounded-[40px] p-10 lg:p-12 shadow-2xl shadow-orange-900/30"
              >
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl font-bold text-slate-800 mb-10"
                >
                  Send us a message
                </motion.h3>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 uppercase">Full Name *</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full h-14 px-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 uppercase">Email Address *</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full h-14 px-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
                      />
                    </motion.div>
                  </div>

                  <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
                    />
                  </motion.div>

                  <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase">Message *</label>
                    <textarea
                      placeholder="Tell us about your licensing needs..."
                      rows={5}
                      className="w-full p-6 rounded-xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all resize-none"
                    />
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="w-full h-16 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl rounded-xl shadow-2xl flex items-center justify-center gap-4 transition-all">
                      Send Message <Send className="h-6 w-6" />
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Simple CTA Footer Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container mx-auto px-4 space-y-6"
          >
            <h3 className="text-4xl md:text-5xl font-extrabold">
              We’re Here to Help You Succeed
            </h3>
            <p className="text-xl max-w-2xl mx-auto">
              Reach out today — your business growth starts with one message.
            </p>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}