import React from 'react';
import { Link } from 'react-router-dom';

export default function Works() {
  return (
    <div className="bg-background-light dark:bg-bg-dark-3 text-slate-900 dark:text-slate-100 font-space min-h-screen flex flex-col overflow-x-hidden selection:bg-primary-blue selection:text-white">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 backdrop-blur-md bg-bg-dark-3/80 border-b border-white/5">
        <Link to="/" className="flex items-center gap-3 text-white group cursor-pointer">
          <div className="size-6 text-primary-blue">
            <span className="material-symbols-outlined !text-3xl">movie_filter</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight">Sa Digital</h2>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          <Link to="/works" className="text-sm font-medium hover:text-primary-blue transition-colors text-white/90">
            Work
          </Link>
          <Link to="/process" className="text-sm font-medium hover:text-primary-blue transition-colors text-white/60">
            Process
          </Link>
          <Link to="/contact" className="text-sm font-medium hover:text-primary-blue transition-colors text-white/60">
            Contact
          </Link>
        </nav>

        <Link to="/contact" className="hidden md:flex items-center justify-center rounded-full h-10 px-6 bg-white/5 hover:bg-primary-blue hover:text-white border border-white/10 transition-all duration-300 text-sm font-bold tracking-wide text-white">
          <span>Get in Touch</span>
        </Link>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-white">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col pt-24 pb-12 relative">
        {/* Section Title & Intro */}
        <div className="px-6 md:px-12 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-primary-blue font-bold tracking-widest text-xs uppercase mb-1">
              Portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-none">
              THE<br />ANTHOLOGY
            </h1>
          </div>
          <div className="max-w-md pb-2">
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              Cinematic storytelling for the digital age. A curated collection of our most impactful visual masterpieces.
            </p>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="w-full overflow-x-auto no-scrollbar pb-12 pt-4 px-6 md:px-12 flex gap-6 md:gap-8 snap-x snap-mandatory">
          {/* Card 1 */}
          <div className="cinematic-card group relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-video rounded-2xl overflow-hidden cursor-pointer snap-center border border-white/5 bg-surface-dark-2">
            <div
              className="bg-image absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB1ss1NybwFN7jCxuU5Z43YLEP2WV8rPmR5agamEz_ZunbBgGjmSmu4GY383atIXOOfPn4Usk_L3zNKmGE-iYhN8kXYzJ6svCzjhG4_77vMc0IMoKkUYUI2f3T2lo5xWraLuZqQRHeEnZmIdOFTfK6KvWY-WlXC19Tzp7hwVzEAm_AvqdNIVJZRg1aD-yh1OPPDorAqK_KSfrJrfJBHhYsVjxpTtr4Fvuj9U420FODsBchljs1O494ZVSZ03tVKM6PdqKpQr8wvCks')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
            </div>
            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold tracking-wider text-white">
                  DOCUMENTARY
                </span>
                <span className="text-white/60 font-mono text-sm">2023</span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-1 leading-tight">
                    MANUFACTURING<br />EXCELLENCE
                  </h3>
                  <p className="text-primary-blue font-medium text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    TechCorp • 02:30
                  </p>
                </div>
                <div className="play-button size-14 md:size-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(13,13,242,0.5)]">
                  <span className="material-symbols-outlined !text-3xl md:!text-4xl ml-1">
                    play_arrow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="cinematic-card group relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-video rounded-2xl overflow-hidden cursor-pointer snap-center border border-white/5 bg-surface-dark-2">
            <div
              className="bg-image absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHA-3xN0Nxu5sey3MbpBMt-DBVcLMViJivXDxBPVdj5tObhnrn3-RcTnrcawN3hevztu2J3-kbPq5IemoYVoNENFlS_Z-w0o4zBAscLp3f-g4nwfit5NLaN7nbv7aYljm883BQjvu-VUwZv03qUed1kglC9qMxPzEHNBa87DajttPL0UrGz4XPcw-G9z3F1AmkyZrU9WdYu7fZUM6epmnFQvoUMdIRILOmEetEnFH0QXamY2TwJxOen3bi0xuuMfhoUb9au72J4TI')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
            </div>
            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold tracking-wider text-white">
                  COMMERCIAL
                </span>
                <span className="text-white/60 font-mono text-sm">2024</span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-1 leading-tight">
                    SMART CITY<br />INITIATIVE
                  </h3>
                  <p className="text-primary-blue font-medium text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    UrbanFuture • 03:15
                  </p>
                </div>
                <div className="play-button size-14 md:size-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(13,13,242,0.5)]">
                  <span className="material-symbols-outlined !text-3xl md:!text-4xl ml-1">
                    play_arrow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="cinematic-card group relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-video rounded-2xl overflow-hidden cursor-pointer snap-center border border-white/5 bg-surface-dark-2">
            <div
              className="bg-image absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAil2YyB_dVnWtf2glUq3I2Kp39QAVNZUT6zbGOAU-M0tSJczLNG1_osaaXmM9p7eKdfLMR9w3YX9-4_9oavaFy5bOHQqnGwvBXUEhXJ3s3Om1gu1qdmC8y1jkSLTSSnBvp0ufzvrLGkONO6KZBMJnA-AZUX-UoXGMktUD_QUIF7ccod9tXNonbQkJ1kKxWadi5T7YsngUJ_khTaymYln2fSMb0IBOk-0xgXBJb7FblWNWH29V1Zn5lss92UEnaEbXe5NeifsmYHMk')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
            </div>
            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold tracking-wider text-white">
                  AUTOMOTIVE
                </span>
                <span className="text-white/60 font-mono text-sm">2023</span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-1 leading-tight">
                    THE ART OF<br />SPEED
                  </h3>
                  <p className="text-primary-blue font-medium text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Redline • 01:45
                  </p>
                </div>
                <div className="play-button size-14 md:size-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(13,13,242,0.5)]">
                  <span className="material-symbols-outlined !text-3xl md:!text-4xl ml-1">
                    play_arrow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="cinematic-card group relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-video rounded-2xl overflow-hidden cursor-pointer snap-center border border-white/5 bg-surface-dark-2">
            <div
              className="bg-image absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDdJnjgmj-BzZnzUeheXbx5E7SmoaPEub3rwRnHKCoe2uRB48rBELboUNygGtV1EECGFGR4IxYcyMoTT3HMi9acUYU1nszEZYlmyLu-s0lNPicO2Z4-owetIbhQkoCKNbqBGOj2gLZ1k1wPvMeHyWv_Zt1QwItxn_m0Mal5Y8iK4CyGZdM91oOHo-x18JUnj9xEtQARp8jkuDBT3MPss-o-AQ42dz38VolroYRVA7Ow0mHPe40ZWGtHvtbBmWh0s5i6G4ewnV6Qo58')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
            </div>
            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold tracking-wider text-white">
                  CORPORATE
                </span>
                <span className="text-white/60 font-mono text-sm">2024</span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-1 leading-tight">
                    SUSTAINABLE<br />FUTURE
                  </h3>
                  <p className="text-primary-blue font-medium text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    GreenEnergy • 02:10
                  </p>
                </div>
                <div className="play-button size-14 md:size-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(13,13,242,0.5)]">
                  <span className="material-symbols-outlined !text-3xl md:!text-4xl ml-1">
                    play_arrow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Card */}
          <div className="flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-video rounded-2xl overflow-hidden cursor-pointer snap-center border border-white/10 bg-surface-dark-2 flex flex-col items-center justify-center relative group p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/20 via-bg-dark-3 to-bg-dark-3"></div>
            <div className="relative z-10 text-center max-w-lg">
              <div className="mb-6 mx-auto size-16 rounded-full bg-white/5 flex items-center justify-center text-primary-blue group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined !text-3xl">add</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">Your Story Next?</h3>
              <p className="text-slate-400 mb-8 text-lg">Let's collaborate to create your next visual masterpiece.</p>
              <Link to="/contact" className="bg-primary-blue hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 inline-block">
                Start a Project
              </Link>
            </div>
          </div>

          {/* Spacer for better scroll end feel */}
          <div className="w-1 md:w-12 shrink-0"></div>
        </div>

        {/* Scroll Indicator / Bottom Bar */}
        <div className="px-6 md:px-12 mt-auto flex items-center justify-between border-t border-white/5 pt-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined !text-base animate-pulse">arrow_forward</span>
            <span className="font-mono uppercase tracking-widest text-xs">Scroll to explore</span>
          </div>
          <div className="hidden md:flex gap-6">
            <span>© 2024 Sa Digital</span>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </main>

      {/* Footer for Mobile */}
      <footer className="md:hidden border-t border-white/5 bg-bg-dark-3 py-8 px-6 text-center">
        <div className="flex justify-center gap-6 mb-6">
          <a href="#" className="text-slate-400 hover:text-white">
            <span className="material-symbols-outlined">mail</span>
          </a>
          <a href="#" className="text-slate-400 hover:text-white">
            <span className="material-symbols-outlined">public</span>
          </a>
        </div>
        <p className="text-slate-600 text-xs uppercase tracking-widest">© 2024 Sa Digital</p>
      </footer>
    </div>
  );
}
