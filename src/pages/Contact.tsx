import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({
    producerName: '',
    company: '',
    email: '',
    phone: '',
    projectLogline: '',
    nda: false,
  });
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.producerName.trim() || !form.email.trim() || !form.projectLogline.trim()) {
      setStatus('error');
      return;
    }

    const subject = encodeURIComponent(`New Project Inquiry from ${form.producerName}`);
    const body = encodeURIComponent(
      [
        `Producer Name: ${form.producerName}`,
        `Production Company: ${form.company || 'N/A'}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone || 'N/A'}`,
        `NDA Required: ${form.nda ? 'Yes' : 'No'}`,
        '',
        'Project Logline:',
        form.projectLogline,
      ].join('\n'),
    );

    window.location.href = `mailto:casting@sadigital.com?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <div className="bg-background-light dark:bg-bg-dark-1 font-newsreader text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
      <div className="film-grain"></div>

      {/* Navigation */}
      <header className="fixed top-0 w-full z-40 border-b border-background-dark/10 dark:border-[#393528] bg-background-light/90 dark:bg-bg-dark-1/90 backdrop-blur-sm px-6 py-4 transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary-yellow-dim text-3xl">movie_filter</span>
            <h2 className="text-xl font-bold tracking-wide uppercase">Sa Digital</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/works" className="text-sm font-medium hover:text-primary-yellow-dim transition-colors uppercase tracking-widest">Work</Link>
            <Link to="/works" className="text-sm font-medium hover:text-primary-yellow-dim transition-colors uppercase tracking-widest">Studio</Link>
            <Link to="/process" className="text-sm font-medium hover:text-primary-yellow-dim transition-colors uppercase tracking-widest">Journal</Link>
            <Link to="/contact" className="text-sm font-medium text-primary-yellow-dim uppercase tracking-widest border-b border-primary-yellow-dim">Contact</Link>
          </nav>
          <button className="md:hidden text-white">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row min-h-screen pt-[72px]">
        {/* Left Panel: Visual */}
        <div className="relative w-full lg:w-5/12 xl:w-1/2 min-h-[40vh] lg:min-h-auto flex items-center justify-center overflow-hidden bg-surface-dark-1 group">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-[20s] ease-linear group-hover:scale-110 grayscale brightness-[0.4]"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBMVG_2Dw9ukAdMNQnyM7H5HMRc9Asrdhtt2Wo67WJ7NExcecnDVcNjXeYIDPhe1tw-fivF3YdeGydKos1ptHL1oyBr6Q5-ljzwOQUHQXXMPkVm2A17VkunNm4fuf4jSzatnYNWfmITtbTkBmEt1iiNzDliZCtcOo2LsEKAiHjqKpVc0IcYjme2neRuUDI4dEtlWjUAVyzGG1xXgtwM-PuRyfpZVkPaMY5Nu405d5BfvttyuCKicIbsR8tgipzvZnOF_4MsYSd0kR8')",
              }}
            ></div>
            <div className="absolute inset-0 bg-primary-yellow-dim/10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark-1 via-transparent to-transparent opacity-80 lg:opacity-40"></div>
          </div>

          {/* Overlay Content */}
          <div className="relative z-10 p-12 text-center">
            <div className="w-16 h-[1px] bg-primary-yellow-dim mx-auto mb-6"></div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-yellow-dim tracking-tight leading-tight drop-shadow-lg italic">
              START THE<br />CONVERSATION
            </h1>
            <div className="w-16 h-[1px] bg-primary-yellow-dim mx-auto mt-6"></div>
            <p className="mt-4 text-slate-300 uppercase tracking-[0.2em] text-sm font-noto">Cinematic Excellence</p>
          </div>
        </div>

        {/* Right Panel: The Call Sheet Form */}
        <div className="w-full lg:w-7/12 xl:w-1/2 bg-background-light dark:bg-bg-dark-1 flex flex-col font-noto">
          <div className="flex-grow flex flex-col justify-center px-6 md:px-12 py-12 lg:py-20 max-w-2xl mx-auto w-full">
            <div className="mb-10 font-newsreader">
              <h2 className="text-3xl font-bold uppercase tracking-[0.1em] border-b-2 border-primary-yellow-dim inline-block pb-2 mb-2">The Call Sheet</h2>
              <p className="text-slate-500 dark:text-slate-400 italic text-lg">Production details required below.</p>
            </div>

            <form className="space-y-8" onSubmit={onSubmit}>
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block text-primary-yellow-dim uppercase text-xs font-bold tracking-widest mb-2 group-focus-within:text-white transition-colors">Producer Name</label>
                  <input
                    type="text"
                    value={form.producerName}
                    onChange={(event) => setForm((prev) => ({ ...prev, producerName: event.target.value }))}
                    className="w-full bg-transparent border-b border-slate-600 focus:border-primary-yellow-dim text-slate-900 dark:text-white py-3 px-0 focus:ring-0 placeholder-slate-500/50 transition-all duration-300 font-newsreader text-lg outline-none"
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div className="group">
                  <label className="block text-primary-yellow-dim uppercase text-xs font-bold tracking-widest mb-2 group-focus-within:text-white transition-colors">Production Company</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
                    className="w-full bg-transparent border-b border-slate-600 focus:border-primary-yellow-dim text-slate-900 dark:text-white py-3 px-0 focus:ring-0 placeholder-slate-500/50 transition-all duration-300 font-newsreader text-lg outline-none"
                    placeholder="Company name"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block text-primary-yellow-dim uppercase text-xs font-bold tracking-widest mb-2 group-focus-within:text-white transition-colors">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                    className="w-full bg-transparent border-b border-slate-600 focus:border-primary-yellow-dim text-slate-900 dark:text-white py-3 px-0 focus:ring-0 placeholder-slate-500/50 transition-all duration-300 font-newsreader text-lg outline-none"
                    placeholder="producer@example.com"
                    required
                  />
                </div>
                <div className="group">
                  <label className="block text-primary-yellow-dim uppercase text-xs font-bold tracking-widest mb-2 group-focus-within:text-white transition-colors">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
                    className="w-full bg-transparent border-b border-slate-600 focus:border-primary-yellow-dim text-slate-900 dark:text-white py-3 px-0 focus:ring-0 placeholder-slate-500/50 transition-all duration-300 font-newsreader text-lg outline-none"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              {/* Full Width */}
              <div className="group">
                <label className="block text-primary-yellow-dim uppercase text-xs font-bold tracking-widest mb-2 group-focus-within:text-white transition-colors">Project Logline</label>
                <textarea
                  value={form.projectLogline}
                  onChange={(event) => setForm((prev) => ({ ...prev, projectLogline: event.target.value }))}
                  className="w-full bg-surface-dark-1/30 dark:bg-surface-dark-1/50 border border-slate-700 rounded-sm focus:border-primary-yellow-dim text-slate-900 dark:text-white p-4 focus:ring-0 placeholder-slate-500/50 transition-all duration-300 resize-none font-newsreader text-lg leading-relaxed outline-none"
                  placeholder="Briefly describe the vision or scope of the production..."
                  rows={3}
                  required
                ></textarea>
              </div>

              {/* Additional Options */}
              <div className="flex items-start gap-3 pt-2">
                <div className="flex items-center h-5">
                  <input
                    id="nda"
                    type="checkbox"
                    checked={form.nda}
                    onChange={(event) => setForm((prev) => ({ ...prev, nda: event.target.checked }))}
                    className="w-4 h-4 border-slate-600 rounded bg-transparent text-primary-yellow-dim focus:ring-primary-yellow-dim focus:ring-offset-bg-dark-1"
                  />
                </div>
                <label htmlFor="nda" className="text-sm text-slate-400 italic font-newsreader">
                  This project requires an NDA prior to full disclosure.
                </label>
              </div>

              {/* Submit Action */}
              <div className="pt-6 flex justify-end">
                <button
                  type="submit"
                  className="group relative px-8 py-3 bg-primary-yellow-dim hover:bg-white text-bg-dark-1 font-bold uppercase tracking-widest text-sm rounded-sm transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Action <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </button>
              </div>
              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Please provide your name, email, and project details.
                </p>
              )}
              {status === 'sent' && (
                <p className="text-sm text-emerald-400">
                  Your email app should open with the project brief prefilled.
                </p>
              )}
            </form>
          </div>

          {/* Footer Grid */}
          <footer className="border-t border-slate-800 bg-surface-dark-1/50">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800 text-slate-400 text-xs tracking-wider uppercase">
              {/* Location */}
              <div className="p-6 flex flex-col gap-2 hover:bg-surface-dark-1 transition-colors group">
                <div className="flex items-center gap-2 text-primary-yellow-dim mb-1">
                  <span className="material-symbols-outlined text-lg">location_on</span>
                  <span className="font-bold text-white">Base Camp</span>
                </div>
                <p className="group-hover:text-white transition-colors">Stage 4, 102 Creative Blvd</p>
                <p className="group-hover:text-white transition-colors">Los Angeles, CA 90028</p>
              </div>

              {/* Coordinates / Contact */}
              <div className="p-6 flex flex-col gap-2 hover:bg-surface-dark-1 transition-colors group">
                <div className="flex items-center gap-2 text-primary-yellow-dim mb-1">
                  <span className="material-symbols-outlined text-lg">explore</span>
                  <span className="font-bold text-white">Coordinates</span>
                </div>
                <p className="font-mono text-[10px] group-hover:text-primary-yellow-dim transition-colors">34.0522° N, 118.2437° W</p>
                <a href="mailto:casting@sadigital.com" className="hover:text-primary-yellow-dim transition-colors mt-1 block">casting@sadigital.com</a>
              </div>

              {/* Socials */}
              <div className="p-6 flex flex-col justify-between hover:bg-surface-dark-1 transition-colors">
                <div className="flex items-center gap-2 text-primary-yellow-dim mb-3">
                  <span className="material-symbols-outlined text-lg">share</span>
                  <span className="font-bold text-white">Network</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-slate-400 hover:text-primary-yellow-dim transition-colors">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                  </a>
                  <a href="#" className="text-slate-400 hover:text-primary-yellow-dim transition-colors">
                    <span className="sr-only">Vimeo</span>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.875 10.098c-1.353 2.87-4.948 6.842-8.484 6.842-2.527 0-2.909-1.611-3.957-5.466-.63-2.316-1.844-4.834-3.155-4.834-2.583 0-4.665 4.373-4.996 4.965l-2.283-1.574c1.624-3.111 6.55-7.794 9.428-7.794 3.014 0 3.321 2.115 4.09 4.382.766 2.27 1.348 3.528 2.458 3.528.84 0 2.658-2.616 2.91-3.61.411-1.628-1.59-1.688-3.085-1.127l-.615-2.268c3.279-1.107 8.529-.684 7.689 6.956z"></path></svg>
                  </a>
                  <a href="#" className="text-slate-400 hover:text-primary-yellow-dim transition-colors">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"></path></svg>
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
