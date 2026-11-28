import { useState } from 'react';
import {
  ArrowDownRight,
  FileText,
  Github,
  Mail,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { HERO_STATS, PROFILE } from './data/portfolioData';
import { InteractivePipelines } from './components/InteractivePipelines';
import { InteractiveCharts } from './components/InteractiveCharts';
import { PublicationsSection } from './components/PublicationsSection';
import { RacingShowcase } from './components/RacingShowcase';
import { ExperienceAndProjects } from './components/ExperienceAndProjects';

export function App() {
  const [lightMode, setLightMode] = useState(false);

  return (
    <div
      className={
        lightMode
          ? 'light-mode min-h-screen bg-slate-50 text-slate-900 transition-colors'
          : 'min-h-screen bg-slate-950 text-slate-100 transition-colors'
      }
    >
      {/* Top Navigation */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b ${
          lightMode
            ? 'bg-white/80 border-slate-200'
            : 'bg-slate-950/80 border-slate-800/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="font-display font-bold text-lg tracking-tight flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span>Aryan Kayande</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#pipelines" className="hover:text-cyan-400 transition-colors">Pipelines</a>
            <a href="#benchmarks" className="hover:text-cyan-400 transition-colors">Benchmarks</a>
            <a href="#publications" className="hover:text-cyan-400 transition-colors">Publications</a>
            <a href="#racing" className="hover:text-cyan-400 transition-colors">Racing</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              CV (PDF)
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <button
              onClick={() => setLightMode(!lightMode)}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
            >
              {lightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-telemetry-grid">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url(${PROFILE.racingHeroPath})` }}
        />
        <div
          className={`absolute inset-0 pointer-events-none ${
            lightMode
              ? 'bg-gradient-to-b from-slate-50/75 via-slate-50/90 to-slate-50'
              : 'bg-gradient-to-b from-slate-950/65 via-slate-950/90 to-slate-950'
          }`}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                {PROFILE.affiliation}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                {PROFILE.name}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold">
                  {PROFILE.role}
                </span>
              </h1>

              <p className="text-sm sm:text-base font-mono text-slate-400">
                {PROFILE.degree}
              </p>

              <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${lightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                {PROFILE.mission}
              </p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                {PROFILE.story}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#pipelines"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors shadow-lg shadow-cyan-500/20"
                >
                  Explore Interactive Pipelines
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href="#publications"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-100 border border-slate-700 font-medium text-sm transition-colors"
                >
                  Publications &amp; Benchmarks
                </a>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-800 font-mono text-sm transition-colors"
                >
                  <FileText className="w-4 h-4 text-cyan-400" />
                  CV
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 opacity-35 blur-md group-hover:opacity-55 transition-opacity" />
                <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 w-64 sm:w-72">
                  <img
                    src={PROFILE.photoPath}
                    alt="Aryan Kayande"
                    className="w-full h-72 sm:h-80 object-cover object-top"
                  />
                  <div className="p-4 border-t border-slate-800 bg-slate-950/90">
                    <div className="text-xs font-mono text-cyan-400">MS CS Applicant · Research &amp; Autonomy</div>
                    <div className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" />
                      {PROFILE.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 backdrop-blur-sm p-5"
              >
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-cyan-400">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1">{stat.label}</div>
                <div className="text-xs text-slate-400 mt-1">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>
        <InteractivePipelines />
        <InteractiveCharts />
        <PublicationsSection />
        <RacingShowcase />
        <ExperienceAndProjects />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-12 bg-slate-950/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-slate-200">{PROFILE.name}</div>
            <div className="text-xs text-slate-400 mt-0.5">
              Indian Institute of Technology Bombay · Autonomous Systems, 3D Perception &amp; Machine Learning
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Github className="w-4 h-4" />
              {PROFILE.githubHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
