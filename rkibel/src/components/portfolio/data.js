export const experiences = [
  {
    company: "Aurora",
    role: "Software Engineer",
    team: "Vehicle Platforms",
    dates: "August 2026 → Present",
    accent: "cyan",
    logo: {
      src: "/logos/aurora.svg",
      width: 90,
      height: 98,
      className: "h-7 w-7",
      containerClassName: "h-12 w-12",
    },
    summary:
      "Building and validating the hardware-software interface for autonomous trucks.",
    technologies: [],
  },
  {
    company: "Google",
    role: "Student Researcher",
    team: "Google Beam",
    dates: "May → September 2025",
    accent: "cyan",
    logo: {
      src: "/logos/google-g.svg",
      width: 24,
      height: 24,
      className: "h-6 w-6",
      containerClassName: "h-12 w-12",
    },
    summary:
      "Engineered camera ML tooling for a zero-copy, hardware-accelerated graphics pipeline.",
    technologies: ["cplusplus", "linux", "opengl"],
  },
  {
    company: "ServiceNow",
    role: "SWE Intern",
    team: "AI Search",
    dates: "May → September 2024",
    accent: "emerald",
    logo: {
      src: "/logos/servicenow.svg",
      width: 130,
      height: 19,
      className: "experience-servicenow-logo h-3.5 w-11",
      containerClassName: "h-12 w-12",
    },
    summary:
      "Built multimodal retrieval for text-to-image and image-to-image workflows.",
    technologies: ["python", "java", "opencv"],
  },
  {
    company: "ServiceNow",
    role: "SWE Intern",
    team: "Developer Productivity",
    dates: "May 2022 → September 2023",
    accent: "violet",
    logo: {
      src: "/logos/servicenow.svg",
      width: 130,
      height: 19,
      className: "experience-servicenow-logo h-3.5 w-11",
      containerClassName: "h-12 w-12",
    },
    summary:
      "Created and deployed static code scan automation for all engineering orgs.",
    technologies: ["java", "maven", "jenkins"],
  },
];

export const projects = [
  {
    title: "POINTER: A Real-Time Framework for Dynamic, Object-Centered Augmented Reality",
    summary:
      "Object-centered AR framework that turns everyday objects into persistent digital canvases and tangible controllers. iOS-to-cloud pipeline with 720p + 30 FPS end-to-end flow, composed of WebRTC streaming, semantic extraction, open-vocabulary segmentation, and model-free tracking.",
    visual: "pointer",
    technologies: ["swift", "livekit", "webrtc", "python", "flask"],
  },
  {
    title: "Temporally-Aware Scene Simplification for Bionic Vision",
    summary:
      "Prosthetic-vision perception pipeline that preserves hands and task-relevant objects while suppressing background clutter in egocentric daily living. Benchmarked with depth, saliency, segmentation, and hand-prior variants and trained with supervised mask quality and unsupervised temporal stability.",
    visual: "bionic",
    technologies: ["python", "pytorch", "opencv", "huggingface"],
  },
  {
    title: "Semantic 3D Reconstruction from Multi-Robot Systems",
    summary:
      "Graph-based multi-robot framework for depth prediction and semantic segmentation. Tested with 16 drones and 22K AirSim RGBD images + noise, fusing features across drones and reducing training time by 19% per epoch.",
    visual: "robots",
    technologies: ["python", "pytorch", "opencv", "open3d", "airsim"],
  },
  {
    title: "AheadOfItsTime: AOT vs JIT Compilation",
    summary:
      "Benchmark study comparing ahead-of-time and just-in-time compilation across deep-learning runtimes. Performance swings from 2× faster to 50× slower: we derive an architecture and batch aware deployment strategy.",
    visual: "aot",
    technologies: ["python", "pytorch", "onnx", "cuda", "tensorflow"],
  },
  {
    title: "Mitigating Reward Hacking",
    summary:
      "Reinforcement-learning study that induced reward hacking through intentional reward misspecification, then used frame-sequence VLM judges to detect and regularize exploitative policies. Detected 100% of hacky MuJoCo trajectories while exposing convergence limits.",
    visual: "reward",
    technologies: ["python", "mujoco", "wandb", "opencv"],
  },
];
