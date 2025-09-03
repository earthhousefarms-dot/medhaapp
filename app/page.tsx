"use client";

import { motion } from 'framer-motion';
import { Brain, Sparkles, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In production, save email to database
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Brain className="w-20 h-20 text-cyan-400" />
              <Sparkles className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
            </div>
          </div>
          
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Medha
            </span>
            <span className="text-white">.app</span>
          </h1>
          
          {/* Tagline */}
          <p className="text-xl md:text-2xl text-slate-300 mb-4">
            Mensa for South Asia
          </p>
          
          {/* Description */}
          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
            A community of exceptional minds. Test your IQ, solve lateral thinking challenges, 
            and connect with fellow Medhabees across South Asia.
          </p>

          {/* Coming Soon Badge */}
          <div className="inline-block mb-12">
            <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur rounded-full px-6 py-2 border border-cyan-500/30">
              <p className="text-cyan-400 font-semibold">Coming Soon</p>
            </div>
          </div>

          {/* Email Signup */}
          <div className="max-w-md mx-auto">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 rounded-lg font-semibold transition flex items-center justify-center"
                >
                  Get Early Access
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-green-400 font-semibold"
              >
                ✓ Thank you! We&apos;ll notify you when we launch.
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-16 text-sm text-slate-500">
            <p>© 2024 Medha.app - Nurturing Brilliance in South Asia</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}