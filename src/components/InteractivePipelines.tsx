import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Eye,
  Maximize2,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { PIPELINES, type PipelineStage } from '../data/portfolioData';

export function InteractivePipelines() {
  const [activePipelineId, setActivePipelineId] = useState<string>(PIPELINES[0].id);
  const [failsafeActive, setFailsafeActive] = useState<boolean>(false);
  const [selectedStageId, setSelectedStageId] = useState<string>(PIPELINES[0].stages[0].id);
  const [showDiagramModal, setShowDiagramModal] = useState<boolean>(false);

  const activePipeline = PIPELINES.find((p) => p.id === activePipelineId) ?? PIPELINES[0];
  const currentStages: PipelineStage[] =
    activePipeline.hasFailsafeDemo && failsafeActive && activePipeline.failsafeStages
      ? activePipeline.failsafeStages
      : activePipeline.stages;

  const selectedStage =
    currentStages.find((s) => s.id === selectedStageId) ?? currentStages[0];

  const handleSelectPipeline = (id: string) => {
    setActivePipelineId(id);
    setFailsafeActive(false);
    const next = PIPELINES.find((p) => p.id === id);
    if (next) setSelectedStageId(next.stages[0].id);
  };

  const handleToggleFailsafe = () => {
    const nextState = !failsafeActive;
    setFailsafeActive(nextState);
    if (nextState && activePipeline.failsafeStages) {
      setSelectedStageId(activePipeline.failsafeStages[0].id);
    } else {
      setSelectedStageId(activePipeline.stages[0].id);
    }
  };

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
            <Cpu className="w-4 h-4" />
            Interactive System Architectures
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Research &amp; Autonomy Pipelines
          </h2>
          <p className="text-zinc-400 mt-2 max-w-2xl">
            Click any stage to inspect latency budgets, mathematical formulations, and hardware optimizations.
          </p>
        </div>

        {/* Pipeline Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PIPELINES.map((p) => {
            const active = p.id === activePipeline.id;
            return (
              <button
                key={p.id}
                onClick={() => handleSelectPipeline(p.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#ff8a3d]/15 border-[#ff8a3d] text-[#ffa96b] shadow-lg shadow-[#ff8a3d]/10'
                    : 'bg-[#0e0e11] border-white/10 text-zinc-400 hover:text-white hover:border-white/25'
                }`}
              >
                {p.shortName}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Card */}
        <div className="rounded-2xl border border-white/10 bg-[#0e0e11] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="text-xs font-mono text-[#ff8a3d] mb-1">{activePipeline.context}</div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{activePipeline.name}</h3>
              <p className="text-sm text-zinc-400 mt-1 max-w-3xl">{activePipeline.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {activePipeline.hasFailsafeDemo && (
                <button
                  onClick={handleToggleFailsafe}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                    failsafeActive
                      ? 'bg-red-500/15 border-red-400 text-red-300 shadow-lg shadow-red-500/15'
                      : 'bg-[#ff8a3d]/15 border-[#ff8a3d]/60 text-[#ffa96b] hover:bg-[#ff8a3d]/25'
                  }`}
                >
                  {failsafeActive ? (
                    <>
                      <AlertTriangle className="w-4 h-4 animate-pulse" />
                      Failsafe Active: LiDAR-Only (&lt;150 ms)
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4" />
                      Simulate Camera Dropout
                    </>
                  )}
                </button>
              )}

              {activePipeline.diagramImage && (
                <button
                  onClick={() => setShowDiagramModal(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-[#ff8a3d]" />
                  Paper Figure
                </button>
              )}
            </div>
          </div>

          {/* Pipeline Nodes Flow */}
          <div className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
              {currentStages.map((stage, idx) => {
                const isSelected = stage.id === selectedStage.id;
                const isWarning = failsafeActive && idx === 0;
                return (
                  <div key={stage.id} className="relative flex items-center">
                    <button
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`w-full h-full text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? isWarning
                            ? 'bg-red-500/15 border-red-400 shadow-lg shadow-red-500/10'
                            : 'bg-[#ff8a3d]/12 border-[#ff8a3d] shadow-lg shadow-[#ff8a3d]/10'
                          : 'bg-[#070708] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-mono text-zinc-500">
                            STAGE 0{idx + 1}
                          </span>
                          {stage.metric && (
                            <span
                              className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                                isWarning
                                  ? 'bg-red-500/20 text-red-300'
                                  : 'bg-[#ff8a3d]/15 text-[#ffa96b]'
                              }`}
                            >
                              {stage.metric}
                            </span>
                          )}
                        </div>
                        <div className="font-semibold text-sm text-white leading-snug">
                          {stage.label}
                        </div>
                        <div className="text-xs text-zinc-400 mt-1">{stage.sublabel}</div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-mono text-[#ff8a3d]">
                        <Eye className="w-3 h-3" />
                        {isSelected ? 'Inspecting' : 'Click to inspect'}
                      </div>
                    </button>

                    {idx < currentStages.length - 1 && (
                      <div className="hidden md:flex items-center justify-center -mx-2 z-10 pointer-events-none">
                        <ArrowRight className="w-4 h-4 text-zinc-600" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Stage Detail Panel */}
          <div className="rounded-xl bg-[#070708] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-[#ff8a3d]/10 border border-[#ff8a3d]/30 text-[#ff8a3d] shrink-0 mt-0.5">
                {failsafeActive ? <Sparkles className="w-5 h-5 text-red-400" /> : <CheckCircle2 className="w-5 h-5" />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-white">{selectedStage.label}</h4>
                  <span className="text-xs font-mono text-zinc-400">({selectedStage.sublabel})</span>
                </div>
                <p className="text-sm text-zinc-300 mt-1 leading-relaxed">{selectedStage.detail}</p>
              </div>
            </div>
            {selectedStage.metric && (
              <div className="shrink-0 px-4 py-2 rounded-lg bg-[#0e0e11] border border-white/10 text-center">
                <div className="text-[10px] font-mono uppercase text-zinc-500">Key Metric</div>
                <div className="text-base font-bold font-mono text-[#ffa96b]">{selectedStage.metric}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Paper Diagram Modal */}
      {showDiagramModal && activePipeline.diagramImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowDiagramModal(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0e0e11] border border-white/15 rounded-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-white">{activePipeline.name}</h4>
                <p className="text-xs text-zinc-400">{activePipeline.context}</p>
              </div>
              <button
                onClick={() => setShowDiagramModal(false)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer"
                aria-label="Close diagram"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={activePipeline.diagramImage}
              alt={activePipeline.name}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-white p-2"
            />
          </div>
        </div>
      )}
    </section>
  );
}
