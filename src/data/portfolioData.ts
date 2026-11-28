export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  status: 'Under Review' | 'In Preparation' | 'Published';
  year: string;
  domain: 'Autonomous Systems' | 'Continual Learning' | 'Generative AI' | 'Optimization';
  summary: string;
  highlights: string[];
  figure?: string;
  figureCaption?: string;
  bibtex: string;
}

export interface PipelineStage {
  id: string;
  label: string;
  sublabel: string;
  metric?: string;
  detail: string;
}

export interface PipelineSystem {
  id: string;
  name: string;
  shortName: string;
  context: string;
  description: string;
  hasFailsafeDemo?: boolean;
  stages: PipelineStage[];
  failsafeStages?: PipelineStage[];
  diagramImage?: string;
}

export interface RepoProject {
  name: string;
  title: string;
  category: 'Autonomous & Robotics' | 'Deep Learning & Vision' | 'Systems & Tools';
  description: string;
  tech: string[];
  metric?: string;
  url: string;
}

export const PROFILE = {
  name: 'Aryan Kayande',
  role: 'Autonomous Systems Lead & ML Researcher',
  affiliation: 'Indian Institute of Technology Bombay (2023 – 2027)',
  degree: 'B.Tech (Honors) in Mechanical Engineering · Minor in Computer Science',
  email: 'aryankay1234@gmail.com',
  github: 'https://github.com/TheDarKnight50',
  githubHandle: 'TheDarKnight50',
  cvPath: '/assets/Aryan_Kayande_CV.pdf',
  photoPath: '/assets/Full.jpeg',
  racingHeroPath: '/assets/iitbracing_driverless.png',
  racingEtherionPath: '/assets/iitb_etherion.jpg',
  racingOrcaPath: '/assets/iitb_orca.jpg',
  racingFullPaperPath: '/assets/racing_full.png',
  racingDiagramPath: '/assets/racing_diagram.jpg',
  mission:
    'Building perception-first autonomous systems that unite real-time 3D scene understanding, continual adaptation under distribution shifts, and formal safety guarantees.',
  story:
    'Inspired by the DARPA Grand Challenge origin of Waymo, I lead the Level 4 autonomous vehicle stack at IIT Bombay Racing Driverless while conducting fundamental ML research in Optimal Transport Continual Learning and Generative Molecular Optimization.',
};

