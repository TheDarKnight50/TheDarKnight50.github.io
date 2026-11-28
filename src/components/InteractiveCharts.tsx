import { useState } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

interface MetricBar {
  label: string;
  sublabel: string;
  value: number;
  maxValue: number;
  displayValue: string;
  baselineDisplay?: string;
  accent: string;
}

const CHART_TABS: {
  id: string;
  title: string;
  subtitle: string;
  bars: MetricBar[];
}[] = [
  {
    id: 'racing',
    title: 'Autonomous Racing & Perception',
    subtitle: 'On-vehicle benchmarks on NVIDIA Jetson & Formula Student dynamic events',
    bars: [
      {
        label: 'End-to-End Fusion Latency Reduction',
        sublabel: 'Zero-copy CPU–GPU & multithreaded concurrency',
        value: 78.8,
        maxValue: 100,
        displayValue: '18 ms (vs 85 ms)',
        baselineDisplay: '4.7× faster',
        accent: 'from-cyan-400 to-blue-500',
      },
      {
        label: 'YOLOv11 TensorRT Speedup',
        sublabel: 'Jetson embedded deployment vs PyTorch baseline',
        value: 87,
        maxValue: 100,
        displayValue: '3.2 ms / frame',
        baselineDisplay: '8.7× speedup',
        accent: 'from-emerald-400 to-cyan-500',
      },
      {
        label: 'LiDAR-Only ONNX Cone Classification',
        sublabel: 'Patchwork++ + DBSCAN + PCA + Intensity CNN',
        value: 94,
        maxValue: 100,
        displayValue: '94.0% Accuracy',
        baselineDisplay: '<150 ms failsafe',
        accent: 'from-sky-400 to-indigo-500',
      },
      {
        label: 'GraphSLAM Runtime Reduction (Ceres vs g2o)',
        sublabel: 'Migrated backend with <0.1% accuracy loss',
        value: 30,
        maxValue: 100,
        displayValue: '-30% Runtime',
        baselineDisplay: '<0.1% loss',
        accent: 'from-violet-400 to-purple-500',
      },
      {
        label: 'CasADi Nonlinear MPC Lap Time Gain',
        sublabel: 'Trajectory optimization on dynamic FS tracks',
        value: 20,
        maxValue: 100,
        displayValue: '20%+ Faster Laps',
        baselineDisplay: 'Track-tested',
        accent: 'from-amber-400 to-orange-500',
      },
    ],
  },
  {
    id: 'devot',
    title: 'DeVOT Continual Learning',
    subtitle: 'Task-free online continual learning via Class-Conditional Wasserstein Flows (NeurIPS ’26)',
    bars: [
      {
        label: 'ImageNet-R Accuracy',
        sublabel: 'Forgetting limited to 1.1%',
        value: 97.3,
        maxValue: 100,
        displayValue: '97.3%',
        baselineDisplay: '1.1% forgetting',
        accent: 'from-cyan-400 to-emerald-400',
      },
      {
        label: 'Permuted MNIST Accuracy',
        sublabel: 'DINOv3 + FIGMN routing + LoRA',
        value: 96.4,
        maxValue: 100,
        displayValue: '96.4%',
        baselineDisplay: 'Task-free',
        accent: 'from-sky-400 to-blue-500',
      },
      {
        label: 'Split CIFAR-100 Accuracy',
        sublabel: 'Forgetting limited to 4.3%',
        value: 49.1,
        maxValue: 100,
        displayValue: '49.1%',
        baselineDisplay: '4.3% forgetting',
        accent: 'from-indigo-400 to-violet-500',
      },
      {
        label: 'Manifold Purity',
        sublabel: 'Spectral-Norm penalty eliminating log-Jacobians',
        value: 55.3,
        maxValue: 100,
        displayValue: '55.3%',
        baselineDisplay: 'O(τ²) bound',
        accent: 'from-fuchsia-400 to-pink-500',
      },
    ],
  },
  {
    id: 'cmos',
    title: 'CMOS & Optimization',
    subtitle: 'Generative drug design (NeurIPS ’26) & F1 DRS mechanism synthesis (Zenodo)',
    bars: [
      {
        label: 'CMOS P-gp Toxicity Risk ROC-AUC',
        sublabel: 'Autograd-enabled MMOE oracle',
        value: 98.84,
        maxValue: 100,
        displayValue: '0.9884 AUC',
        baselineDisplay: '25k+ molecules',
        accent: 'from-emerald-400 to-teal-500',
      },
      {
        label: 'CMOS Potency Prediction ROC-AUC',
        sublabel: 'HGT-LDM + AdaLN reality gradients',
        value: 91.13,
        maxValue: 100,
        displayValue: '0.9113 AUC',
        baselineDisplay: '0.25 Free-Bits KL',
        accent: 'from-cyan-400 to-blue-500',
      },
      {
        label: 'CMOS Multi-Objective Pass Rate',
        sublabel: 'PCGrad latent repair across 25,000+ molecules',
        value: 56.0,
        maxValue: 100,
        displayValue: '56.00%',
        baselineDisplay: 'Active repair',
        accent: 'from-violet-400 to-indigo-500',
      },
      {
        label: 'F1 DRS Peak Actuation Force Reduction',
        sublabel: 'Hybrid GA (PyGAD) + custom PSO synthesis',
        value: 81,
        maxValue: 100,
        displayValue: '-81% Peak Force',
        baselineDisplay: '-44% weight',
        accent: 'from-amber-400 to-rose-500',
      },
    ],
  },
];

export function InteractiveCharts() {
  const [activeTab, setActiveTab] = useState<string>('racing');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const current = CHART_TABS.find((t) => t.id === activeTab) ?? CHART_TABS[0];

  return (
    <section id="benchmarks" className="py-20 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              <BarChart3 className="w-4 h-4" />
              Quantitative Results
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Benchmarks &amp; Performance Graphs
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Verified numbers from on-track Formula Student runs, NeurIPS ’26 manuscripts, and graduate coursework.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CHART_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setHoveredIdx(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-300'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/80">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-100">{current.title}</h3>
              <p className="text-sm text-slate-400">{current.subtitle}</p>
            </div>
            <TrendingUp className="w-6 h-6 text-cyan-400 shrink-0 hidden sm:block" />
          </div>

          <div className="space-y-5">
            {current.bars.map((bar, idx) => {
              const widthPct = Math.min(100, Math.max(6, (bar.value / bar.maxValue) * 100));
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={bar.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`p-4 rounded-xl border transition-all ${
                    isHovered
                      ? 'bg-slate-950/90 border-cyan-500/40'
                      : 'bg-slate-950/50 border-slate-800/70'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-slate-100">
                        {bar.label}
                      </div>
                      <div className="text-xs text-slate-400">{bar.sublabel}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {bar.baselineDisplay && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-slate-300">
                          {bar.baselineDisplay}
                        </span>
                      )}
                      <span className="text-sm font-mono font-bold text-cyan-300">
                        {bar.displayValue}
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${bar.accent} transition-all duration-500`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
