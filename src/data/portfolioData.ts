export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'AI & MACHINE LEARNING' | 'WEB APPLICATIONS' | 'CREATIVE WORKS';
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  youtubeUrl?: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  badge: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon: string;
    description: string;
  }[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string;
  skillsGained: string[];
  badgeColor: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  type: 'education' | 'experience';
}

export const PORTFOLIO_DATA = {
  hero: {
    firstName: "CHATHUKA",
    lastName: "PEHESARA",
    titles: [
      "FULL-STACK DEVELOPER",
      "AI DEVELOPER",
      "AI CINEMATIC VIDEO CREATOR"
    ],
    tagline: "I build intelligent systems and craft cinematic worlds with AI.",
    profileCutout: "/assets/profile.png",
    profileStudio: "/assets/profile.png",
    profileThumb: "/assets/profile_preview.jpg",
  },
  about: {
    headline: "BEYOND THE DIGITAL FRONTIER",
    summary: "Currently pursuing a BSc (Hons) in Artificial Intelligence at SLIIT. I specialize in developing full-stack web and mobile systems, integrating machine learning pipelines, and crafting clean, responsive, and performance-optimized user interfaces.",
    pillars: [
      {
        title: "Web Development",
        role: "Full-Stack Architect",
        description: "Crafting beautiful, production-grade applications with modern full-stack tools, React, Express, and databases.",
        icon: "Globe",
        glow: "cyan",
        tags: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB"]
      },
      {
        title: "AI/ML Solutions",
        role: "Cognitive Engineer",
        description: "Designing, training, and integrating deep learning neural networks, RAG pipelines, and LLM structures.",
        icon: "Cpu",
        glow: "violet",
        tags: ["PyTorch", "TensorFlow", "LangChain", "Gemini AI", "RAG Pipelines"]
      },
      {
        title: "Cinematic AI Videos",
        role: "Visual Storyteller",
        description: "Creating high-fidelity digital narratives, VFX motion graphics, and AI-powered audio-video generation.",
        icon: "Video",
        glow: "amber",
        tags: ["Runway ML", "Kling AI", "Sora", "After Effects", "ComfyUI"]
      }
    ],
    statistics: [
      { label: "Projects Completed", value: 9, suffix: "", display: "09" },
      { label: "AI Models Built", value: 4, suffix: "", display: "04" },
      { label: "Videos Created", value: 14, suffix: "", display: "14" },
      { label: "Years Experience", value: 2, suffix: "", display: "02" },
    ]
  },
  skills: [
    {
      id: "development",
      name: "DEVELOPMENT",
      badge: "Core Engineering",
      description: "Scalable client-server architectures, low-latency microservices, responsive interfaces, and relational/document databases.",
      skills: [
        { name: "React", level: "Production", icon: "Code2", description: "Modern hooks, concurrent rendering, context architecture" },
        { name: "Next.js", level: "Production", icon: "Layers", description: "App Router, SSR, Server Actions, edge optimization" },
        { name: "Node.js", level: "Backend", icon: "Server", description: "Event-driven runtime, scalable asynchronous engines" },
        { name: "Python", level: "Data / AI", icon: "Terminal", description: "Scientific computing, automation, ML training scripts" },
        { name: "PostgreSQL", level: "Relational DB", icon: "Database", description: "ACID transactions, indexed schemas, complex joins" },
        { name: "MongoDB", level: "Document DB", icon: "HardDrive", description: "Aggregations, dynamic schemata, horizontal scaling" },
        { name: "Docker", level: "DevOps", icon: "Box", description: "Containerized deployment pipelines, environment parity" },
        { name: "REST APIs", level: "Architecture", icon: "Network", description: "Robust stateless protocols, authentication, OpenAPI" },
      ]
    },
    {
      id: "ai-ml",
      name: "AI & MACHINE LEARNING",
      badge: "Neural Systems",
      description: "Autonomous reasoning agents, computer vision classifiers, multimodal diffusion workflows, and context-aware LLMs.",
      skills: [
        { name: "TensorFlow", level: "Deep Learning", icon: "Activity", description: "Gradient computation, model training, graph execution" },
        { name: "PyTorch", level: "Neural Networks", icon: "Cpu", description: "Dynamic computation graphs, CNN vision classifiers" },
        { name: "LangChain", level: "Agent Orchestration", icon: "GitFork", description: "Sequential chains, memory vectors, tool calling" },
        { name: "OpenAI API", level: "LLM Integration", icon: "Sparkles", description: "Structured outputs, function calling, embeddings" },
        { name: "Hugging Face", level: "Model Ecosystem", icon: "Share2", description: "Transformers, open-weights finetuning, inference" },
        { name: "ComfyUI", level: "Node Diffusion", icon: "Workflow", description: "Node-based generative pipelines, ControlNet conditioning" },
        { name: "Stable Diffusion", level: "Image Synthesis", icon: "Eye", description: "Latent diffusion models, LoRA adaptation, checkpoints" },
      ]
    },
    {
      id: "creative",
      name: "CREATIVE TOOLS",
      badge: "Digital Cinema",
      description: "Generative video diffusion, high-fidelity VFX compositions, procedural motion graphics, and neural audio synthesis.",
      skills: [
        { name: "Runway ML", level: "Gen-3 Motion", icon: "Film", description: "Camera motion controls, video-to-video style transfer" },
        { name: "Kling AI", level: "Temporal Video", icon: "Video", description: "High-frame-rate physics simulation, character consistency" },
        { name: "Sora", level: "Hyper-Realism", icon: "Maximize2", description: "High-coherence cinematic sequences, photorealistic lighting" },
        { name: "Adobe Premiere", level: "Post-Production", icon: "Sliders", description: "Pacing, multi-track audio engineering, color timing" },
        { name: "After Effects", level: "VFX & Motion", icon: "Wand2", description: "3D camera tracking, particle systems, optical flares" },
        { name: "ElevenLabs", level: "Voice Synthesis", icon: "Volume2", description: "Neural voice cloning, emotion control, dynamic delivery" },
      ]
    }
  ],
  projects: [
    {
      id: "decision-simulator",
      number: "01",
      title: "Decision-Simulator-AI",
      subtitle: "Cognitive Modeling & Behavioral Science Engine",
      description: "Cognitive-modeling and decision-science simulator utilizing Gemini AI agents, multi-perspective bias analysis, and an interactive telemetry GUI.",
      category: "AI & MACHINE LEARNING",
      technologies: ["React Native", "Expo", "Gemini AI", "Express", "Node.js"],
      imageUrl: "/assets/projects/project_decision_simulator.png",
      githubUrl: "https://github.com/Chathuka-Pehesara/Decision-Simulator-AI",
      highlights: [
        "Simulates complex multi-agent cognitive decision paths",
        "Evaluates cognitive biases with Gemini AI natural language agents",
        "Dual terminal GUI interface and reactive client views"
      ]
    },
    {
      id: "booklink",
      number: "02",
      title: "BooKlink Book Club",
      subtitle: "Social Book Discovery & Reading Community Platform",
      description: "Full-stack web and mobile application connecting book lovers with discovery, organization, and real-time social sharing features.",
      category: "WEB APPLICATIONS",
      technologies: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
      imageUrl: "/assets/projects/project_booklink.png",
      githubUrl: "https://github.com/Chathuka-Pehesara/BooKlink-web_mobile",
      highlights: [
        "End-to-end user authentication, shelves, and review pipelines",
        "Integrated real-time reading progress and discussion circles",
        "Cross-platform responsive design supporting mobile and desktop"
      ]
    },
    {
      id: "snake-venom",
      number: "03",
      title: "Snake Venom Classifier",
      subtitle: "Deep Learning Medical Computer Vision Classifier",
      description: "Clinical computer vision application deploying PyTorch and convolutional neural networks to classify snake specimens with confidence scoring.",
      category: "AI & MACHINE LEARNING",
      technologies: ["Python", "PyTorch", "ResNet-50", "OpenCV", "Flask"],
      imageUrl: "/assets/projects/project_snake_classifier.png",
      githubUrl: "https://github.com/Chathuka-Pehesara/snake-venom-classifier",
      highlights: [
        "Trained CNN on diverse herpetological datasets with 98.6% accuracy",
        "Instant diagnostic hazard classification with confidence breakdown",
        "Emergency clinical protocols and first-aid antivenom integration"
      ]
    },
    {
      id: "embercrown-reel",
      number: "04",
      title: "EmberCrown Cinematic Reel",
      subtitle: "AI Narrative Cinema & High-Fidelity Motion Showcase",
      description: "Motion graphics and AI-driven video synthesis bringing together high-fidelity design concepts, temporal video diffusion, VFX, and audio narration.",
      category: "CREATIVE WORKS",
      technologies: ["Runway Gen-3", "Kling AI", "After Effects", "ElevenLabs"],
      imageUrl: "/assets/projects/project_embercrown.png",
      youtubeUrl: "https://youtube.com/@EmberCrownStudios",
      highlights: [
        "Cinematic narrative synthesis blending Gen-AI and motion graphics",
        "Custom 3D optical flare compositions and spatial sound design",
        "Signature reel for the EmberCrown Studios universe"
      ]
    },
    {
      id: "neuromatrix-rag",
      number: "05",
      title: "NeuroMatrix RAG Hub",
      subtitle: "Multi-Vector Enterprise Semantic Search Agent",
      description: "Enterprise multi-vector knowledge hub combining dense embeddings, BM25 sparse search, and reranking agents for grounded LLM synthesis.",
      category: "AI & MACHINE LEARNING",
      technologies: ["Python", "LangChain", "Qdrant", "OpenAI Embeddings", "FastAPI"],
      imageUrl: "/assets/projects/project_neuromatrix_rag.png",
      githubUrl: "https://github.com/Chathuka-Pehesara",
      highlights: [
        "Hybrid dense-sparse retrieval with sub-40ms P99 latency",
        "Hallucination guardrails and automated citation verification",
        "High-dimensional vector cluster visualizer and chunk inspector"
      ]
    },
    {
      id: "apexcloud",
      number: "06",
      title: "ApexCloud Observability",
      subtitle: "Kubernetes Mesh & Distributed Telemetry Console",
      description: "Production observability platform monitoring containerized microservices, ingress request rates, cluster health, and OpenTelemetry distributed traces.",
      category: "WEB APPLICATIONS",
      technologies: ["Next.js", "TypeScript", "Docker", "Kubernetes", "Prometheus"],
      imageUrl: "/assets/projects/project_apexcloud.png",
      githubUrl: "https://github.com/Chathuka-Pehesara",
      highlights: [
        "Live distributed tracing across multi-zone Kubernetes clusters",
        "Interactive real-time CPU, memory, and ingress telemetry graphs",
        "Microservice dependency mesh with automated SLA breach alerts"
      ]
    },
    {
      id: "visionflow",
      number: "07",
      title: "VisionFlow Edge AI",
      subtitle: "TensorRT Video Analytics & Object Tracking",
      description: "High-throughput edge computing video pipeline running YOLO and TensorRT on embedded hardware for real-time multi-camera tracking.",
      category: "AI & MACHINE LEARNING",
      technologies: ["Python", "TensorRT", "CUDA", "YOLOv8", "OpenCV"],
      imageUrl: "/assets/projects/project_visionflow.png",
      githubUrl: "https://github.com/Chathuka-Pehesara",
      highlights: [
        "8.2ms inference latency with hardware-accelerated TensorRT FP16",
        "Multi-stream 60 FPS video tracking across quad camera feeds",
        "Class proportion analytics and automated perimeter boundary checks"
      ]
    },
    {
      id: "synapsestudio",
      number: "08",
      title: "SynapseStudio Audio",
      subtitle: "Neural Voice Synthesis & Spectral Mastering Suite",
      description: "Digital audio workstation and neural voice synthesis environment featuring spectral waterfall visualization, vocal cloning, and multi-stem mixing.",
      category: "CREATIVE WORKS",
      technologies: ["Web Audio API", "ElevenLabs", "Tone.js", "Python", "DSP"],
      imageUrl: "/assets/projects/project_synapsestudio.png",
      githubUrl: "https://github.com/Chathuka-Pehesara",
      highlights: [
        "Real-time spectral waterfall and formant visualizer",
        "4-stem neural channel mixer with gain faders and audio FX",
        "Custom emotion-conditioned voice cloning and dynamic pitch glide"
      ]
    },
    {
      id: "nipun-erp",
      number: "09",
      title: "Nipun Logistics ERP",
      subtitle: "Commercial Multi-Warehouse Supply Chain Ledger",
      description: "Enterprise resource planning and multi-depot inventory ledger with real-time consignment dispatch tracking, purchase orders, and supplier metrics.",
      category: "WEB APPLICATIONS",
      technologies: ["React", "PostgreSQL", "Node.js", "Prisma", "TailwindCSS"],
      imageUrl: "/assets/projects/project_nipun_erp.png",
      githubUrl: "https://github.com/Chathuka-Pehesara",
      highlights: [
        "High-concurrency ACID inventory transactions across regional depots",
        "Automated consignment status workflows and verification checks",
        "Financial auditing ledger with instant purchase order reconciliation"
      ]
    }
  ] as Project[],
  creative: {
    title: "THE CROWN OF TWO KINGDOMS SERIES",
    channel: "EmberCrown Studios",
    channelUrl: "https://youtube.com/@EmberCrownStudios",
    playlistUrl: "https://www.youtube.com/embed/videoseries?list=PLiJztfQQ2mkiJ96Do3KvOe3naWljYgFjZ",
    widescreenAspect: "2.39:1",
    summary: "An original high-concept cinematic saga crafted with cutting-edge generative video pipelines, bespoke neural audio generation, and atmospheric VFX motion design.",
    bannerUrl: "/assets/embercrown_banner.png"
  },
  certificates: [
    {
      id: "cert-github-community",
      title: "GitHub Community Contribution",
      issuer: "Software Engineering Student Community of SLIIT",
      year: "2024",
      credentialUrl: "https://drive.google.com/file/d/1DPjodjUKW5P3qr22t6d9ofTISnpODLaz/view",
      skillsGained: ["Open Source Collaboration", "Git Workflows", "Community Leadership"],
      badgeColor: "cyan"
    },
    {
      id: "cert-azure-ai",
      title: "Azure AI Foundry Participation Certificate",
      issuer: "Microsoft Azure Community",
      year: "2025",
      credentialUrl: "https://drive.google.com/file/d/1zjQEz-DWt6Xdfx82oqINtfirwH78dpYl/view",
      skillsGained: ["Azure AI Studio", "Cloud ML Deployments", "Cognitive Services"],
      badgeColor: "cobalt"
    },
    {
      id: "cert-github-day",
      title: "GitHub Developer Day Participation",
      issuer: "GitHub",
      year: "2025",
      credentialUrl: "https://drive.google.com/file/d/15OEtAGkM6rEwVlG-dbECJ5vx-jgs9w0a/view",
      skillsGained: ["AI-Assisted Development", "CI/CD Actions", "Security scanning"],
      badgeColor: "violet"
    },
    {
      id: "cert-azure-chatbot",
      title: "Build Your Own AI Chatbot with Azure AI Foundry",
      issuer: "Microsoft Foundry",
      year: "2025",
      credentialUrl: "https://drive.google.com/file/d/1pjJIn4L3OjnLJMC198RjwFdvl1El1dtX/view",
      skillsGained: ["RAG Architecture", "Prompt Flow", "Vector Search"],
      badgeColor: "amber"
    }
  ] as Certificate[],
  journey: {
    education: [
      {
        period: "2024 — PRESENT",
        title: "BSc (Hons) in Artificial Intelligence Student",
        organization: "SLIIT",
        description: "Specializing in Cognitive Systems, Deep Learning, and Full-Stack Engineering. Researching adaptive interfaces and autonomous agent coordination.",
        tags: ["Cognitive Systems", "Deep Learning", "Full-Stack Engineering", "Adaptive Interfaces"],
        type: "education"
      }
    ] as TimelineEntry[],
    experience: [
      {
        period: "2024 — 2025",
        title: "Sales & Client Management Partner",
        organization: "Nipun Trade Center",
        description: "Handled product distribution, customer relations, and business transactions.",
        tags: ["Client Management", "Distribution Logistics", "Business Operations"],
        type: "experience"
      }
    ] as TimelineEntry[]
  },
  contact: {
    headline: "HAVE AN IDEA? LET'S BUILD SOMETHING EXTRAORDINARY.",
    subheadline: "Whether you have an ambitious AI project, a full-stack platform to engineer, or a cinematic visual concept to bring to life, my inbox is open.",
    email: "ChathukaPehesara02@gmail.com",
    github: "https://github.com/Chathuka-Pehesara",
    linkedin: "https://www.linkedin.com/in/chathuka-pehesara-5bb993398/",
    youtube: "https://youtube.com/@EmberCrownStudios",
    location: "Colombo, Sri Lanka",
    status: "Available for ambitious projects & collaborations"
  }
};

