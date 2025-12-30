'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Smartphone, ArrowRight, Library } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10"
      />

      <div className="container px-4 text-center z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-pink opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-pink"></span>
          </span>
          <span className="text-sm font-medium text-foreground-muted">Study Material for Class 10 is Live!</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-bold tracking-tight mb-8 max-w-5xl mx-auto leading-tight"
        >
          <span className="text-white">Unlock Your Potential with </span>
          <span className="text-gradient block mt-2">Infinity Education</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Premium study resources designed for the modern student. Access NCERTs like never before.
          Simple. Fast. Beautiful.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link
            href="/study-material/class-10"
            className="w-full sm:w-auto h-12 px-8 rounded-full bg-primary text-white font-medium flex items-center justify-center hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 gap-2"
          >
            Start Learning
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#features"
            className="w-full sm:w-auto h-12 px-8 rounded-full bg-white/5 border border-white/10 text-white font-medium flex items-center justify-center hover:bg-white/10 transition-all hover:-translate-y-1"
          >
            Explore Features
          </Link>
        </motion.div>

        {/* Feature Highlights Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-24 w-full max-w-6xl glass-panel p-8 md:p-12 text-left relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-2xl border border-primary/20">
                <Library className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Comprehensive NCERTs</h3>
              <p className="text-foreground-muted leading-relaxed">High-quality PDFs optimized for all devices. Read comfortably on your phone.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary text-2xl border border-secondary/20">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Blazing Fast</h3>
              <p className="text-foreground-muted leading-relaxed">Instant loading with no ads or distractions. Get to your study material in seconds.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-accent-pink/10 flex items-center justify-center text-accent-pink text-2xl border border-accent-pink/20">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Premium Experience</h3>
              <p className="text-foreground-muted leading-relaxed">A beautiful interface that makes studying feel less like a chore and more like a journey.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
