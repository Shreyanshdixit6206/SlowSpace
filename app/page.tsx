"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/ui/ContactModal";
import { useAppStore } from "@/store/useAppStore";
import { TestimonialChart } from "@/components/sections/TestimonialChart";

// Scroll reveal variants
const revealVariants: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function AnimatedStat({ value, suffix, label }: { value: number, suffix: string, label: string }) {
  const ref = React.useRef(null);
  const { useInView, animate } = require("framer-motion");
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest: number) => setDisplayValue(Math.floor(latest))
      });
    }
  }, [isInView, value, animate]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <span className="text-5xl md:text-6xl font-light leading-none mb-3 text-[#CFA75E] drop-shadow-[0_0_15px_rgba(207,167,94,0.15)]">
        {displayValue}{suffix}
      </span>
      <span className="text-sm text-[#9A9A9A] uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { openLeadModal } = useAppStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Navbar />
      
      <main className="w-full">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center pt-[120px] pb-20 w-full max-w-[1200px] mx-auto px-[5%] z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-[800px]"
          >
            <motion.h1 variants={revealVariants} className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              Stop Losing Leads.<br />
              <span className="bg-gradient-to-br from-white to-[#7a7a7a] bg-clip-text text-transparent">Start Converting.</span>
            </motion.h1>
            <motion.p variants={revealVariants} className="text-xl md:text-2xl text-[#9A9A9A] mb-10 max-w-[600px] leading-relaxed">
              We build intelligent, silent AI systems that capture, qualify, and convert leads while you focus on scaling your business.
            </motion.p>
            <motion.div variants={revealVariants} className="flex flex-wrap gap-4">
              <Button onClick={openLeadModal} variant="primary">Automate My Business</Button>
              <Button href="#how-it-works" variant="secondary">See How It Works</Button>
            </motion.div>
          </motion.div>
        </section>

        {/* PROBLEM SECTION */}
        <section id="features" className="py-[120px] w-full max-w-[1200px] mx-auto px-[5%] relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="max-w-[700px] mb-16 text-left"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">You're Bleeding Revenue.</h2>
            <p className="text-lg text-[#9A9A9A]">Your current systems aren't keeping up. Here is where the leaks are happening:</p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { idx: "01", title: "Slow Response Times", desc: "Leads go cold in minutes. If you aren't responding instantly, your competitors are." },
              { idx: "02", title: "Unqualified Meetings", desc: "Your calendar is full of people who can't afford you or aren't a fit. Time wasted." },
              { idx: "03", title: "Manual Data Entry", desc: "You're spending hours moving data between CRMs instead of closing deals." },
              { idx: "04", title: "Inconsistent Follow-ups", desc: "Leads slip through the cracks because humans forget. AI never forgets." }
            ].map((problem, i) => (
              <motion.div key={i} variants={revealVariants} className="bg-gradient-to-br from-[rgba(30,10,60,0.1)] to-[rgba(18,18,20,0.6)] border border-white/5 rounded-2xl p-10 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-[#CFA75E]/40">
                <span className="text-xl text-[#CFA75E] font-semibold mb-6 opacity-80">{problem.idx}</span>
                <div>
                  <h3 className="text-2xl font-medium mb-3">{problem.title}</h3>
                  <p className="text-[#9A9A9A] text-[0.95rem] m-0">{problem.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* PROCESS SECTION */}
        <section id="how-it-works" className="py-[120px] w-full max-w-[1200px] mx-auto px-[5%] relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="text-center max-w-[700px] mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">The Silent <span className="text-[#CFA75E]">Loom</span> Process</h2>
            <p className="text-lg text-[#9A9A9A]">We weave intelligence straight into your existing workflows.</p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-4"
          >
            {[
              { step: 1, title: "Audit", desc: "We analyze your bottlenecks." },
              { step: 2, title: "Weave", desc: "We build custom AI agents." },
              { step: 3, title: "Deploy", desc: "Silent integration to CRM." },
              { step: 4, title: "Scale", desc: "You close more deals." }
            ].map((item, i) => (
              <React.Fragment key={i}>
                <motion.div variants={revealVariants} className="flex flex-row md:flex-col items-center flex-1 w-full text-left md:text-center gap-6 md:gap-0">
                  <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-[#121214] border border-white/5 flex items-center justify-center text-xl font-bold md:mb-5 relative overflow-hidden group">
                    {/* Pulsing rings for nodes */}
                    <div className="absolute inset-0 border border-purple-500/0 rounded-full group-hover:animate-[pulse-node_2s_infinite]" />
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1 text-white">{item.title}</h4>
                    <p className="text-sm text-[#9A9A9A]">{item.desc}</p>
                  </div>
                </motion.div>
                
                {/* Connector Line */}
                {i < 3 && (
                  <div className="hidden md:block flex-1 h-[1px] bg-white/5 relative overflow-hidden min-w-[30px] -mt-[60px]">
                    <motion.div 
                      className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-purple-500/80 to-transparent"
                      animate={{ left: "200%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                )}
                {i < 3 && (
                  <div className="md:hidden w-[1px] h-[40px] bg-white/5 ml-[29px] relative overflow-hidden">
                    <motion.div 
                      className="absolute top-[-100%] left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-purple-500/80 to-transparent"
                      animate={{ top: "200%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </section>

        {/* RESULTS SECTION */}
        <section className="py-[80px] border-y border-white/5 bg-[radial-gradient(ellipse_at_center,rgba(30,10,60,0.2)_0%,transparent_70%)] relative z-10 w-full">
          <div className="max-w-[1200px] mx-auto px-[5%] flex justify-around items-center flex-wrap gap-10">
            <AnimatedStat value={3} suffix="x" label="Lead Response Speed" />
            <AnimatedStat value={85} suffix="%" label="Qualification Rate" />
            <AnimatedStat value={24} suffix="/7" label="Silent Operation" />
          </div>
        </section>

        {/* --- TESTIMONIAL & IMPACT SECTION --- */}
        <TestimonialChart />

        {/* --- FOUNDERS SECTION --- */}
        <section id="founders" className="py-[120px] w-full max-w-[1200px] mx-auto px-[5%] relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="text-center max-w-[700px] mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">The Minds Behind the Silence.</h2>
            <p className="text-lg text-[#9A9A9A]">We engineer systems that speak for themselves.</p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col gap-6 max-w-[900px] mx-auto"
          >
            {[
              { 
                name: "Krishna Mohan Awasthi", 
                role: "Founder & Lead Architect", 
                img: "/krishna.jpeg",
                desc: "Specializing in high-performance system architecture and AI orchestrations. Krishna builds the invisible structures that seamlessly capture leads and automate complex workflows with zero downtime."
              },
              { 
                name: "Shreyansh Dixit", 
                role: "Co-Founder & Product Lead", 
                img: "/shreyansh.jpeg",
                desc: "Expert in UX design, product strategy, and frontend engineering. Shreyansh ensures our AI systems are not only brutally effective but perfectly integrated into premium, conversion-optimized interfaces."
              }
            ].map((founder, i) => (
              <motion.div 
                key={i} 
                variants={revealVariants} 
                className="bg-white/[0.02] border border-white/5 rounded-[24px] p-8 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-8 transition-all hover:-translate-y-1 hover:bg-white/[0.03] hover:border-white/10 group text-left"
              >
                <div className="shrink-0 w-[140px] h-[140px] rounded-full border-2 border-white/[0.08] p-1 overflow-hidden bg-[#121214]">
                  <img src={founder.img} alt={founder.name} className="w-full h-full object-cover object-top rounded-full grayscale opacity-90 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100" />
                </div>
                
                {/* Note: text-justify ensures perfect alignment across the paragraph. w-full ensures text doesn't break arbitrarily. */}
                <div className="flex flex-col w-full text-center md:text-left">
                  <h3 className="text-2xl font-semibold mb-1 text-white">{founder.name}</h3>
                  <span className="text-[#CFA75E] text-sm font-medium mb-4 block">{founder.role}</span>
                  <p className="text-[#9A9A9A] text-[0.95rem] leading-[1.7] md:text-justify m-0 w-full max-w-none">
                    {founder.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* PRICING / INVESTMENT SECTION - FIXED ALIGNMENT */}
        <section id="pricing" className="py-[120px] w-full max-w-[1200px] mx-auto px-[5%] relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="text-center max-w-[700px] mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Investment.</h2>
            <p className="text-lg text-[#9A9A9A]">Stop paying for hours. Pay for outcomes.</p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px] mx-auto"
          >
            {[
              {
                title: "Agent Deployment",
                desc: "One-off custom AI agent build.",
                features: ["Custom Bot Training", "CRM Integration", "Single Channel Deployment", "1 Month Support"],
                button: "Get Quote",
                outline: true
              },
              {
                title: "Full Automation Partner",
                desc: "Complete end-to-end automation infrastructure.",
                features: ["Omni-channel Agents", "Advanced Data Routing", "Predictive Analytics", "24/7 Priority Support", "Continuous Optimization"],
                button: "Apply For Partnership",
                outline: false
              }
            ].map((plan, i) => (
              <motion.div 
                key={i} 
                variants={revealVariants} 
                className={`bg-[#121214] rounded-2xl p-10 flex flex-col transition-all duration-400 text-left border ${plan.outline ? 'border-white/5 hover:border-white/15' : 'border-[#CFA75E]/40 shadow-[0_0_30px_rgba(207,167,94,0.1)] hover:-translate-y-2'}`}
              >
                <div className="border-b border-white/5 pb-8 mb-8 text-left w-full">
                  <h3 className="text-2xl font-semibold mb-2">{plan.title}</h3>
                  <p className="text-[#9A9A9A] text-sm m-0">{plan.desc}</p>
                </div>
                
                <ul className="flex-1 flex flex-col gap-4 mb-10 w-full text-left">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="text-[#9A9A9A] text-[0.95rem] flex items-start gap-4">
                      {/* Consistent bullet perfectly aligned */}
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 block ${plan.outline ? 'bg-[#9A9A9A]' : 'bg-[#CFA75E]'}`} />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button onClick={openLeadModal} variant={plan.outline ? "outline" : "primary"} className="w-full">
                  {plan.button}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </section>

      </main>
      
      <Footer />
      <ContactModal />
    </>
  );
}
