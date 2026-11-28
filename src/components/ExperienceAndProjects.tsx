import { useState } from 'react';
import {
  Award,
  Briefcase,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Medal,
} from 'lucide-react';
import { EXPERIENCE_TIMELINE, REPO_PROJECTS, type RepoProject } from '../data/portfolioData';

const REPO_CATEGORIES: ('All' | RepoProject['category'])[] = [
  'All',
  'Autonomous & Robotics',
  'Deep Learning & Vision',
  'Systems & Tools',
];

export function ExperienceAndProjects() {
  const [repoCat, setRepoCat] = useState<'All' | RepoProject['category']>('All');

  const filteredRepos =
    repoCat === 'All'
      ? REPO_PROJECTS
      : REPO_PROJECTS.filter((r) => r.category === repoCat);

  return (
    <>
      {/* Experience & Inter-IIT Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
              <Briefcase className="w-4 h-4" />
              Research, Industry &amp; Leadership
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Experience Timeline
            </h2>
          </div>

          <div className="relative border-l border-white/15 ml-3 sm:ml-4 space-y-8 pl-6 sm:pl-8">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div key={`${item.org}-${item.period}`} className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#ff8a3d] ring-4 ring-[#070708]" />
                <div className="rounded-2xl border border-white/10 bg-[#0e0e11] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono text-[#ff8a3d]">{item.period}</span>
                    <span className="text-xs font-mono text-zinc-400">{item.advisor}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.role}</h3>
                  <div className="text-sm font-medium text-zinc-300 mb-3">{item.org}</div>
                  <ul className="space-y-1.5 text-sm text-zinc-400">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#ff8a3d] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Projects Section */}
      <section className="py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
                <FolderGit2 className="w-4 h-4" />
                Open Source · github.com/TheDarKnight50
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Selected Engineering &amp; Course Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {REPO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setRepoCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    repoCat === cat
                      ? 'bg-[#ff8a3d]/15 border-[#ff8a3d] text-[#ffa96b]'
                      : 'bg-[#0e0e11] border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/10 bg-[#0e0e11] p-5 hover:border-[#ff8a3d]/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono text-[#ff8a3d]">{repo.category}</span>
                    <div className="flex items-center gap-2">
                      {repo.metric && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                          {repo.metric}
                        </span>
                      )}
                      <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-[#ff8a3d] transition-colors" />
                    </div>
                  </div>
                  <h3 className="font-bold text-white group-hover:text-[#ffa96b] transition-colors">
                    {repo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/10">
                  {repo.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Coursework & Honors */}
      <section className="py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
              <GraduationCap className="w-4 h-4" />
              Academic Foundation
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              IIT Bombay Coursework &amp; Honors
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0e0e11] p-6">
              <div className="flex items-center gap-2 text-[#ff8a3d] font-semibold mb-4">
                <Award className="w-5 h-5" />
                National &amp; Institute Honors
              </div>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Medal className="w-4 h-4 text-[#ff8a3d] shrink-0 mt-0.5" />
                  <span><strong>Undergraduate Research Award (URA01)</strong> — IIT Bombay (Apr 2026) for exceptional contributions in Machine Learning</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Medal className="w-4 h-4 text-[#ff8a3d] shrink-0 mt-0.5" />
                  <span><strong>JEE Advanced AIR 1312</strong> (150k candidates) &amp; <strong>JEE Main AIR 1534</strong> (1M+ candidates)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Medal className="w-4 h-4 text-[#ff8a3d] shrink-0 mt-0.5" />
                  <span><strong>Maharashtra CET State Rank 31</strong> (150k+ students) · 100% in Class 12 Mathematics</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Medal className="w-4 h-4 text-[#ff8a3d] shrink-0 mt-0.5" />
                  <span><strong>IOQM Excellence Certificate</strong> &amp; Regional Mathematics Olympiad (RMO) Qualifier</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0e0e11] p-6 space-y-4">
              <div>
                <h3 className="text-sm font-mono uppercase tracking-wider text-[#ff8a3d] mb-2">
                  Graduate &amp; Core ML / AI Coursework
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Optimization in Machine Learning',
                    'Advanced Topics in Deep Learning',
                    'Advanced Topics in Machine Learning (EE782)',
                    'Probabilistic Foundations of AI (CS791)',
                    'Introduction to Machine Learning (CS419)',
                    'Applied Data Science & ML',
                    'Statistical Design of Experiments',
                  ].map((c) => (
                    <span key={c} className="text-xs px-2.5 py-1 rounded-lg bg-[#070708] border border-white/10 text-zinc-300">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-mono uppercase tracking-wider text-[#ff8a3d] mb-2">
                  Robotics, Controls &amp; Systems
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Advanced Driver Assistance Systems',
                    'Design of Mechatronic Systems',
                    'Sensors and Actuators',
                    'Systems Theory',
                    'Control Systems',
                    'Microprocessors & Automatic Control',
                  ].map((c) => (
                    <span key={c} className="text-xs px-2.5 py-1 rounded-lg bg-[#070708] border border-white/10 text-zinc-300">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
