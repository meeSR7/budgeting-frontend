"use client";

import Link from "next/link";
import { useState, useEffect, useRef, ReactNode } from "react";
import { motion, useMotionValue, useTransform, useMotionTemplate } from "framer-motion";
import { Zap, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import Navbar from "./components/navbar";

// Grid Background Component
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950" />
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Animated gradient blobs */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-5"
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -30, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-5"
        animate={{
          x: [0, -40, 40, 0],
          y: [0, 40, -40, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-5"
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 30, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
      />
    </div>
  );
}

// Magnetic Button Component
function MagneticButton({ children, href }: { children: ReactNode; href: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = (e.clientX - centerX) * 0.2;
    const distY = (e.clientY - centerY) * 0.2;
    x.set(distX);
    y.set(distY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
    >
      <Link
        href={href}
        className="group bg-linear-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200 inline-flex items-center gap-2"
      >
        {children}
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}

// Floating Dashboard Mockup
function FloatingDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="hidden lg:block"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative w-96 h-96 bg-linear-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden"
      >
        {/* Mock Dashboard Content */}
        <div className="p-6 h-full flex flex-col justify-between">
          <div>
            <div className="h-2 bg-slate-700/50 rounded w-1/3 mb-4"></div>
            <div className="space-y-3">
              <div className="h-2 bg-linear-to-r from-blue-500/50 to-transparent rounded w-2/3"></div>
              <div className="h-2 bg-linear-to-r from-purple-500/50 to-transparent rounded w-1/2"></div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="h-2 bg-slate-700/50 rounded w-1/3"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <div className="h-2 bg-slate-700/50 rounded w-2/5"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Cursor Glow Effect for CTA
function CursorGlowCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.1), transparent 80%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ background }}
      className="relative w-full h-full transition-colors duration-300"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center"
      >
        <h3 className="text-4xl font-bold mb-4 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Ready to Transform Your Finances?
        </h3>
        <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Join thousands of users who are already saving smarter with Centsible
        </p>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            href="/register"
            className="inline-flex items-center bg-white text-slate-950 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-200 gap-2"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Bento Grid Feature Card
function BentoCard({
  icon: Icon,
  title,
  description,
  delay,
  colSpan = 1,
}: {
  icon: typeof Zap;
  title: string;
  description: string;
  delay: number;
  colSpan?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)",
      }}
      className={`group bg-slate-800/40 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 col-span-${colSpan}`}
    >
      <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h4 className="text-xl font-bold text-gray-100 mb-3">{title}</h4>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

// Main Page Component
export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      <GridBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm font-medium text-gray-300 mb-8 border border-slate-700/50"
                whileHover={{ scale: 1.05 }}
              >
                <motion.span className="w-2 h-2 bg-green-500 rounded-full mr-2" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                AI-Powered Financial Management
              </motion.div>

              <h2 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="inline"
                >
                  Master Your{" "}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                >
                  Finances
                </motion.div>
              </h2>

              <motion.p
                className="text-xl text-gray-400 mb-12 max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Transform your financial habits with intelligent expense tracking, predictive analytics,
                and personalized insights that help you save more and spend smarter.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <MagneticButton href="/register">Start Your Journey</MagneticButton>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/login"
                    className="group bg-slate-800/50 backdrop-blur-sm text-gray-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-700 hover:shadow-lg border border-slate-700 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    Sign In
                  </Link>
                </motion.div>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-8 mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {[
                  { value: "10K+", label: "Active Users" },
                  { value: "$2M+", label: "Saved" },
                  { value: "4.9★", label: "Rating" },
                ].map((stat, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.1 }} className="text-center">
                    <div className="text-3xl font-bold text-gray-100">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Floating Dashboard */}
            <FloatingDashboard />
          </div>
        </div>
      </section>

      {/* Features Section - Bento Grid */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-5xl font-bold text-gray-100 mb-4">
              Everything You Need
            </h3>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Powerful features designed to give you complete control over your financial future
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard
              icon={Zap}
              title="Smart Expense Tracking"
              description="Automatically categorize and track your expenses with AI-powered recognition. Never miss a transaction again."
              delay={0}
              colSpan={1}
            />
            <BentoCard
              icon={TrendingUp}
              title="Advanced Analytics"
              description="Visualize your spending patterns with beautiful charts and get deep insights into your financial habits."
              delay={0.1}
              colSpan={1}
            />
            <BentoCard
              icon={Sparkles}
              title="AI-Powered Insights"
              description="Receive personalized recommendations and alerts to help you save money and achieve your goals."
              delay={0.2}
              colSpan={1}
            />
            <BentoCard
              icon={Zap}
              title="Real-time Notifications"
              description="Get instant alerts for unusual spending patterns and budget milestones to stay in control."
              delay={0.3}
              colSpan={1}
            />
            <BentoCard
              icon={TrendingUp}
              title="Budget Planning Tools"
              description="Create and manage multiple budgets with smart recommendations based on your spending history."
              delay={0.4}
              colSpan={1}
            />
            <BentoCard
              icon={Sparkles}
              title="Goal Tracking"
              description="Set financial goals and watch them come to life with our intuitive progress tracking system."
              delay={0.5}
              colSpan={1}
            />
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-linear-to-r from-blue-600/20 to-purple-600/20 rounded-3xl p-12 text-white relative overflow-hidden border border-slate-700/50 backdrop-blur-md"
          >
            <CursorGlowCTA />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-900/50 backdrop-blur-sm border-t border-slate-700/50 py-8 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-linear-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-gray-100">Centsible</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2026 Centsible. Built with ❤️ for better financial futures.
          </p>
        </motion.div>
      </footer>
    </div>
  );
}