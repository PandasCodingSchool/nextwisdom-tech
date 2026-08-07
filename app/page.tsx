'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="pt-20 bg-[#060913] min-h-screen overflow-hidden relative">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-orange-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-20 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">Smart Solutions, Smarter Tomorrow</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                Smart Solutions,
                <span className="block text-gradient mt-2">
                  Smarter Tomorrow
                </span>
              </h1>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-lg">
                Transform your business with cutting-edge technology solutions. 
                We deliver innovative software, robust apps, and smart cloud architectures that drive growth and efficiency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/services"
                  className="btn-primary text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-300 text-center"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="border border-white/10 bg-white/5 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 text-center backdrop-blur-md"
                >
                  Get Started
                </Link>
              </div>
            </div>

            {/* Hero Image / Illustration */}
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <div className="relative">
                {/* Outer Glow Wrapper */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl filter blur-2xl opacity-20 animate-pulse"></div>
                <div className="relative w-full h-[400px] rounded-2xl overflow-hidden glass-card p-6 flex flex-col justify-between border border-white/10">
                  {/* Mock Code Editor Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex space-x-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-red-500/80"></span>
                      <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80"></span>
                      <span className="w-3.5 h-3.5 rounded-full bg-green-500/80"></span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-mono">nextwisdom.ts</span>
                  </div>
                  {/* Mock Code Lines */}
                  <div className="font-mono text-xs text-cyan-400 space-y-2.5 flex-grow pt-6 overflow-hidden select-none">
                    <p className="text-purple-400"><span className="text-blue-400">const</span> nextwisdom <span className="text-white">=</span> <span className="text-blue-400">new</span> <span className="text-yellow-400">TechInnovator</span><span className="text-white">()</span></p>
                    <p className="pl-4 text-gray-500 italic">// Delivering modern digital transformation</p>
                    <p className="pl-4 text-white">nextwisdom.<span className="text-yellow-400">buildSolutions</span><span className="text-cyan-400">({`{`}</span></p>
                    <p className="pl-8 text-cyan-400">strategy: <span className="text-green-400">&quot;AI & Analytics&quot;</span>,</p>
                    <p className="pl-8 text-cyan-400">development: <span className="text-green-400">&quot;Next.js & Cloud&quot;</span>,</p>
                    <p className="pl-8 text-cyan-400">socialImpact: <span className="text-blue-400">true</span></p>
                    <p className="pl-4 text-cyan-400">{`})`}</p>
                    <p className="text-purple-400">nextwisdom.<span className="text-yellow-400">launch</span><span className="text-white">()</span></p>
                  </div>
                  {/* Floating abstract code graphics */}
                  <div className="absolute right-6 bottom-6 w-32 h-32 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-full opacity-10 blur-xl animate-pulse"></div>
                  <div className="absolute right-6 bottom-6 border border-cyan-500/30 bg-cyan-950/40 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg animate-bounce duration-[3000ms]">
                    <span className="text-xs text-cyan-300 font-bold font-mono">Success Rate: 98%</span>
                  </div>
                </div>
                {/* Floating Badges */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/30 animate-bounce">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30 animate-pulse">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Why Choose Nextwisdom Tech?</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We combine innovation, technical expertise, and dedicated support to deliver exceptional digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Fast Development</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Rapid prototyping and agile methodologies ensure quick delivery of clean, maintainable software without compromise.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Secure Solutions</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Enterprise-grade security measures and industry compliance standards protect your data at rest and in transit.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Expert Team</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Dedicated engineering specialists with deep expertise in modern tech stacks, cloud platforms, and AI integrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Our Impact & Achievements</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Delivering meaningful software that drives growth, helps communities, and creates shared value.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div className="text-4xl font-extrabold text-white mb-1">1000+</div>
              <div className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Lives Impacted</div>
            </div>

            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="w-16 h-16 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="text-4xl font-extrabold text-white mb-1">15+</div>
              <div className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Community Projects</div>
            </div>

            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="text-4xl font-extrabold text-white mb-1">500+</div>
              <div className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Students Mentored</div>
            </div>

            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-4xl font-extrabold text-white mb-1">98%</div>
              <div className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Client Satisfaction</div>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full filter blur-xl group-hover:bg-cyan-500/10 transition-colors"></div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cyan-500/15 border border-cyan-500/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Rural Education Platform</h3>
                  <p className="text-gray-400 text-sm mb-3">
                    Developed an accessible e-learning platform serving 300+ students in remote areas, providing quality education resources and virtual classrooms.
                  </p>
                  <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">Education • Community Impact</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full filter blur-xl group-hover:bg-orange-500/10 transition-colors"></div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-500/15 border border-orange-500/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Healthcare Access App</h3>
                  <p className="text-gray-400 text-sm mb-3">
                    Created a mobile health platform connecting rural communities with healthcare professionals, facilitating 500+ consultations and health screenings.
                  </p>
                  <div className="text-xs text-orange-400 font-semibold uppercase tracking-wider">Healthcare • Mobile Tech</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values & Commitment */}
      <section className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Our Values & Commitment</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Built on trust, integrity, and an unwavering commitment to tech-for-good impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center glass-card p-8 rounded-2xl group">
              <div className="w-20 h-20 bg-cyan-500/10 border border-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Trustworthy</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We build lasting relationships through transparency, reliability, and consistent delivery of our promises.
              </p>
            </div>

            <div className="text-center glass-card p-8 rounded-2xl group">
              <div className="w-20 h-20 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Faithful</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Committed to our mission and clients, we remain steadfast in delivering quality solutions that create positive change.
              </p>
            </div>

            <div className="text-center glass-card p-8 rounded-2xl group">
              <div className="w-20 h-20 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Community-Focused</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every project is driven by our commitment to uplift communities and create meaningful digital infrastructure.
              </p>
            </div>
          </div>

          {/* Partnership Commitment */}
          <div className="glass-card p-10 rounded-2xl border border-white/10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 pointer-events-none"></div>
            <div className="w-14 h-14 bg-cyan-500/15 border border-cyan-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Partnership Promise</h3>
            <p className="text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
              When you work with Nextwisdom Tech, you&apos;re gaining a dedicated co-creator 
              committed to your operational success and the positive ecosystem impact we can establish together.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">What Our Partners Say</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Real stories from organizations and communities we&apos;ve had the privilege to serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex text-orange-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                  &quot;Nextwisdom Tech transformed our rural education initiative. Their platform now serves over 200 students 
                  in remote areas, making quality education accessible to communities that never had such opportunities before.&quot;
                </p>
              </div>
              <div className="flex items-center mt-auto">
                <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full flex items-center justify-center mr-4 text-white font-bold text-sm">
                  DR
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Dr. Priya Sharma</div>
                  <div className="text-gray-400 text-xs">Director, Rural Education Foundation</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex text-orange-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                  &quot;The healthcare access app they developed for our NGO has been a game-changer. We&apos;ve connected over 400 
                  patients with medical professionals, bridging the healthcare gap in underserved communities.&quot;
                </p>
              </div>
              <div className="flex items-center mt-auto">
                <div className="w-10 h-10 bg-gradient-to-tr from-orange-400 to-red-600 rounded-full flex items-center justify-center mr-4 text-white font-bold text-sm">
                  MK
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Mr. Kiran Mehta</div>
                  <div className="text-gray-400 text-xs">CEO, HealthBridge NGO</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex text-orange-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                  &quot;Working with Nextwisdom Tech has been exceptional. Their commitment to ethical technology and 
                  community empowerment aligns perfectly with our values. They delivered beyond our expectations.&quot;
                </p>
              </div>
              <div className="flex items-center mt-auto">
                <div className="w-10 h-10 bg-gradient-to-tr from-purple-400 to-indigo-600 rounded-full flex items-center justify-center mr-4 text-white font-bold text-sm">
                  AS
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Anita Singh</div>
                  <div className="text-gray-400 text-xs">Program Manager, Tech for Good Initiative</div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial CTA Card */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl opacity-10 filter blur-xl"></div>
            <div className="relative glass-card p-10 rounded-2xl border border-white/10 text-center max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Create Your Success Story?</h3>
              <p className="text-gray-300 text-sm max-w-xl mx-auto mb-6">
                Join our roster of satisfied partners and let's craft customized digital platforms tailored specifically for your target audience.
              </p>
              <Link
                href="/contact"
                className="btn-primary px-8 py-3 rounded-full text-sm font-semibold inline-block hover:scale-105 transition-transform"
              >
                Start Your Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative border-t border-white/5 bg-[#03060f]">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-extrabold text-white mb-6 tracking-tight">Ready to Transform Your Business?</h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s discuss how our software services, experienced developers, and digital strategy can accelerate your operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn-primary text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg shadow-cyan-500/20 transform hover:scale-105 transition-all duration-300"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="border border-white/10 bg-white/5 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

