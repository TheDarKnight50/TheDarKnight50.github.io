import { useEffect } from 'react';
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Cpu,
  FileText,
  Flag,
  FolderGit2,
  Github,
  Mail,
  Sparkles,
} from 'lucide-react';
import { HERO_STATS, PROFILE } from './data/portfolioData';
import { InteractivePipelines } from './components/InteractivePipelines';
import { InteractiveCharts } from './components/InteractiveCharts';
import { PublicationsSection } from './components/PublicationsSection';
import { RacingShowcase } from './components/RacingShowcase';
import { ExperienceAndProjects } from './components/ExperienceAndProjects';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  const pageCards = [
    {
      to: '/racing',
      tag: '01 · AUTONOMOUS RACING',
      title: 'IIT Bombay Racing Driverless',
      desc: 'FS Portugal ’26 1st Overall Champion. Explore the car in motion, <150 ms LiDAR-only failsafe, and on-track perception stack.',
      icon: Flag,
      previewImg: PROFILE.racingEtherionPath,
    },
    {
      to: '/research',
      tag: '02 · RESEARCH & PAPERS',
      title: 'Publications & Paper Figures',
      desc: '2× NeurIPS ’26 submissions (DeVOT, CMOS), IROS ’27 LiDAR-only manuscript, and Zenodo F1 DRS paper with extracted figures.',
      icon: BookOpen,
      previewImg: '/assets/papers/devot_arch.png',
    },
    {
      to: '/pipelines',
      tag: '03 · INTERACTIVE ARCHITECTURES',
      title: 'Pipelines & Benchmark Graphs',
      desc: 'Inspect every stage of the Racing, DeVOT, CMOS, and Active Teacher WSOD architectures plus latency & accuracy charts.',
      icon: Cpu,
      previewImg: '/assets/papers/cmos_landscape.png',
    },
    {
      to: '/projects',
      tag: '04 · EXPERIENCE & CODE',
      title: 'Timeline, Inter-IIT & GitHub',
      desc: 'PhillipCapital India, TensorMem.ai, MeDAL Lab, Inter-IIT 13.0/14.0 medals, CS101 Head TA, and TheDarKnight50 repositories.',
      icon: FolderGit2,
      previewImg: PROFILE.racingHeroPath,
    },
  ];

  return (
    <>
      {/* Editorial Carbon-Black + Light-Orange Hero */}
      <section className="relative overflow-hidden bg-carbon-grid border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url(${PROFILE.racingEtherionPath})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070708]/70 via-[#070708]/90 to-[#070708] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff8a3d]/10 border border-[#ff8a3d]/40 text-[#ffa96b] text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                {PROFILE.affiliation}
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
                {PROFILE.name}
                <span className="block text-[#ff8a3d] mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold">
                  {PROFILE.role}
                </span>
              </h1>

              <p className="text-sm sm:text-base font-mono text-zinc-400">
                {PROFILE.degree}
              </p>

              <p className="text-base sm:text-lg leading-relaxed max-w-2xl text-zinc-200">
                {PROFILE.mission}
              </p>

              <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                {PROFILE.story}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/racing"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#ff8a3d] hover:bg-[#ffa060] text-[#070708] font-bold text-sm transition-colors shadow-lg shadow-[#ff8a3d]/20"
                >
                  Enter Racing Stack
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/research"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0e0e11] hover:bg-white/10 text-white border border-white/15 font-medium text-sm transition-colors"
                >
                  Papers &amp; Figures
                </Link>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0e0e11] hover:bg-white/10 text-zinc-200 border border-white/10 font-mono text-sm transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#ff8a3d]" />
                  CV (PDF)
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-2xl bg-[#ff8a3d]/25 blur-lg opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0e0e11] w-64 sm:w-72">
                  <img
                    src={PROFILE.photoPath}
                    alt="Aryan Kayande"
                    className="w-full h-72 sm:h-80 object-cover object-top"
                  />
                  <div className="p-4 border-t border-white/10 bg-[#070708]/95">
                    <div className="text-xs font-mono text-[#ff8a3d]">MS CS Applicant · Research &amp; Autonomy</div>
                    <div className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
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
                className="rounded-2xl border border-white/10 bg-[#0e0e11]/90 p-5"
              >
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-[#ff8a3d]">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{stat.label}</div>
                <div className="text-xs text-zinc-400 mt-1">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Page Directory */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
              <BarChart3 className="w-4 h-4" />
              Explore Sections
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Dedicated Pages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pageCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e11] hover:border-[#ff8a3d]/60 transition-all flex flex-col justify-between min-h-[240px]"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 group-hover:scale-105 transition-all duration-500 pointer-events-none"
                    style={{ backgroundImage: `url(${card.previewImg})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/80 to-transparent pointer-events-none" />

                  <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono text-[#ff8a3d]">{card.tag}</span>
                        <Icon className="w-4 h-4 text-[#ff8a3d]" />
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#ffa96b] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{card.desc}</p>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono text-[#ffa96b]">
                      Open Page
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function RacingPage() {
  return (
    <div>
      <RacingShowcase />
      <div className="border-t border-white/10">
        <InteractivePipelines />
      </div>
    </div>
  );
}

function ResearchPage() {
  return (
    <div>
      <PublicationsSection />
      <div className="border-t border-white/10">
        <InteractiveCharts />
      </div>
    </div>
  );
}

function PipelinesPage() {
  return (
    <div>
      <InteractivePipelines />
      <div className="border-t border-white/10">
        <InteractiveCharts />
      </div>
    </div>
  );
}

function ProjectsPage() {
  return <ExperienceAndProjects />;
}

export function App() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#ff8a3d]/15 text-[#ffa96b] border border-[#ff8a3d]/40'
        : 'text-zinc-400 hover:text-white'
    }`;

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#070708] text-[#f4f4f2] flex flex-col">
        {/* Top Navigation */}
        <header className="sticky top-0 z-40 backdrop-blur-md bg-[#070708]/85 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <Link to="/" className="font-display font-bold text-lg tracking-tight flex items-center gap-2 text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff8a3d]" />
              <span>Aryan Kayande</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1.5">
              <NavLink to="/" end className={navLinkClass}>Home</NavLink>
              <NavLink to="/racing" className={navLinkClass}>Racing</NavLink>
              <NavLink to="/research" className={navLinkClass}>Research &amp; Papers</NavLink>
              <NavLink to="/pipelines" className={navLinkClass}>Pipelines</NavLink>
              <NavLink to="/projects" className={navLinkClass}>Experience &amp; Code</NavLink>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#ff8a3d]/15 text-[#ffa96b] border border-[#ff8a3d]/40 hover:bg-[#ff8a3d]/25 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                CV
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-white/10 hover:border-[#ff8a3d]/50 text-zinc-400 hover:text-[#ff8a3d] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden border-t border-white/10 px-4 py-2 flex items-center gap-2 overflow-x-auto">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/racing" className={navLinkClass}>Racing</NavLink>
            <NavLink to="/research" className={navLinkClass}>Research</NavLink>
            <NavLink to="/pipelines" className={navLinkClass}>Pipelines</NavLink>
            <NavLink to="/projects" className={navLinkClass}>Projects</NavLink>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/racing" element={<RacingPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/pipelines" element={<PipelinesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>
        </main>

        <footer className="border-t border-white/10 py-10 bg-[#070708]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-display font-bold text-white">{PROFILE.name}</div>
              <div className="text-xs text-zinc-400 mt-0.5">
                IIT Bombay · Autonomous Systems, 3D Perception &amp; Machine Learning
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-[#ff8a3d] transition-colors"
              >
                <Mail className="w-4 h-4" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-[#ff8a3d] transition-colors"
              >
                <Github className="w-4 h-4" />
                {PROFILE.githubHandle}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;