export const HERO_STATS = [
  {
    value: '1st',
    label: 'FS Portugal ’26 Overall & Driverless',
    sub: 'First Indian team to win an international FS event',
  },
  {
    value: '18 ms',
    label: 'End-to-End Fusion Latency',
    sub: 'Down from 85 ms · 3.2 ms YOLOv11 TensorRT',
  },
  {
    value: '2× NeurIPS ’26',
    label: 'Submissions Under Review',
    sub: 'DeVOT (Continual Learning) & CMOS (GenAI)',
  },
  {
    value: 'URA01',
    label: 'Undergraduate Research Award',
    sub: 'IIT Bombay · Exceptional ML Contributions',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'devot',
    title: 'DeVOT: Decomposed Variational Optimal Transport for Task-Free Continual Learning',
    authors: 'Aryan Kayande (Co-author), Prof. Debabrata Maiti et al.',
    venue: 'NeurIPS 2026 (Under Review)',
    status: 'Under Review',
    year: '2026',
    domain: 'Continual Learning',
    summary:
      'Formalizes task-free online continual learning as Wasserstein Gradient Flows, decomposing global Optimal Transport into class-conditional flows with a tight O(τ²) bound and spectral-norm penalty to eliminate expensive log-Jacobian computations.',
    highlights: [
      '49.1% accuracy on Split CIFAR-100 (forgetting limited to 4.3%)',
      '97.3% on ImageNet-R (1.1% forgetting) & 96.4% on Permuted MNIST',
      '55.3% manifold purity with DINOv3 + FIGMN routing + LoRA adapters',
    ],
    figure: '/assets/papers/devot_arch.png',
    figureCaption: 'DeVOT Architecture: Frozen encoder, FIGMN routing, active LoRA adapters, and JKO proximal Wasserstein step.',
    bibtex: `@article{kayande2026devot,
  title={DeVOT: Decomposed Variational Optimal Transport for Task-Free Continual Learning},
  author={Kayande, Aryan and others},
  journal={Under Review at NeurIPS},
  year={2026}
}`,
  },
  {
    id: 'cmos',
    title: 'CMOS: Constrained Multi-Objective Optimisation System',
    authors: 'Aryan Kayande, Prof. Debabrata Maiti et al.',
    venue: 'NeurIPS 2026 (Under Review)',
    status: 'Under Review',
    year: '2026',
    domain: 'Generative AI',
    summary:
      'Continuous latent-space optimization system for de novo drug design with active molecular repair, combining a Graph-Transformer VAE, Junction-Tree decoder, Latent Diffusion prior (HGT-LDM), and PCGrad latent gradient projection.',
    highlights: [
      '56.00% pass rate across 25,000+ generated molecules',
      '0.9113 ROC-AUC on potency & 0.9884 ROC-AUC on P-gp toxicity risk',
      '0.25 Free-Bits KL loss preventing posterior collapse + AdaLN conditioning',
    ],
    figure: '/assets/papers/cmos_landscape.png',
    figureCaption: 'CMOS 3D latent-space optimization landscape & step-by-step molecular repair trajectory.',
    bibtex: `@article{kayande2026cmos,
  title={CMOS: Constrained Multi-Objective Optimisation System},
  author={Kayande, Aryan and others},
  journal={Under Review at NeurIPS},
  year={2026}
}`,
  },
  {
    id: 'racing-lidar',
    title: 'IIT Bombay Racing Driverless: A LiDAR-Only Perception Pipeline for Cone Detection and Colour Classification in Autonomous Racing',
    authors: 'Aryan Kayande et al. (Advisor: Prof. Nived Chebrolu)',
    venue: 'Targeted for IROS 2027',
    status: 'In Preparation',
    year: '2026',
    domain: 'Autonomous Systems',
    summary:
      'A standalone five-stage LiDAR-only perception pipeline and <150 ms hot-switching failsafe that preserves cone detection and color classification even under complete camera dropout at racing speeds.',
    highlights: [
      'Five-stage pipeline: Patchwork++, DBSCAN, PCA, intensity filtering & ONNX CNN',
      '94% cone color classification accuracy with curve-fit fallback',
      'Validated on-track at Formula Student Portugal 2026 (1st Place Overall)',
    ],
    figure: '/assets/racing_full.png',
    figureCaption: 'LiDAR-only cone detection and intensity-based color classification pipeline.',
    bibtex: `@inproceedings{kayande2027lidar,
  title={IIT Bombay Racing Driverless: A LiDAR-Only Perception Pipeline for Cone Detection and Colour Classification in Autonomous Racing},
  author={Kayande, Aryan and others},
  booktitle={Manuscript in Preparation (Target: IROS 2027)},
  year={2026}
}`,
  },
  {
    id: 'f1-drs',
    title: 'Multi-Objective Synthesis and Metaheuristic Optimization of a Planar 4-Bar Slider-Crank Mechanism for Formula 1 DRS Actuation',
    authors: 'Aryan Kayande and Rohan Joshi (Advisor: Prof. Dnyanesh Pawaskar)',
    venue: 'Zenodo Technical Paper (ME701)',
    status: 'Published',
    year: '2026',
    domain: 'Optimization',
    summary:
      'Synthesizes an optimal Formula 1 Drag Reduction System (DRS) linkage using hybrid metaheuristics, benchmarking PyGAD Genetic Algorithms against custom Particle Swarm Optimization (PSO) baselines.',
    highlights: [
      '81% reduction in peak actuation force',
      '44% reduction in mechanism weight',
      'Analyzed convergence across hybrid GA/PSO objective evaluation loops',
    ],
    bibtex: `@misc{kayande2026drs,
  title={Multi-Objective Synthesis and Metaheuristic Optimization for Formula 1 DRS Actuation},
  author={Kayande, Aryan and Joshi, Rohan},
  year={2026},
  publisher={Zenodo}
}`,
  },
];

