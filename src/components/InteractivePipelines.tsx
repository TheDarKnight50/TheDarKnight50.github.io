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
    <section id="pipelines" className="py-20 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              <Cpu className="w-4 h-4" />
              Interactive System Architectures
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Research &amp; Autonomy Pipelines
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Click any stage to inspect latency budgets, mathematical formulations, and hardware optimizations.
            </p>
          </div>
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
                    ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-300 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {p.shortName}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div>
              <div className="text-xs font-mono text-cyan-400 mb-1">{activePipeline.context}</div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100">{activePipeline.name}</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-3xl">{activePipeline.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {activePipeline.hasFailsafeDemo && (
                <button
                  onClick={handleToggleFailsafe}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                    failsafeActive
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-lg shadow-amber-500/15'
                      : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20'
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
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-cyan-400" />
                  Paper Diagram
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
                            ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
                            : 'bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-mono text-slate-500">
                            STAGE 0{idx + 1}
                          </span>
                          {stage.metric && (
                            <span
                              className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                                isWarning
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-cyan-500/15 text-cyan-300'
                              }`}
                            >
                              {stage.metric}
                            </span>
                          )}
                        </div>
                        <div className="font-semibold text-sm text-slate-100 leading-snug">
                          {stage.label}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">{stage.sublabel}</div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
                        <Eye className="w-3 h-3" />
                        {isSelected ? 'Inspecting' : 'Click to inspect'}
                      </div>
                    </button>

                    {idx < currentStages.length - 1 && (
                      <div className="hidden md:flex items-center justify-center -mx-2 z-10 pointer-events-none">
                        <ArrowRight className="w-4 h-4 text-slate-600" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Stage Detail Panel */}
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0 mt-0.5">
                {failsafeActive ? <Sparkles className="w-5 h-5 text-amber-400" /> : <CheckCircle2 className="w-5 h-5" />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-slate-100">{selectedStage.label}</h4>
                  <span className="text-xs font-mono text-slate-400">({selectedStage.sublabel})</span>
                </div>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">{selectedStage.detail}</p>
              </div>
            </div>
            {selectedStage.metric && (
              <div className="shrink-0 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                <div className="text-[10px] font-mono uppercase text-slate-500">Key Metric</div>
                <div className="text-base font-bold font-mono text-cyan-300">{selectedStage.metric}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Paper Diagram Modal */}
      {showDiagramModal && activePipeline.diagramImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowDiagramModal(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-slate-100">
                  LiDAR-Only Perception Pipeline Architecture
                </h4>
                <p className="text-xs text-slate-400">
                  From IIT Bombay Racing Driverless manuscript (targeted for IROS 2027)
                </p>
              </div>
              <button
                onClick={() => setShowDiagramModal(false)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                aria-label="Close diagram"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={activePipeline.diagramImage}
              alt="LiDAR-only perception pipeline diagram"
              className="w-full max-h-[75vh] object-contain rounded-xl bg-white p-2"
            />
          </div>
        </div>
      )}
    </section>
  );
}
