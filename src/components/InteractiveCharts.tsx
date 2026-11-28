import { useState } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

interface MetricBar {
  label: string;
  sublabel: string;
  value: number;
  maxValue: number;
  displayValue: string;
  baselineDisplay?: string;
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
      },
      {
        label: 'YOLOv11 TensorRT Speedup',
        sublabel: 'Jetson embedded deployment vs PyTorch baseline',
        value: 87,
        maxValue: 100,
        displayValue: '3.2 ms / frame',
        baselineDisplay: '8.7× speedup',
      },
      {
        label: 'LiDAR-Only ONNX Cone Classification',
        sublabel: 'Patchwork++ + DBSCAN + PCA + Intensity CNN',
        value: 94,
        maxValue: 100,
        displayValue: '94.0% Accuracy',
        baselineDisplay: '<150 ms failsafe',
      },
      {
        label: 'GraphSLAM Runtime Reduction (Ceres vs g2o)',
        sublabel: 'Migrated backend with <0.1% accuracy loss',
        value: 30,
        maxValue: 100,
        displayValue: '-30% Runtime',
        baselineDisplay: '<0.1% loss',
      },
      {
        label: 'CasADi Nonlinear MPC Lap Time Gain',
        sublabel: 'Trajectory optimization on dynamic FS tracks',
        value: 20,
        maxValue: 100,
        displayValue: '20%+ Faster Laps',
        baselineDisplay: 'Track-tested',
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
      },
      {
        label: 'Permuted MNIST Accuracy',
        sublabel: 'DINOv3 + FIGMN routing + LoRA',
        value: 96.4,
        maxValue: 100,
        displayValue: '96.4%',
        baselineDisplay: 'Task-free',
      },
      {
        label: 'Split CIFAR-100 Accuracy',
        sublabel: 'Forgetting limited to 4.3%',
        value: 49.1,
        maxValue: 100,
        displayValue: '49.1%',
        baselineDisplay: '4.3% forgetting',
      },
      {
        label: 'Manifold Purity',
        sublabel: 'Spectral-Norm penalty eliminating log-Jacobians',
        value: 55.3,
        maxValue: 100,
        displayValue: '55.3%',
        baselineDisplay: 'O(τ²) bound',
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
      },
      {
        label: 'CMOS Potency Prediction ROC-AUC',
        sublabel: 'HGT-LDM + AdaLN reality gradients',
        value: 91.13,
        maxValue: 100,
        displayValue: '0.9113 AUC',
        baselineDisplay: '0.25 Free-Bits KL',
      },
      {
        label: 'CMOS Multi-Objective Pass Rate',
        sublabel: 'PCGrad latent repair across 25,000+ molecules',
        value: 56.0,
        maxValue: 100,
        displayValue: '56.00%',
        baselineDisplay: 'Active repair',
      },
      {
        label: 'F1 DRS Peak Actuation Force Reduction',
        sublabel: 'Hybrid GA (PyGAD) + custom PSO synthesis',
        value: 81,
        maxValue: 100,
        displayValue: '-81% Peak Force',
        baselineDisplay: '-44% weight',
      },
    ],
  },
];

export function InteractiveCharts() {
  const [activeTab, setActiveTab] = useState<string>('racing');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const current = CHART_TABS.find((t) => t.id === activeTab) ?? CHART_TABS[0];

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-2">
              <BarChart3 className="w-4 h-4" />
              Quantitative Results
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Benchmarks &amp; Performance Graphs
            </h2>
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
                    ? 'bg-[#ff8a3d]/15 border-[#ff8a3d] text-[#ffa96b]'
                    : 'bg-[#0e0e11] border-white/10 text-zinc-400 hover:text-white'
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0e0e11] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">{current.title}</h3>
              <p className="text-sm text-zinc-400">{current.subtitle}</p>
            </div>
            <TrendingUp className="w-6 h-6 text-[#ff8a3d] shrink-0 hidden sm:block" />
          </div>

          <div className="space-y-4">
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
                      ? 'bg-[#070708] border-[#ff8a3d]/60'
                      : 'bg-[#070708]/70 border-white/10'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-white">
                        {bar.label}
                      </div>
                      <div className="text-xs text-zinc-400">{bar.sublabel}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {bar.baselineDisplay && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/10">
                          {bar.baselineDisplay}
                        </span>
                      )}
                      <span className="text-sm font-mono font-bold text-[#ffa96b]">
                        {bar.displayValue}
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#ff6b1a] to-[#ffb380] transition-all duration-500"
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