export const PIPELINES: PipelineSystem[] = [
  {
    id: 'racing',
    name: 'IITB Racing Driverless — Perception & Failsafe Stack',
    shortName: 'Autonomous Racing',
    context: 'Prof. Nived Chebrolu · FS Portugal ’26 Champion & FSAI UK ’25',
    description:
      'Real-time Level 4 perception & planning stack running on embedded Jetson hardware. Toggle the sensor dropout simulation below to inspect the <150 ms hot-switch into LiDAR-only mode.',
    hasFailsafeDemo: true,
    diagramImage: '/assets/racing_full.png',
    stages: [
      {
        id: 'sensors',
        label: 'LiDAR + Stereo Camera + IMU',
        sublabel: 'Synchronized ROS2 DDS',
        metric: 'Zero-copy',
        detail:
          'Eliminated CPU–GPU memory copies using multithreaded concurrency, cutting total pipeline latency from 85 ms down to 18 ms.',
      },
      {
        id: 'yolo',
        label: 'YOLOv11 TensorRT',
        sublabel: '2D Cone Detection',
        metric: '3.2 ms/frame',
        detail:
          'Optimised YOLOv11 inference via TensorRT on NVIDIA Jetson, achieving an 8.7x speedup over standard PyTorch execution.',
      },
      {
        id: 'ipm',
        label: 'IPM + IMU Pitch Compensation',
        sublabel: '3D Projection & Fusion',
        metric: '3.4× accuracy',
        detail:
          'Inverse Perspective Mapping fused with LiDAR point clouds and IMU pitch compensation, boosting depth accuracy 3.4× over regression.',
      },
      {
        id: 'slam',
        label: 'Ceres GraphSLAM',
        sublabel: 'Mapping & Localization',
        metric: '-30% runtime',
        detail:
          'Migrated GraphSLAM backend from g2o to Ceres Solver, achieving 30% runtime reduction with <0.1% accuracy loss.',
      },
      {
        id: 'mpc',
        label: 'CasADi Nonlinear MPC',
        sublabel: 'Trajectory & Control',
        metric: '20%+ faster laps',
        detail:
          'Nonlinear Model Predictive Control formulated in CasADi for aggressive yet bounded cornering on dynamic Formula Student tracks.',
      },
    ],
    failsafeStages: [
      {
        id: 'dropout',
        label: 'Camera Dropout Detected',
        sublabel: 'Hot-Switch Trigger',
        metric: '<150 ms',
        detail:
          'Watchdog detects camera stream loss and hot-switches to standalone LiDAR-only perception in <150 ms without restarting YOLO.',
      },
      {
        id: 'patchwork',
        label: 'Patchwork++ Ground Removal',
        sublabel: 'Point Cloud Filtering',
        metric: 'Real-time',
        detail:
          'Separates uneven track surface points from elevated cone clusters in 3D LiDAR scans.',
      },
      {
        id: 'dbscan',
        label: 'DBSCAN + PCA Geometry',
        sublabel: 'Cone Candidate Clustering',
        metric: '3D Bounds',
        detail:
          'Clusters candidate objects and applies Principal Component Analysis to reject non-cone trackside artifacts.',
      },
      {
        id: 'onnx',
        label: 'ONNX CNN + Curve-Fit Fallback',
        sublabel: 'Intensity Color Classifier',
        metric: '94% accuracy',
        detail:
          'Classifies yellow vs. blue cones purely from LiDAR return intensity & height profiles with analytical curve-fit fallback.',
      },
      {
        id: 'safe-mpc',
        label: 'Ceres SLAM + CasADi MPC',
        sublabel: 'Graceful Continuity',
        metric: 'Zero Blind Spots',
        detail:
          'Downstream SLAM and MPC continue receiving colored cone landmarks seamlessly until track completion.',
      },
    ],
  },
  {
    id: 'devot',
    name: 'DeVOT — Task-Free Continual Learning',
    shortName: 'DeVOT (NeurIPS ’26)',
    context: 'Prof. Debabrata Maiti · CMTMC Lab · URA01 Award',
    description:
      'Biology-inspired continual learning framework using Decomposed Variational Optimal Transport to eliminate catastrophic forgetting without task boundaries.',
    diagramImage: '/assets/papers/devot_arch.png',
    stages: [
      {
        id: 'dinov3',
        label: 'DINOv3 Vision Backbone',
        sublabel: 'Frozen Feature Manifold',
        metric: 'Self-Supervised',
        detail:
          'Extracts rich, generalizable visual representations across streaming non-stationary data distributions.',
      },
      {
        id: 'figmn',
        label: 'FIGMN Dynamic Routing',
        sublabel: 'Task-Free Specialization',
        metric: '55.3% purity',
        detail:
          'Routes incoming samples dynamically to specialized sub-manifolds without requiring explicit task IDs at train or test time.',
      },
      {
        id: 'lora',
        label: 'LoRA Adapters',
        sublabel: 'Parameter-Efficient Plasticity',
        metric: 'Low Overhead',
        detail:
          'Updates lightweight low-rank adaptation matrices to absorb new concepts while preserving prior representations.',
      },
      {
        id: 'wgf',
        label: 'Class-Conditional Wasserstein Flow',
        sublabel: 'O(τ²) Tight Bound',
        metric: 'No Log-Jacobians',
        detail:
          'Decomposes global Optimal Transport into class-conditional flows with a Spectral-Norm penalty, bypassing expensive log-Jacobians.',
      },
      {
        id: 'eval',
        label: 'Low-Forgetting Inference',
        sublabel: 'SOTA Continual Benchmarks',
        metric: '1.1% – 4.3% forget',
        detail:
          'Attains 97.3% on ImageNet-R (1.1% forgetting), 96.4% on Permuted MNIST, and 49.1% on Split CIFAR-100 (4.3% forgetting).',
      },
    ],
  },
  {
    id: 'cmos',
    name: 'CMOS — Constrained Molecular Discovery',
    shortName: 'CMOS (NeurIPS ’26)',
    context: 'Prof. Debabrata Maiti · DM–ML Lab (Bachelor’s Thesis)',
    description:
      'Continuous latent-space optimization with active molecular repair to balance drug potency against toxicity constraints.',
    diagramImage: '/assets/papers/cmos_arch.png',
    stages: [
      {
        id: 'vae',
        label: 'Graph-Transformer VAE',
        sublabel: '0.25 Free-Bits KL',
        metric: 'No Collapse',
        detail:
          'Encodes molecular graphs into a smooth continuous latent space while preventing posterior collapse via Free-Bits KL regularization.',
      },
      {
        id: 'ldm',
        label: 'HGT-LDM Diffusion Prior',
        sublabel: 'AdaLN Conditioning',
        metric: 'Reality Gradients',
        detail:
          'Heterogeneous Graph Transformer Latent Diffusion Model conditioned via Adaptive Layer Norm for valid chemical priors.',
      },
      {
        id: 'mmoe',
        label: 'Autograd MMOE Oracles',
        sublabel: 'Live Property Scoring',
        metric: '0.9884 AUC',
        detail:
          'Multi-gate Mixture-of-Experts oracles predict potency (0.9113 ROC-AUC) and P-gp toxicity risk (0.9884 ROC-AUC) differentiably.',
      },
      {
        id: 'pcgrad',
        label: 'PCGrad Latent Repair',
        sublabel: 'Conflict Resolution',
        metric: '56.00% Pass Rate',
        detail:
          'Projects conflicting objective gradients in latent space to simultaneously optimize potency and suppress toxicity across 25,000+ molecules.',
      },
      {
        id: 'jtree',
        label: 'Junction-Tree Decoder',
        sublabel: 'Valid De Novo Molecules',
        metric: '100% Syntactic',
        detail:
          'Reconstructs chemically valid molecular graphs from repaired latent vectors.',
      },
    ],
  },
  {
    id: 'wsod',
    name: 'Active Teacher — Weakly Supervised Object Detection',
    shortName: 'WSOD (MeDAL Lab)',
    context: 'Prof. Amit Sethi · Electrical Engineering Dept.',
    description:
      'Teacher-student active learning paradigm for cancer & object detection when dense bounding-box annotations are scarce.',
    stages: [
      {
        id: 'pool',
        label: 'Unlabeled / Weakly Labeled Pool',
        sublabel: 'Medical & Benchmark Imagery',
        metric: 'Low Budget',
        detail:
          'Starts from image-level labels or sparse bounding boxes where expert medical annotation is expensive.',
      },
      {
        id: 'teacher',
        label: 'EMA Teacher Pseudo-Labeling',
        sublabel: 'Semi-Supervised Self-Training',
        metric: 'Confidence Filtered',
        detail:
          'Generates bounding-box pseudo-labels on unlabeled scans to bootstrap the student detector.',
      },
      {
        id: 'scoring',
        label: 'Uncertainty & Class-Diversity Scoring',
        sublabel: 'Informativeness Metric',
        metric: 'Targeted Query',
        detail:
          'Ranks unlabeled samples by predictive entropy and class diversity to avoid redundant annotations.',
      },
      {
        id: 'oracle',
        label: 'Human-in-the-Loop Annotation',
        sublabel: 'Active Querying',
        metric: 'Fraction of Cost',
        detail:
          'Preserves competitive baseline detection accuracy at a fraction of standard labeling budgets.',
      },
    ],
  },
];

