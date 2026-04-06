"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    quote: "Our lead response time dropped from 4 hours to 30 seconds. The AI agents closed 3 deals in the first week while we were asleep. SilentLoom's execution is flawless.",
    author: "Arjun Verma",
    title: "Director of Sales, FinTech Nexus",
    image: "/arjun.png"
  },
  {
    quote: "We were bleeding revenue because our CRM data entry was manual and messy. Krishna and Shreyansh wove a system that automated our entire pipeline. Incredible ROI.",
    author: "Sarah Jenkins",
    title: "Operations Head, Zenith Realty",
    image: "/sarah.png"
  }
];

const chartData = [
  { label: 'Lead Response Time', before: 90, after: 3, unit: 'mins' },
  { label: 'Qualified Meetings', before: 20, after: 85, unit: '%' },
  { label: 'Manual Work', before: 100, after: 10, unit: 'hrs' },
];

export function TestimonialChart() {
  const chartRef = useRef(null);
  const isChartInView = useInView(chartRef, { once: true, margin: "-100px" });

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
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <section className="py-[120px] w-full max-w-[1200px] mx-auto px-[5%] relative z-10 border-t border-white/5 mt-[80px]">
      
      <motion.div 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
        className="text-center max-w-[700px] mx-auto mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">The Impact.</h2>
        <p className="text-lg text-[#9A9A9A]">Real business metrics from systems we've deployed.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Testimonials Stack */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              variants={revealVariants}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-8 hover:bg-white/[0.03] hover:border-white/15 transition-all"
            >
              <div className="text-[#CFA75E] text-4xl leading-none opacity-50 mb-2">"</div>
              <p className="text-[#EDEDED] text-[1.05rem] leading-relaxed mb-6 italic">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[#CFA75E]/30 shrink-0 overflow-hidden relative">
                  <img src={t.image} alt={t.author} className="w-full h-full object-cover object-top scale-[1.35] origin-top" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">{t.author}</h4>
                  <p className="text-[#9A9A9A] text-xs">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Bar Chart for Executives */}
        <motion.div 
          ref={chartRef}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-[#121214] border border-white/5 rounded-3xl p-8 lg:p-10 shadow-[0_0_50px_rgba(30,10,60,0.2)]"
        >
          <div className="flex justify-between items-end mb-8 relative">
            <div>
              <h3 className="text-xl font-semibold mb-1">Performance Metrics</h3>
              <p className="text-sm text-[#9A9A9A]">Average before & after deploying SilentLoom Ai</p>
            </div>
            
            <div className="flex gap-4">
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="w-3 h-3 rounded-sm bg-white/10" />
                <span className="text-xs text-[#9A9A9A]">Before</span>
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="w-3 h-3 rounded-sm bg-[#CFA75E]" />
                <span className="text-xs text-[#9A9A9A]">After Ai</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 w-full mt-10">
            {chartData.map((data, idx) => (
              <div key={idx} className="w-full">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-white">{data.label}</span>
                </div>
                
                <div className="relative w-full bg-transparent flex flex-col justify-center gap-3">
                  
                  {/* Before Bar */}
                  <div className="flex items-center w-full gap-3">
                    <div className="flex-1 bg-white/5 rounded-full h-3.5 relative overflow-hidden flex items-center">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-white/20 rounded-full"
                        initial={{ width: 0 }}
                        animate={isChartInView ? { width: `${Math.min(data.before, 100)}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.2 + (idx * 0.2), ease: "easeOut" }}
                      />
                    </div>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={isChartInView ? { opacity: 1 } : {opacity: 0}}
                      transition={{ delay: 1.7 }}
                      className="text-xs text-white/50 font-mono w-12 text-right shrink-0"
                    >
                      {data.before}{data.unit}
                    </motion.span>
                  </div>
                  
                  {/* After AI Bar */}
                  <div className="flex items-center w-full gap-3">
                    <div className="flex-1 bg-white/5 rounded-full h-3.5 relative overflow-hidden flex items-center">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#CFA75E] to-[#E3C386] rounded-full"
                        initial={{ width: 0 }}
                        animate={isChartInView ? { width: `${Math.min(data.after, 100)}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.4 + (idx * 0.2), ease: "easeOut" }}
                      />
                    </div>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={isChartInView ? { opacity: 1 } : {opacity: 0}}
                      transition={{ delay: 1.7 }}
                      className="text-xs text-[#CFA75E] font-bold font-mono w-12 text-right shrink-0"
                    >
                      {data.after}{data.unit}
                    </motion.span>
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
          
        </motion.div>

      </div>
    </section>
  );
}
