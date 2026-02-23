import React from 'react';
import { Link } from 'react-router-dom';

export default function Process() {
  return (
    <div className="bg-background-light dark:bg-bg-dark-1 text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-manrope overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#393628] bg-[#181711]/90 backdrop-blur-md px-6 md:px-10 py-4 transition-all duration-300">
        <Link to="/" className="flex items-center gap-4 text-white">
          <div className="size-6 text-primary-yellow">
            <span className="material-symbols-outlined text-2xl">movie_filter</span>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Sa Digital</h2>
        </Link>
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <nav className="flex items-center gap-9">
            <Link to="/works" className="text-white hover:text-primary-yellow transition-colors text-sm font-medium leading-normal">Work</Link>
            <Link to="/process" className="text-primary-yellow text-sm font-medium leading-normal">Process</Link>
            <Link to="/process" className="text-white hover:text-primary-yellow transition-colors text-sm font-medium leading-normal">About</Link>
            <Link to="/contact" className="text-white hover:text-primary-yellow transition-colors text-sm font-medium leading-normal">Contact</Link>
          </nav>
          <Link to="/contact" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary-yellow text-[#181711] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white transition-colors">
            <span className="truncate">Start a Project</span>
          </Link>
        </div>
        <button className="md:hidden text-white">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
          {/* Background gradient/image overlay */}
          <div
            className="absolute inset-0 z-0 bg-cover bg-center opacity-30 mix-blend-overlay"
            style={{
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQRsEniUIrD_uXvS2GfP9NeCNSzNB8FvWv2znMr-eNeBDvin6O8S6QRgd6cFYWBLNuy_ik8WT1f1iCWh0lWRVS9azpHCeJjIbtQ2E07EX75GXDkm_i_pG6XdMVVgDVloVkpmnuOEt7C7SocQ1Mpv3PCRnKbz4RDK7g0PhHivcepNU4DHqHzHeNY_6zsOsN0Bc7hfM5d8M5T_ooWNNh8AyTVUsQIqBKwsSgM3vc297qGzjnBCcyrpEEM3JdTnQ8oWmxZieR_BSp9Ug')",
            }}
          ></div>
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#181711] via-transparent to-[#181711]"></div>
          <div className="relative z-10 flex flex-col items-center text-center max-w-4xl animate-fade-in-up">
            <span className="text-primary-yellow font-bold tracking-[0.2em] text-sm mb-4 uppercase">The Process</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[0.9]">
              THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">SCRIPT</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Our cinematic approach to storytelling. From the first draft to the final cut, we ensure every frame serves the narrative.
            </p>
            <div className="mt-12 flex flex-col items-center">
              <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-primary-yellow to-transparent opacity-50"></div>
              <span className="material-symbols-outlined text-primary-yellow mt-2 animate-bounce">keyboard_arrow_down</span>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="relative px-4 md:px-10 py-10 max-w-7xl mx-auto">
          {/* Central Line for Desktop */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#393628] md:-translate-x-1/2 h-full hidden md:block"></div>
          
          <div className="flex flex-col gap-24 md:gap-32 pb-20">
            {/* Stage 01: Pre-Production */}
            <div className="relative grid md:grid-cols-2 gap-8 md:gap-16 items-center group">
              {/* Connector Dot Desktop */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-primary-yellow bg-[#181711] z-10 hidden md:block shadow-[0_0_15px_rgba(244,209,37,0.5)]"></div>
              
              {/* Content (Left on Desktop) */}
              <div className="order-2 md:order-1 flex flex-col items-start md:items-end text-left md:text-right">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-primary-yellow text-5xl md:text-6xl font-black opacity-30 leading-none">01</span>
                  <div className="h-[1px] w-12 bg-primary-yellow md:hidden"></div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">PRE-PRODUCTION</h3>
                <p className="text-primary-yellow/80 font-medium tracking-wide uppercase text-sm mb-4">Concept & Scripting</p>
                <p className="text-neutral-400 leading-relaxed max-w-md">
                  Where the story begins. We define the narrative arc, scout locations, and cast the talent. Every great film starts on paper, ensuring a seamless execution when the cameras roll.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 justify-start md:justify-end">
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Storyboarding</li>
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Casting</li>
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Location Scouting</li>
                </ul>
              </div>
              
              {/* Image (Right on Desktop) */}
              <div className="order-1 md:order-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg cinematic-glow border border-[#393628] group-hover:border-primary-yellow/50 transition-colors duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img
                    alt="Film script and coffee on a wooden table"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc1K0d2J8fyZWflvp-zrSNEVEIu8eNvaALD4eDkyZ0dvRT4tXqPG-TVOSS_eJ8SwpU3pETWdMSEE4Hrut1QqPSGneS2j52szVTACCNjoG1LFs7g_LE7Ss3DD1dvm6hlEtkGkEq3ZSlDt4vDeOKmAcs3Eis04bJPUH5zLb6nOheENX97YCUF0biYH40XWn7_oIikikbx6UZNcx4GkK0geLBFtRMXGmMYL92pr4HzkNDfpgTWbyTAuWKEbM6WGXnrz_-EGCNfPM-Bvc"
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                    <span className="material-symbols-outlined text-white/80">edit_note</span>
                    <span className="text-xs text-white/80 font-mono tracking-wider">SCENE 1 // TAKE 1</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 02: Production */}
            <div className="relative grid md:grid-cols-2 gap-8 md:gap-16 items-center group">
              {/* Connector Dot Desktop */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-primary-yellow bg-primary-yellow z-10 hidden md:block shadow-[0_0_20px_rgba(244,209,37,0.8)]"></div>
              
              {/* Image (Left on Desktop) */}
              <div className="order-1 md:order-1">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg cinematic-glow border border-[#393628] group-hover:border-primary-yellow/50 transition-colors duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img
                    alt="Professional cinema camera set up on a dark set"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxXNf418-GbJvESBHDMSXOm9MiTR6wm-Ip3TSvVWeiRf2QGRLIZUhwfi6l-LiIjxBJJEt_zhSTKlaNX2OpFQD1WlEJYCz8wlb7I4S2fxpABUGgJUL48UmpOS5WDj3ALv3FD-aSVw_8MtLNBVvPIfaDLaTuyNTKwI26FpQSHnt8_-UaMERUGBJM3hluBjMyta34urGFj83EUiU0vniSqU754QbMwAIpwzUugCFdXaqxzx-4ux66rw0tbCn_CZ6UNPWW3DDEh8IZwgI"
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                    <span className="material-symbols-outlined text-white/80">videocam</span>
                    <span className="text-xs text-white/80 font-mono tracking-wider">REC ● 00:04:23</span>
                  </div>
                </div>
              </div>
              
              {/* Content (Right on Desktop) */}
              <div className="order-2 md:order-2 flex flex-col items-start text-left">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-primary-yellow text-5xl md:text-6xl font-black opacity-30 leading-none">02</span>
                  <div className="h-[1px] w-12 bg-primary-yellow md:hidden"></div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">PRODUCTION</h3>
                <p className="text-primary-yellow/80 font-medium tracking-wide uppercase text-sm mb-4">The Shoot</p>
                <p className="text-neutral-400 leading-relaxed max-w-md">
                  Lights, camera, action. Our experienced crew captures the vision with cinematic precision. We utilize high-end cinema cameras and lighting to create a visual language that speaks volumes.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 justify-start">
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Cinematography</li>
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Directing</li>
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Sound Recording</li>
                </ul>
              </div>
            </div>

            {/* Stage 03: Post-Production */}
            <div className="relative grid md:grid-cols-2 gap-8 md:gap-16 items-center group">
              {/* Connector Dot Desktop */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-primary-yellow bg-[#181711] z-10 hidden md:block shadow-[0_0_15px_rgba(244,209,37,0.5)]"></div>
              
              {/* Content (Left on Desktop) */}
              <div className="order-2 md:order-1 flex flex-col items-start md:items-end text-left md:text-right">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-primary-yellow text-5xl md:text-6xl font-black opacity-30 leading-none">03</span>
                  <div className="h-[1px] w-12 bg-primary-yellow md:hidden"></div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">POST-PRODUCTION</h3>
                <p className="text-primary-yellow/80 font-medium tracking-wide uppercase text-sm mb-4">The Edit</p>
                <p className="text-neutral-400 leading-relaxed max-w-md">
                  The final polish. Editing, sound design, and color grading bring the emotion to life. This is where the raw footage transforms into a cohesive, impactful story ready for the screen.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 justify-start md:justify-end">
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Editing</li>
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">Color Grading</li>
                  <li className="px-3 py-1 border border-[#393628] rounded-full text-xs text-neutral-300">VFX</li>
                </ul>
              </div>
              
              {/* Image (Right on Desktop) */}
              <div className="order-1 md:order-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg cinematic-glow border border-[#393628] group-hover:border-primary-yellow/50 transition-colors duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img
                    alt="Video editor interface on a monitor"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4LfHdiFRwdb0CkbyvhPuXW2LRnpZEtcefSCegynpQm6F265YShW3Iard3rQVRU8JeQhI3-E0hqxAXQVMdCbzzp9DMnCm2ha57fzTrSitwc4oXPxa1K9-sjwZshIYtRix6kfetKUXJMS-YZegjg9TM1NJI70zFnPxKXGVR1h0QjgjZzu16Dw6_uy2rmkbZuXYQUTZxLbJ4MEp9JpjdRkvkPFJcA5Qow1IBrQsOL8NfXWhwEOPOkaJxEJpVYlRwS2W9NrE5yojTJJ4"
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                    <span className="material-symbols-outlined text-white/80">tune</span>
                    <span className="text-xs text-white/80 font-mono tracking-wider">RENDER QUEUE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-[#221f10] border-t border-[#393628]">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
            <span className="material-symbols-outlined text-5xl text-primary-yellow mb-2">movie</span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">Ready to roll cameras?</h2>
            <p className="text-neutral-400 max-w-xl text-lg">Let's turn your vision into a cinematic reality. Our team is ready to draft the next script with you.</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link to="/contact" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-8 bg-primary-yellow text-[#181711] text-base font-bold tracking-wide hover:bg-white transition-all transform hover:-translate-y-1 shadow-lg shadow-primary-yellow/20">
                Start a Project
              </Link>
              <Link to="/works" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-8 border border-[#54503b] bg-transparent text-white text-base font-medium tracking-wide hover:bg-[#27251b] transition-all">
                View Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#181711] border-t border-[#393628] pt-16 pb-8 px-4 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 text-white mb-6">
              <div className="size-6 text-primary-yellow">
                <span className="material-symbols-outlined text-2xl">movie_filter</span>
              </div>
              <h2 className="text-white text-xl font-bold">Sa Digital</h2>
            </div>
            <p className="text-[#bab59c] max-w-sm mb-6">
              A premium video production agency crafting cinematic stories for brands that dare to be different.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#27251b] flex items-center justify-center text-white hover:bg-primary-yellow hover:text-black transition-colors">
                <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#27251b] flex items-center justify-center text-white hover:bg-primary-yellow hover:text-black transition-colors">
                <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.373c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" fillRule="evenodd"></path></svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Sitemap</h3>
            <ul className="flex flex-col gap-2">
              <li><Link to="/works" className="text-[#bab59c] hover:text-white transition-colors text-sm">Work</Link></li>
              <li><Link to="/process" className="text-[#bab59c] hover:text-white transition-colors text-sm">Process</Link></li>
              <li><Link to="/process" className="text-[#bab59c] hover:text-white transition-colors text-sm">About</Link></li>
              <li><Link to="/contact" className="text-[#bab59c] hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="mailto:hello@sadigital.com" className="text-[#bab59c] hover:text-white transition-colors text-sm">hello@sadigital.com</a></li>
              <li><a href="tel:+15551234567" className="text-[#bab59c] hover:text-white transition-colors text-sm">+1 (555) 123-4567</a></li>
              <li><span className="text-[#bab59c] text-sm">Los Angeles, CA</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#393628] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#54503b] text-sm">© 2023 Sa Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-[#54503b] hover:text-[#bab59c] text-sm">Privacy Policy</a>
            <a href="#" className="text-[#54503b] hover:text-[#bab59c] text-sm">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
