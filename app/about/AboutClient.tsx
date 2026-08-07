'use client';

import { useState, useEffect } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="pt-20 bg-[#060913] min-h-screen overflow-hidden relative">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative py-24">
        {/* Glow effects */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">Who We Are</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              About <span className="text-gradient">Nextwisdom Tech</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
              We are passionate technologists dedicated to creating innovative solutions that transform businesses and drive digital evolution.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-white mb-6 tracking-tight">Our Story</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Founded with a vision to bridge the gap between cutting-edge technology and practical business solutions, 
                Nextwisdom Tech has grown from a small team of passionate developers to a leading software company.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Our journey began with a simple belief: technology should empower businesses, not complicate them. 
                Today, we continue to uphold this philosophy while pushing the boundaries of what&apos;s possible in the digital realm.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center glass-card p-4 rounded-xl">
                  <div className="text-3xl font-extrabold text-cyan-400">50+</div>
                  <div className="text-gray-400 text-xs mt-1 font-semibold uppercase tracking-wider">Projects Completed</div>
                </div>
                <div className="text-center glass-card p-4 rounded-xl">
                  <div className="text-3xl font-extrabold text-purple-400">25+</div>
                  <div className="text-gray-400 text-xs mt-1 font-semibold uppercase tracking-wider">Happy Clients</div>
                </div>
                <div className="text-center glass-card p-4 rounded-xl">
                  <div className="text-3xl font-extrabold text-orange-400">5+</div>
                  <div className="text-gray-400 text-xs mt-1 font-semibold uppercase tracking-wider">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="glass-card p-8 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full min-h-[380px]">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full filter blur-xl"></div>
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span className="text-[10px] font-bold text-cyan-300 tracking-wide uppercase">Founder Profile</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-1">Pankaj Pandey</h3>
                <p className="text-cyan-400 text-sm font-semibold mb-6 uppercase tracking-wider">Founder & Chief Architect</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 italic">
                  &quot;Our mission is to build clean, performant, and purposeful software that solves real structural needs. We think long-term, prioritize software excellence, and empower community infrastructures.&quot;
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                <span className="text-xs bg-white/5 text-gray-300 border border-white/5 px-2.5 py-1 rounded-md">Software Architecture</span>
                <span className="text-xs bg-white/5 text-gray-300 border border-white/5 px-2.5 py-1 rounded-md">AI Integration</span>
                <span className="text-xs bg-white/5 text-gray-300 border border-white/5 px-2.5 py-1 rounded-md">Tech for Good</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Goals */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Vision Statement */}
          <div className="text-center mb-20 glass-card p-10 rounded-2xl border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent pointer-events-none"></div>
            <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight">🔮 Vision Statement</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-300 leading-relaxed font-medium">
                To harness the power of technology to create inclusive, sustainable, and transformative solutions that 
                uplift communities, bridge digital divides, and improve lives across the globe.
              </p>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="text-center mb-24 glass-card p-10 rounded-2xl border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-purple-500/5 pointer-events-none"></div>
            <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight">🎯 Mission Statement</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-300 leading-relaxed font-medium">
                Our mission is to develop and support socially-driven digital solutions that address real-world challenges 
                in areas like education, healthcare, and employment. We aim to collaborate with communities, empower individuals 
                through knowledge and tools, and build a future where technology serves humanity at every level.
              </p>
            </div>
          </div>

          {/* Goals */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white tracking-tight">🏆 Strategic Goals</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Goal 1 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Develop Impactful Technology</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Build open-source or affordable software platforms that solve critical problems in underserved areas 
                (e.g., education access, health services, job opportunities).
              </p>
            </div>

            {/* Goal 2 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Empower Through Education</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Provide mentorship, training, and learning opportunities for students, especially in rural and 
                marginalized communities.
              </p>
            </div>

            {/* Goal 3 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Foster Inclusive Innovation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Collaborate with NGOs, local governments, and grassroots innovators to co-create tech that 
                reflects real needs.
              </p>
            </div>

            {/* Goal 4 */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Promote Ethical AI & Digital Access</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Create transparent, fair, and inclusive AI solutions while advocating for broader access to 
                digital tools and internet connectivity.
              </p>
            </div>
          </div>

          {/* Goal 5 - Full Width */}
          <div className="mt-8">
            <div className="relative overflow-hidden glass-card p-8 rounded-2xl border border-white/10 text-white">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 pointer-events-none"></div>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
                <div className="w-16 h-16 bg-cyan-500/15 border border-cyan-500/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Sustain and Scale Social Impact</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Build a self-sustaining ecosystem that grows through partnerships, funding, and community engagement, 
                    maximizing long-term positive impact across all our initiatives and projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Our Core Values</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              The foundational principles that guide every design, codebase, and strategic partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center glass-card p-8 rounded-2xl group">
              <div className="w-20 h-20 bg-cyan-500/10 border border-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Innovation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We constantly explore new technological horizons and engineering methodologies to deliver optimal developer efficiency.
              </p>
            </div>

            <div className="text-center glass-card p-8 rounded-2xl group">
              <div className="w-20 h-20 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Excellence</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We strive for meticulous execution in every sprint, maintaining strict standards of architecture quality.
              </p>
            </div>

            <div className="text-center glass-card p-8 rounded-2xl group">
              <div className="w-20 h-20 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Collaboration</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We advocate for deep collaborative alignment, working directly as an extension of our client's core operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 border-t border-white/5 relative bg-[#03060f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Meet Our Team</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Talented professionals dedicated to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-2xl text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-105 shadow-md shadow-cyan-500/10">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Leadership Team</h3>
              <p className="text-cyan-400 text-sm font-semibold mb-4 uppercase tracking-wider">Visionary Leaders</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Experienced executives guiding our strategic direction and innovation initiatives.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-105 shadow-md shadow-orange-500/10">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Development Team</h3>
              <p className="text-orange-400 text-sm font-semibold mb-4 uppercase tracking-wider">Technical Experts</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Skilled developers and engineers creating robust, scalable solutions.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-105 shadow-md shadow-purple-500/10">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Support Team</h3>
              <p className="text-purple-400 text-sm font-semibold mb-4 uppercase tracking-wider">Client Champions</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Dedicated professionals ensuring exceptional client experience and satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

