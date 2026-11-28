import { Flag, Gauge, Trophy, Video } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function RacingShowcase() {
  return (
    <section id="racing" className="py-20 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
            <Flag className="w-4 h-4" />
            Physical Autonomy on Track
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            IIT Bombay Racing Driverless
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl">
            Chief Autonomous Systems Officer &amp; Team Lead · Leading the Level 4 autonomous EV division among 100+ engineers.
          </p>
        </div>

        {/* Hero Car Feature Card with Background Image */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 mb-8">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${PROFILE.racingHeroPath})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />

          <div className="relative z-10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono">
                <Trophy className="w-3.5 h-3.5" />
                1st Place Overall &amp; Driverless Champion — FS Portugal ’26
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                First Indian Team in History to Win an International Formula Student Competition
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Track testing proved that offline models fail at racing speeds when CPU–GPU copies stall or cameras drop out. I re-engineered the perception &amp; control stack around embedded Jetson realities: zero-copy LiDAR–Camera fusion (85 ms → 18 ms), TensorRT YOLOv11 (3.2 ms/frame), Ceres GraphSLAM (-30% runtime), CasADi nonlinear MPC (20%+ faster laps), and a &lt;150 ms LiDAR-only failsafe.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="text-lg font-bold font-mono text-cyan-300">FS Portugal ’26</div>
                  <div className="text-xs text-slate-400 mt-0.5">1st Overall &amp; Driverless</div>
                </div>
                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="text-lg font-bold font-mono text-cyan-300">FSAI UK ’25</div>
                  <div className="text-xs text-slate-400 mt-0.5">4th Overall / 25+ Teams</div>
                </div>
                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 col-span-2 sm:col-span-1">
                  <div className="text-lg font-bold font-mono text-cyan-300">Silverstone Pitch</div>
                  <div className="text-xs text-slate-400 mt-0.5">3rd Business · 4th Real World AI</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950/90 shadow-2xl">
                <img
                  src={PROFILE.racingHeroPath}
                  alt="IIT Bombay Racing Driverless EV"
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="p-3.5 flex items-center justify-between text-xs font-mono text-slate-400 border-t border-slate-800">
                  <span className="flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                    IIT Bombay Racing Driverless
                  </span>
                  <span>Level 4 Stack</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Media & Track Footage Ready Slot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-cyan-400 mb-1">PAPER FIGURE · IROS ’27 TARGET</div>
              <h4 className="text-lg font-bold text-slate-100 mb-2">
                LiDAR-Only Cone Detection &amp; Color Classification
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                Five-stage point-cloud pipeline (Patchwork++, DBSCAN, PCA, intensity filtering, ONNX CNN) achieving 94% classification accuracy without camera input.
              </p>
            </div>
            <img
              src={PROFILE.racingDiagramPath}
              alt="LiDAR-Only Perception Pipeline Diagram"
              className="w-full h-52 object-contain rounded-xl bg-white p-2 border border-slate-800"
            />
          </div>

          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-6 flex flex-col items-center justify-center text-center">
            <div className="p-3.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-4">
              <Video className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-100">Track Runs &amp; Onboard Video Gallery</h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-sm leading-relaxed">
              Ready for your FS Portugal ’26 &amp; Silverstone onboard camera/RViz recordings. Drop <code className="text-cyan-300">.mp4</code> clips or track photos into <code className="text-cyan-300">public/assets/</code> to display them here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
