import { useState } from 'react';
import { BookOpen, Check, Copy, FileCode2, Lock } from 'lucide-react';
import { PUBLICATIONS, type Publication } from '../data/portfolioData';

const DOMAINS: ('All' | Publication['domain'])[] = [
  'All',
  'Autonomous Systems',
  'Continual Learning',
  'Generative AI',
  'Optimization',
];

export function PublicationsSection() {
  const [selectedDomain, setSelectedDomain] = useState<'All' | Publication['domain']>('All');
  const [openBibtex, setOpenBibtex] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    selectedDomain === 'All'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.domain === selectedDomain);

  const handleCopy = (id: string, bibtex: string) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section id="publications" className="py-20 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              <BookOpen className="w-4 h-4" />
              Research Output
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Publications &amp; Manuscripts
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Under-review NeurIPS ’26 &amp; IROS ’27 manuscripts are presented as public summaries and benchmark metrics to respect peer-review confidentiality.
            </p>
          </div>
        </div>

        {/* Domain Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                selectedDomain === domain
                  ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="space-y-5">
          {filtered.map((pub) => {
            const isBibOpen = openBibtex === pub.id;
            return (
              <article
                key={pub.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-slate-700 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                        pub.status === 'Published'
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                          : pub.status === 'Under Review'
                            ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
                            : 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                      }`}
                    >
                      {pub.venue}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                      {pub.domain}
                    </span>
                  </div>

                  {pub.status !== 'Published' && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                      <Lock className="w-3 h-3" />
                      Summary Only (Peer Review)
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">
                  {pub.title}
                </h3>
                <div className="text-sm text-slate-400 mt-1">{pub.authors}</div>

                <p className="text-sm text-slate-300 mt-3 leading-relaxed">{pub.summary}</p>

                <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {pub.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs text-slate-300 bg-slate-950/70 border border-slate-800/80 rounded-lg px-3 py-2"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setOpenBibtex(isBibOpen ? null : pub.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                  >
                    <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
                    {isBibOpen ? 'Hide BibTeX' : 'Cite (BibTeX)'}
                  </button>
                </div>

                {isBibOpen && (
                  <div className="mt-3 relative rounded-xl bg-slate-950 border border-slate-800 p-4">
                    <button
                      onClick={() => handleCopy(pub.id, pub.bibtex)}
                      className="absolute top-3 right-3 inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                    <pre className="text-xs font-mono text-slate-300 overflow-x-auto pr-20">
                      {pub.bibtex}
                    </pre>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
