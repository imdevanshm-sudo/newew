import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background-light dark:bg-bg-dark-2 font-newsreader text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
      {/* Cinematic Background Image (Simulating Video) */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80 z-10"></div>
        {/* Grain Overlay */}
        <div className="absolute inset-0 bg-grain z-20 mix-blend-overlay"></div>
        <img
          alt="Cinematic dark moody movie scene with fog and dramatic lighting"
          className="h-full w-full object-cover object-center opacity-80"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOjGAGZoI8neqXzujvNY2SeLbl1iV2EHU7frrejknmRyz5aFa6mpv_9BInC2vRvmKeLyx5__nue11dYurzPc19rRkZFGJUj1yNfSDRCV51GASvtoV0ictWvjCuBhPxyAd03YZpc7OfUPTj7gMh7AZEj-bV_jWy_ZN1RLQC-PE5PCA_6Jl-gn2zu8AMnxzbejI77o0bV0-wT-OnL6voEPGPJrRzNN8Lew45sxVRMILEmljyW9et86LBlsA5_GXtBiaX4YmkxuvrGtA"
        />
      </div>

      {/* Content Wrapper */}
      <div className="relative z-30 flex flex-col min-h-screen">
        {/* Top Navigation */}
        <header className="w-full px-6 py-6 md:px-12 flex items-center justify-between border-b border-white/10 backdrop-blur-sm">
          <Link to="/" className="flex items-center gap-3">
            <span className="material-symbols-outlined text-white text-3xl font-light">
              movie_filter
            </span>
            <h2 className="text-white text-xl md:text-2xl font-bold tracking-wider uppercase">
              SA DIGITAL
            </h2>
          </Link>

          <nav className="hidden md:flex items-center gap-12">
            <Link
              to="/works"
              className="text-slate-300 hover:text-white text-sm font-medium tracking-[0.15em] transition-colors duration-300 relative group"
            >
              WORKS
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary-blue transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/process"
              className="text-slate-300 hover:text-white text-sm font-medium tracking-[0.15em] transition-colors duration-300 relative group"
            >
              PROCESS
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary-blue transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/contact"
              className="text-slate-300 hover:text-white text-sm font-medium tracking-[0.15em] transition-colors duration-300 relative group"
            >
              CONTACT
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary-blue transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          <Link
            to="/contact"
            className="bg-white/10 hover:bg-primary-blue backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all duration-300 flex items-center gap-2 group"
          >
            START PROJECT
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </header>

        {/* Main Hero Content */}
        <main className="flex-grow flex flex-col justify-center items-center text-center px-4 relative">
          <div className="max-w-5xl mx-auto space-y-8 mt-[-80px]">
            <p className="text-primary-blue font-medium tracking-[0.3em] text-sm uppercase opacity-90">
              Crafting Visual Legacies
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-light text-white leading-[1.1] tracking-tight md:tracking-normal drop-shadow-2xl">
              <span className="italic font-light opacity-80 block text-4xl md:text-6xl lg:text-8xl mb-2">
                Get your own
              </span>
              VIDEO MADE
            </h1>
            <div className="pt-8 flex justify-center">
              <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-8 py-4 font-medium text-black transition-all duration-300 hover:bg-slate-200 hover:pl-10 hover:pr-6">
                <span className="mr-2 text-sm font-bold tracking-widest">WATCH REEL</span>
                <span className="material-symbols-outlined text-lg transition-all group-hover:ml-2">
                  play_circle
                </span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              </button>
            </div>
          </div>
        </main>

        {/* Bottom Data Log Bar */}
        <div className="w-full border-t border-white/10 bg-black/40 backdrop-blur-md">
          <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Icons (Minimal) */}
            <div className="flex gap-6 order-2 md:order-1">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">public</span>
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">smart_display</span>
              </a>
            </div>

            {/* Data Log Stats */}
            <div className="flex items-center gap-2 text-xs md:text-sm tracking-[0.2em] font-medium text-slate-300 order-1 md:order-2">
              <div className="flex items-center gap-3">
                <span className="text-white">100+ PROJECTS</span>
                <span className="text-primary-blue text-xs opacity-60 text-[10px]">//</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white">40+ AWARDS</span>
                <span className="text-primary-blue text-xs opacity-60 text-[10px]">//</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white">1000+ CUSTOMERS</span>
              </div>
            </div>

            {/* Copyright / Small detail */}
            <div className="text-[10px] text-slate-500 tracking-widest uppercase order-3">
              © 2024 Sa Digital Est.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
