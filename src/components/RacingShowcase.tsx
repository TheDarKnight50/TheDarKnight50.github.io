import { Flag, Gauge, Trophy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function RacingShowcase() {
  return (
    <section className="pb-16">
      {/* Full-Bleed Animated Track Motion Hero (Car Running in Background) */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#070708]">
        {/* Animated moving car background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 animate-track-pan pointer-events-none"
          style={{ backgroundImage: `url(${PROFILE.racingEtherionPath})` }}
        />
        {/* Dynamic speed-streak telemetry lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[22%] left-0 w-72 h-[1px] bg-gradient-to-r from-transparent via-[#ff8a3d] to-transparent animate-speed-streak" />
          <div
            className="absolute top-[64%] left-0 w-96 h-[1px] bg-gradient-to-r from-transparent via-[#ffa96b] to-transparent animate-speed-streak"
            style={{ animationDelay: '1.1s' }}
          />
          <div
            className="absolute top-[82%] left-0 w-56 h-[1px] bg-gradient-to-r from-transparent via-[#ff6b1a] to-transparent animate-speed-streak"
            style={{ animationDelay: '0.5s' }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708] via-[#070708]/80 to-[#070708]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/60" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff8a3d]/15 border border-[#ff8a3d]/50 text-[#ffa96b] text-xs font-mono">
              <Trophy className="w-3.5 h-3.5" />
              1st Place Overall &amp; Driverless Champion — FS Portugal ’26
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              IIT Bombay Racing <span className="text-[#ff8a3d]">Driverless</span>
            </h1>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Chief Autonomous Systems Officer &amp; Team Lead. Leading the Level 4 autonomous EV division among 100+ engineers — the first Indian team in history to win an international Formula Student competition.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-[#0e0e11]/90 border border-white/10 p-3.5">
                <div className="text-lg font-bold font-mono text-[#ffa96b]">FS Portugal ’26</div>
                <div className="text-xs text-zinc-400 mt-0.5">1st Overall &amp; Driverless</div>
              </div>
              <div className="rounded-xl bg-[#0e0e11]/90 border border-white/10 p-3.5">
                <div className="text-lg font-bold font-mono text-[#ffa96b]">FSAI UK ’25</div>
                <div className="text-xs text-zinc-400 mt-0.5">4th Overall / 25+ Teams</div>
              </div>
              <div className="rounded-xl bg-[#0e0e11]/90 border border-white/10 p-3.5 col-span-2 sm:col-span-1">
                <div className="text-lg font-bold font-mono text-[#ffa96b]">Silverstone Pitch</div>
                <div className="text-xs text-zinc-400 mt-0.5">3rd Business · 4th Real World AI</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0e0e11] shadow-2xl">
              <img
                src={PROFILE.racingHeroPath}
                alt="IIT Bombay Racing Driverless EV"
                className="w-full h-60 sm:h-72 object-cover"
              />
              <div className="p-3.5 flex items-center justify-between text-xs font-mono text-zinc-400 border-t border-white/10">
                <span className="flex items-center gap-1.5 text-zinc-200">
                  <Gauge className="w-3.5 h-3.5 text-[#ff8a3d]" />
                  18 ms Fusion · 3.2 ms YOLOv11
                </span>
                <span className="text-[#ffa96b]">Level 4 Stack</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cars & Paper Figure Gallery */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff8a3d] mb-3">
          <Flag className="w-4 h-4" />
          Vehicles &amp; On-Track Perception
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          IITB Racing Fleet &amp; LiDAR-Only Paper Figure
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0e0e11]">
            <img
              src={PROFILE.racingEtherionPath}
              alt="IIT Bombay Racing Etherion"
              className="w-full h-52 object-cover"
            />
            <div className="p-4 border-t border-white/10">
              <div className="font-semibold text-white text-sm">Etherion EV</div>
              <div className="text-xs text-zinc-400 mt-0.5">Carbon-fiber monocoque electric racecar</div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0e0e11]">
            <img
              src={PROFILE.racingOrcaPath}
              alt="IIT Bombay Racing Orca"
              className="w-full h-52 object-cover"
            />
            <div className="p-4 border-t border-white/10">
              <div className="font-semibold text-white text-sm">Orca EV Platform</div>
              <div className="text-xs text-zinc-400 mt-0.5">Formula Student electric testbed</div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0e0e11]">
            <img
              src={PROFILE.racingHeroPath}
              alt="IIT Bombay Racing Driverless"
              className="w-full h-52 object-cover"
            />
            <div className="p-4 border-t border-white/10">
              <div className="font-semibold text-white text-sm">Driverless Autonomous Stack</div>
              <div className="text-xs text-zinc-400 mt-0.5">LiDAR + Stereo + Jetson TensorRT + CasADi MPC</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0e0e11] p-6">
          <div className="text-xs font-mono text-[#ff8a3d] mb-1">PAPER FIGURE · IROS ’27 TARGET</div>
          <h3 className="text-lg font-bold text-white mb-2">
            LiDAR-Only Cone Detection &amp; Color Classification Pipeline
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mb-4">
            Five-stage point-cloud pipeline (Patchwork++, DBSCAN, PCA, intensity filtering, ONNX CNN + curve-fit fallback) achieving 94% classification accuracy in &lt;150 ms failsafe mode.
          </p>
          <img
            src={PROFILE.racingFullPaperPath}
            alt="LiDAR-Only Perception Pipeline Diagram"
            className="w-full max-h-[420px] object-contain rounded-xl bg-white p-3 border border-white/10"
          />
        </div>
      </div>
    </section>
  );
}
