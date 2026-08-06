export const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "Email", href: "mailto:ron.kibel1@gmail.com" },
  { label: "GitHub", href: "https://github.com/rkibel" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rkibel/" },
];

export const experiences = [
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
  },
  {
    company: "ServiceNow",
    role: "SWE",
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
  },
  {
    company: "ServiceNow",
    role: "SWE",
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
  },
];

export const projects = [
  {
    title: "POINTER",
    kicker: "Featured",
    summary:
      "A Real-Time Framework for Dynamic, Object-Centered Augmented Reality",
    areas: ["Object-Centered AR", "6DoF Pose", "Vision-Language Models"],
    visual: "pointer",
    featured: true,
  },
  {
    title: "Temporally-Aware Scene Simplification for Bionic Vision",
    summary:
      "Deep learning pipeline for temporally consistent egocentric indoor scene simplification for retinal prostheses.",
    areas: ["Bionic Vision", "Scene Simplification", "Temporal Consistency"],
    visual: "bionic",
  },
  {
    title: "Semantic 3D Reconstruction from Multi-Robot Systems",
    summary:
      "Graph-based multi-robot perception framework for depth prediction and semantic segmentation.",
    areas: ["3D Reconstruction", "Multi-Robot Perception", "Semantic Segmentation"],
    visual: "robots",
  },
  {
    title: "AheadOfItsTime: AOT vs JIT Compilation",
    summary:
      "Benchmark study comparing ahead-of-time and just-in-time compilation strategies across deep learning runtimes.",
    areas: ["Deep Learning Systems", "AOT Compilation", "JIT Compilation"],
    visual: "aot",
  },
  {
    title: "Mitigating Reward Hacking",
    summary:
      "Examining reward design and mitigation strategies for unintended optimization behavior in reinforcement learning.",
    areas: ["Reinforcement Learning", "Reward Design", "AI Safety"],
    visual: "reward",
  },
];

export const skills = [
  {
    title: "Languages",
    items: ["Python", "C++", "Java", "JavaScript", "HTML/CSS", "SQL"],
  },
  {
    title: "Computer Vision / ML",
    items: ["PyTorch", "TensorFlow/Keras", "OpenCV", "CLIP", "CUDA", "ONNX"],
  },
  {
    title: "Graphics / Systems",
    items: ["OpenGL", "VA-API", "DRM", "Real-time pipelines", "Hardware acceleration"],
  },
  {
    title: "Infrastructure / Tools",
    items: ["Docker", "GCP", "Git", "DVC", "Maven", "Jenkins CI/CD"],
  },
];

export const education = [
  {
    degree: "MS, Computer Science",
    school: "UC Santa Barbara",
    dates: "December 2024 → December 2025",
    details: ["4.0 GPA", "Computer Vision", "Deep Learning"],
  },
  {
    degree: "BS, Computer Science",
    school: "UC Santa Barbara",
    dates: "September 2021 → December 2024",
    details: ["4.0 GPA", "Valedictorian, UCSB Class of 2025"],
  },
  {
    degree: "BS, Applied Mathematics",
    school: "UC Santa Barbara",
    dates: "September 2021 → December 2024",
    details: ["4.0 GPA", "Valedictorian, UCSB Class of 2025"],
  },
];
