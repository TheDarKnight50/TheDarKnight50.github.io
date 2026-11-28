import { useState } from 'react';
import { BookOpen, Check, Copy, FileCode2, Lock, Maximize2, X } from 'lucide-react';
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
  const [zoomFigure, setZoomFigure] = useState<{ src: string; caption: string } | null>(null);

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
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
            <BookOpen className="w-4 h-4" />
            Research Output &amp; Paper Figures
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Publications &amp; Manuscripts
          </h2>
          <p className="text-zinc-400 mt-2 max-w-2xl">
            Under-review NeurIPS ’26 &amp; IROS ’27 manuscripts are presented with architecture figures, public summaries, and benchmark metrics.
          </p>
        </div>

        {/* Domain Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                selectedDomain === domain
                  ? 'bg-[#ff8a3d]/15 border-[#ff8a3d] text-[#ffa96b]'
                  : 'bg-[#0e0e11] border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {filtered.map((pub) => {
            const isBibOpen = openBibtex === pub.id;
            return (
              <article
                key={pub.id}
                className="rounded-2xl border border-white/10 bg-[#0e0e11] p-6 hover:border-[#ff8a3d]/40 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className={pub.figure ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                            pub.status === 'Published'
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                              : 'bg-[#ff8a3d]/15 border-[#ff8a3d]/50 text-[#ffa96b]'
                          }`}
                        >
                          {pub.venue}
                        </span>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-zinc-300 border border-white/10">
                          {pub.domain}
                        </span>
                      </div>

                      {pub.status !== 'Published' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                          <Lock className="w-3 h-3" />
                          Peer Review Summary
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {pub.title}
                    </h3>
                    <div className="text-sm text-zinc-400 mt-1">{pub.authors}</div>

                    <p className="text-sm text-zinc-300 mt-3 leading-relaxed">{pub.summary}</p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {pub.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-xs text-zinc-300 bg-[#070708] border border-white/10 rounded-lg px-3 py-2"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setOpenBibtex(isBibOpen ? null : pub.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10 transition-colors cursor-pointer"
                      >
                        <FileCode2 className="w-3.5 h-3.5 text-[#ff8a3d]" />
                        {isBibOpen ? 'Hide BibTeX' : 'Cite (BibTeX)'}
                      </button>
                    </div>
                  </div>

                  {pub.figure && (
                    <div className="lg:col-span-5">
                      <button
                        onClick={() =>
                          setZoomFigure({
                            src: pub.figure!,
                            caption: pub.figureCaption ?? pub.title,
                          })
                        }
                        className="group relative w-full rounded-xl overflow-hidden border border-white/10 bg-white p-2 cursor-pointer text-left"
                      >
                        <img
                          src={pub.figure}
                          alt={pub.title}
                          className="w-full h-52 object-contain"
                        />
                        <div className="mt-2 px-2 py-1.5 bg-[#070708] rounded-lg flex items-center justify-between gap-2">
                          <span className="text-[11px] text-zinc-300 line-clamp-1">
                            {pub.figureCaption}
                          </span>
                          <Maximize2 className="w-3.5 h-3.5 text-[#ff8a3d] shrink-0" />
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                {isBibOpen && (
                  <div className="mt-4 relative rounded-xl bg-[#070708] border border-white/10 p-4">
                    <button
                      onClick={() => handleCopy(pub.id, pub.bibtex)}
                      className="absolute top-3 right-3 inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/15 text-zinc-200 cursor-pointer"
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
                    <pre className="text-xs font-mono text-zinc-300 overflow-x-auto pr-20">
                      {pub.bibtex}
                    </pre>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {zoomFigure && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomFigure(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0e0e11] border border-white/15 rounded-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-zinc-200">{zoomFigure.caption}</p>
              <button
                onClick={() => setZoomFigure(null)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomFigure.src}
              alt={zoomFigure.caption}
              className="w-full max-h-[78vh] object-contain rounded-xl bg-white p-2"
            />
          </div>
        </div>
      )}
    </section>
  );
}