export const REPO_PROJECTS: RepoProject[] = [
  {
    name: 'benchmark_vlm',
    title: 'Benchmarking Multimodal Transformers (VLM)',
    category: 'Deep Learning & Vision',
    description:
      'Reproducible benchmark of CLIP, BLIP, BLIP-2, and FLAVA for image-text retrieval, captioning, and zero-shot classification on MS COCO, Flickr30k, and ImageNet.',
    tech: ['PyTorch', 'CLIP', 'BLIP-2', 'FLAVA'],
    url: 'https://github.com/TheDarKnight50/benchmark_vlm',
  },
  {
    name: 'Active-Teacher',
    title: 'Active Teacher for Semi-Supervised Detection',
    category: 'Deep Learning & Vision',
    description:
      'Implementation and validation of the Active Teacher framework combining semi-supervised pseudo-labeling with uncertainty & diversity querying.',
    tech: ['PyTorch', 'Detectron', 'Active Learning'],
    url: 'https://github.com/TheDarKnight50/Active-Teacher',
  },
  {
    name: '791_Assignment2',
    title: 'Generative Denoising Diffusion (DDPM & D3PM)',
    category: 'Deep Learning & Vision',
    description:
      'From-scratch PyTorch implementation of discrete D3PM and continuous DDPM with class-conditioned U-Nets across Linear & Cosine schedules (T=2000).',
    tech: ['PyTorch', 'U-Net', 'FID Eval'],
    metric: 'FID 62.99',
    url: 'https://github.com/TheDarKnight50/791_Assignment2',
  },
  {
    name: 'AI_Room_guard',
    title: 'AI-Powered Room Security System (EE782)',
    category: 'Deep Learning & Vision',
    description:
      'Real-time face recognition with CLAHE preprocessing, DeepFace, Gemini speech-to-text, and 3-tier voice escalation protocols.',
    tech: ['DeepFace', 'Gemini AI', 'OpenCV', 'SAPI5'],
    metric: '95%+ Acc',
    url: 'https://github.com/TheDarKnight50/AI_Room_guard',
  },
  {
    name: 'Perception-Assignment',
    title: 'Neural Network for Depth Estimation',
    category: 'Autonomous & Robotics',
    description:
      'Perception assignment implementing monocular depth estimation neural architectures and camera geometry pipelines.',
    tech: ['PyTorch', 'OpenCV', '3D Geometry'],
    url: 'https://github.com/TheDarKnight50/Perception-Assignment',
  },
  {
    name: 'Inverted-pendulum-problems',
    title: 'Control Systems & ROS2 Simulation Suite',
    category: 'Autonomous & Robotics',
    description:
      'Training and implementation repository for classical/optimal control and ROS2 integration developed for Racing Team trainees.',
    tech: ['ROS2', 'Python', 'Control Theory'],
    url: 'https://github.com/TheDarKnight50/Inverted-pendulum-problems',
  },
  {
    name: 'Racing-Team-Trainee-Modules',
    title: 'IITB Racing Autonomous Trainee Curriculum',
    category: 'Autonomous & Robotics',
    description:
      'Hands-on perception, state estimation, and autonomous racing onboarding modules for incoming IITB Racing Driverless engineers.',
    tech: ['Jupyter', 'LiDAR', 'Computer Vision'],
    url: 'https://github.com/TheDarKnight50/Racing-Team-Trainee-Modules',
  },
  {
    name: 'Network-Intrusion-Detection_CS419-Project',
    title: 'Network Intrusion Detection (CS419)',
    category: 'Systems & Tools',
    description:
      'ML-based anomaly and intrusion detection over network traffic features for CS419 Introduction to Machine Learning.',
    tech: ['scikit-learn', 'Python', 'Pandas'],
    url: 'https://github.com/TheDarKnight50/Network-Intrusion-Detection_CS419-Project',
  },
  {
    name: 'iitb-placement-monitor',
    title: 'IITB Placement Monitor',
    category: 'Systems & Tools',
    description:
      'Automated monitoring and notification tool built for IIT Bombay campus placement workflows.',
    tech: ['Python', 'Automation'],
    url: 'https://github.com/TheDarKnight50/iitb-placement-monitor',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: 'Feb 2024 – Present',
    role: 'Chief Autonomous Systems Officer & Team Lead',
    org: 'IIT Bombay Racing Driverless',
    advisor: 'Prof. Nived Chebrolu (CSE)',
    highlights: [
      'Leading Level 4 autonomous vehicle division in a 100+ student team; 1st Overall & Driverless Champion at FS Portugal ’26.',
      '4th Overall & 3rd Business Pitch at FSAI UK ’25 (Silverstone); 4th in Real World AI.',
      'Cut LiDAR–Camera fusion latency from 85 ms to 18 ms; TensorRT YOLOv11 at 3.2 ms/frame; <150 ms LiDAR-only failsafe.',
    ],
  },
  {
    period: 'May 2025 – Present',
    role: 'Undergraduate Researcher (URA01 Awardee)',
    org: 'CMTMC & DM–ML Lab, IIT Bombay',
    advisor: 'Prof. Debabrata Maiti',
    highlights: [
      'Co-authored DeVOT (NeurIPS ’26 under review): Wasserstein Gradient Flow continual learning with 4.3% forgetting on CIFAR-100.',
      'Co-authored CMOS (NeurIPS ’26 under review): HGT-LDM + PCGrad molecular optimization with 56.00% pass rate over 25k+ molecules.',
    ],
  },
  {
    period: 'May 2026 – Jul 2026',
    role: 'AI–ML Intern (Full-Time Return Offer)',
    org: 'PhillipCapital India',
    advisor: 'Awarded Manager’s Recommendation',
    highlights: [
      'Architected a Multi-Agent AI pipeline converting 50+ page equity reports into photorealistic video within minutes.',
      '95%+ similarity Voice Cloning TTS + FLUX ImageGen microservices on GCP achieving 8× higher throughput.',
    ],
  },
  {
    period: 'Feb 2026 – Jul 2026',
    role: 'Student Contributor — LLM Inference Systems',
    org: 'TensorMem.ai',
    advisor: 'vLLM & LMCache Stack',
    highlights: [
      'Evaluated KV-cache compression algorithms (TurboQuant, CacheGen encoder-decoder) integrated into vLLM & LMCache.',
      'Benchmarked output coherence and memory-latency tradeoffs against uncompressed baselines.',
    ],
  },
  {
    period: 'Apr 2025 – Dec 2025',
    role: 'Research Intern — Weakly Supervised Object Detection',
    org: 'MeDAL Lab, IIT Bombay',
    advisor: 'Prof. Amit Sethi (EE)',
    highlights: [
      'Adapted Active Teacher pseudo-labeling + uncertainty/diversity scoring to medical imaging cancer detection.',
      'Replicated competitive WSOD baselines at a fraction of standard annotation budgets.',
    ],
  },
  {
    period: 'Nov 2024 – Dec 2025',
    role: 'IIT Bombay Contingent (Inter-IIT Tech Meet 13.0 & 14.0)',
    org: 'Inter-IIT Tech Meet (23 IITs)',
    advisor: 'Swarm Robotics & Agentic AI',
    highlights: [
      'Inter-IIT 13.0: Overall Silver Medal & Swarm Robotics Bronze (automated YOLO dataset generation, 95%+ test accuracy).',
      'Inter-IIT 14.0: Streaming-native financial middleware on Pathway + Graph Transformer fraud detection (72% F1).',
    ],
  },
  {
    period: 'Jul 2025 – Dec 2026',
    role: 'Head Teaching Assistant (CS101) & WnCC Convenor',
    org: 'IIT Bombay CSE & Web and Coding Club',
    advisor: 'Prof. Abir De (CSE)',
    highlights: [
      'Coordinated 50+ TAs alongside faculty for 600+ undergraduate students in CS101.',
      'As WnCC Institute Convenor, organized DSA Bootcamp (1000+ registrations) and built Python game engine for CodeWars 2025.',
    ],
  },
];
