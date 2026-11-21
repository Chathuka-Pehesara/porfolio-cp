export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  shortDesc?: string;
  description: string;
  category: 'AI & MACHINE LEARNING' | 'WEB APPLICATIONS' | 'CREATIVE WORKS';
  technologies: string[];
  imageUrl: string;
  frontImageUrl?: string;
  detailImageUrl?: string;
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
  track?: string;
  issuerDomain?: 'sliit' | 'ibm' | 'google' | 'cisco' | 'microsoft' | 'github' | 'academic' | string;
  summary?: string;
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
      "AI DEVELOPER",
      "FULL-STACK DEVELOPER",
      "AI CINEMATIC VIDEO CREATOR"
    ],
    tagline: "I build intelligent systems and craft cinematic worlds with AI.",
    profileCutout: "/assets/profile_studio_portrait.png",
    profileStudio: "/assets/profile_studio_portrait.png",
    profileThumb: "/assets/profile_preview.jpg",
  },
  about: {
    headline: "BEYOND THE DIGITAL FRONTIER",
    summary: "I'm pursuing a BSc (Hons) in Artificial Intelligence at SLIIT, with a passion for building intelligent systems and meaningful digital experiences. I enjoy exploring machine learning, developing full-stack applications, and bringing creative ideas to life through technology.",
    pillars: [
      {
        title: "Web Development",
        role: "Full-Stack Architect",
        description: "Building scalable, responsive web applications using modern frontend and backend technologies, with a focus on usability, performance, and maintainability.",
        icon: "Globe",
        glow: "cyan",
        tags: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB"]
      },
      {
        title: "AI/ML Solutions",
        role: "Cognitive Engineer",
        description: "Developing intelligent solutions through machine learning, deep learning, LLM integrations, and retrieval-augmented generation.",
        icon: "Cpu",
        glow: "violet",
        tags: ["PyTorch", "TensorFlow", "LangChain", "Gemini AI", "RAG Pipelines"]
      },
      {
        title: "Cinematic AI Videos",
        role: "Visual Storyteller",
        description: "Creating cinematic visual experiences through generative AI, visual effects, motion graphics, and AI-powered video production.",
        icon: "Video",
        glow: "amber",
        tags: ["Google Flow", "Pippit AI", "Sora", "Capcut", "Canva"]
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
      description: "Building scalable applications with modern frontend, backend, and database technologies.",
      skills: [
        { name: "React", level: "Production", icon: "Code2", description: "Modern hooks, reusable components, and state management." },
        { name: "Next.js", level: "Production", icon: "Layers", description: "App Router, SSR, Server Actions, and optimization." },
        { name: "Node.js", level: "Backend", icon: "Server", description: "Event-driven runtime, scalable asynchronous engines" },
        { name: "Python", level: "Data / AI", icon: "Terminal", description: "Automation, data processing, and ML workflows." },
        { name: "PostgreSQL", level: "Relational DB", icon: "Database", description: "Relational schemas, transactions, and query optimization." },
        { name: "MongoDB", level: "Document DB", icon: "HardDrive", description: "Document databases, aggregation, and flexible schemas." },
        { name: "Docker", level: "DevOps", icon: "Box", description: "Containerization and deployment environments." },
        { name: "REST APIs", level: "Architecture", icon: "Network", description: "Stateless endpoints, authentication, and API documentation." },
      ]
    },
    {
      id: "ai-ml",
      name: "AI & MACHINE LEARNING",
      badge: "Neural Systems",
      description: "Building intelligent solutions with machine learning, deep learning, generative AI, and language models.",
      skills: [
        { name: "TensorFlow", level: "Deep Learning", icon: "Activity", description: "Neural network training, model optimization, and deployment" },
        { name: "PyTorch", level: "Neural Networks", icon: "Cpu", description: "Deep learning, computer vision, and model development" },
        { name: "LangChain", level: "Agent Orchestration", icon: "GitFork", description: "LLM workflows, tool calling, and AI agents" },
        { name: "OpenAI API", level: "LLM Integration", icon: "Sparkles", description: "Model integration, structured outputs, and embeddings" },
        { name: "Hugging Face", level: "Model Ecosystem", icon: "Share2", description: "Pretrained models, Transformers, and model inference" },
        { name: "ComfyUI", level: "Node Diffusion", icon: "Workflow", description: "Node-based image generation and diffusion workflows" },
        { name: "Stable Diffusion", level: "Image Synthesis", icon: "Eye", description: "AI image generation, prompt control, and image variation" },
      ]
    },
    {
      id: "creative",
      name: "CREATIVE TOOLS",
      badge: "Digital Cinema",
      description: "Creating engaging visual stories through AI-generated media, video editing, and motion graphics.",
      skills: [
        { name: "Google Veo", level: "AI Video Generation", icon: "Film", description: "Cinematic AI video generation" },
        { name: "Canva", level: "Visual Design", icon: "Video", description: "Visual design and creative content" },
        { name: "Sora", level: "Generative Cinema", icon: "Maximize2", description: "AI-generated videos and cinematic visual storytelling" },
        { name: "CapCut", level: "Video Editing", icon: "Sliders", description: "Video editing, effects, and captions" },
        { name: "Pippit AI", level: "AI Content Creation", icon: "Wand2", description: "Story generation and visual storytelling" },
        { name: "ElevenLabs", level: "Voice Generation", icon: "Volume2", description: "AI voice generation, realistic speech, and voice design" },
      ]
    }
  ],
  projects: [
    {
      id: "government-service-navigator",
      number: "01",
      title: "Government Service Navigator",
      subtitle: "GovTech Citizen AI Portal",
      shortDesc: "Automated public service discovery, eligibility assessment, and municipal document verification.",
      description: "A GovTech platform built to make government services easier for citizens to access and manage. It combines AI-assisted service discovery, eligibility assessment, document verification, and application processing with dedicated administrative dashboards, helping connect citizens and public officers through a more accessible and efficient digital experience.",
      category: "AI & MACHINE LEARNING",
      technologies: [
        "ASP.NET Core",
        "C#",
        "Flutter",
        "React",
        "TypeScript",
        "PostgreSQL",
        "pgvector",
        "Groq AI",
        "SignalR",
        "Electron"
      ],
      imageUrl: "/assets/projects/gsn.jpg",
      frontImageUrl: "/assets/projects/gsn.jpg",
      detailImageUrl: "/assets/projects/gsn.jpg",
      githubUrl: "https://github.com/Chathuka-Pehesara/Government_Service_Navigator_New",
      highlights: [
        "Built a four-agent AI workflow to support service discovery, eligibility assessment, document verification, and application preparation",
        "Connected citizen-facing mobile applications with administrative dashboards, allowing officers to review and manage applications",
        "Integrated real-time application tracking, digital payments, appointment scheduling, and automated notifications"
      ]
    },
    {
      id: "innovation-collaboration-hub",
      number: "02",
      title: "Innovation Collaboration Hub",
      subtitle: "Student Team Matchmaking Platform",
      shortDesc: "AI-assisted student team matching, idea evaluation, and personalized mentor guidance.",
      description: "A collaborative platform designed to help students turn their ideas into meaningful projects by connecting them with teammates who share complementary skills and interests. It brings together AI-assisted team matching, idea evaluation, and personalized mentorship to support collaboration and encourage student-led innovation.",
      category: "AI & MACHINE LEARNING",
      technologies: [
        "Next.js",
        "TypeScript",
        "React",
        "Python",
        "FastAPI",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Gemini AI",
        "Docker",
        "Redis",
        "Socket.io"
      ],
      imageUrl: "/assets/projects/collabaration_hub.jpg",
      frontImageUrl: "/assets/projects/collabaration_hub.jpg",
      detailImageUrl: "/assets/projects/collabaration_hub.jpg",
      githubUrl: "https://github.com/Chathuka-Pehesara/Innovation-Collaboration-Hub-",
      highlights: [
        "Developed AI-assisted team matching based on student skills, interests, and project requirements",
        "Integrated AI-powered idea evaluation, skill extraction, and conversational mentorship",
        "Organized the platform into dedicated frontend, backend, AI, and infrastructure services"
      ]
    },
    {
      id: "visionflow",
      number: "03",
      title: "VisionFlow Edge AI",
      subtitle: "Edge Video Analytics System",
      shortDesc: "High-throughput multi-stream camera tracking powered by YOLO and TensorRT hardware acceleration.",
      description: "An edge AI video analytics project designed to process multiple camera streams and track objects in real time. It combines YOLO-based object detection with TensorRT acceleration to explore efficient computer vision processing on embedded hardware.",
      category: "AI & MACHINE LEARNING",
      technologies: ["Python", "TensorRT", "CUDA", "YOLOv8", "OpenCV"],
      imageUrl: "/assets/projects/vision_classification.jpg",
      frontImageUrl: "/assets/projects/vision_classification.jpg",
      detailImageUrl: "/assets/projects/vision_classification.jpg",
      githubUrl: "https://github.com/Chathuka-Pehesara",
      highlights: [
        "Implemented hardware-accelerated object detection using YOLO and TensorRT",
        "Explored multi-camera video processing and real-time object tracking",
        "Developed video analytics for object distribution and automated perimeter monitoring"
      ]
    },
    {
      id: "decision-simulator",
      number: "04",
      title: "Decision-Simulator-AI",
      subtitle: "Cognitive Multi-Agent Simulator",
      shortDesc: "Simulates decision scenarios across diverse perspectives to analyze cognitive bias patterns.",
      description: "An AI-powered simulation platform that explores how different perspectives, cognitive biases, and reasoning patterns influence decision-making. It uses Gemini AI agents to analyze decision scenarios and presents their reasoning through an interactive interface, offering a practical way to explore human-like decision processes.",
      category: "AI & MACHINE LEARNING",
      technologies: ["React Native", "Expo", "Gemini AI", "Express", "Node.js"],
      imageUrl: "/assets/projects/decision_simulator.jpg",
      frontImageUrl: "/assets/projects/decision_simulator.jpg",
      detailImageUrl: "/assets/projects/decision_simulator.jpg",
      githubUrl: "https://github.com/Chathuka-Pehesara/Decision-Simulator-AI",
      highlights: [
        "Simulates decision-making scenarios through multiple AI-driven perspectives",
        "Explores cognitive biases and reasoning patterns using Gemini AI agents",
        "Presents simulation results through interactive visualizations and telemetry views"
      ]
    },
    {
      id: "snake-venom",
      number: "05",
      title: "Snake Venom Classifier",
      subtitle: "Medical Deep Learning Vision",
      shortDesc: "Computer vision classifier identifying venomous snake species from photos with confidence scores.",
      description: "A computer vision project that uses deep learning to identify snake species from images. Built with PyTorch and image-processing tools, the application analyzes uploaded images and presents classification results with confidence scores through an accessible web interface.",
      category: "AI & MACHINE LEARNING",
      technologies: ["Python", "PyTorch", "ResNet-50", "OpenCV", "Flask"],
      imageUrl: "/assets/projects/snake_classifier.jpg",
      frontImageUrl: "/assets/projects/snake_classifier.jpg",
      detailImageUrl: "/assets/projects/snake_classifier.jpg",
      githubUrl: "https://github.com/Chathuka-Pehesara/snake-venom-classifier",
      highlights: [
        "Trained a ResNet-50-based image classification model using snake image datasets",
        "Developed an image analysis workflow that presents predicted classes and confidence scores",
        "Created a web interface that allows users to submit images and view classification results"
      ]
    },
    {
      id: "booklink",
      number: "06",
      title: "BooKlink Book Club",
      subtitle: "Social Reading & Community Platform",
      shortDesc: "Interactive digital bookshelves, reading progress tracking, and community discussion spaces.",
      description: "A web and mobile platform that brings book lovers together to discover books, organize their reading lists, and share their experiences. It combines personal book collections with social features, creating a connected space where readers can explore new titles and engage with a reading community.",
      category: "WEB APPLICATIONS",
      technologies: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
      imageUrl: "/assets/projects/booklink.jpg",
      frontImageUrl: "/assets/projects/booklink.jpg",
      detailImageUrl: "/assets/projects/booklink.jpg",
      githubUrl: "https://github.com/Chathuka-Pehesara/BooKlink-web_mobile",
      highlights: [
        "Implemented user authentication, personal bookshelves, and book review features",
        "Developed reading progress and discussion features to encourage community interaction",
        "Created a responsive experience for accessing the platform across mobile and desktop devices"
      ]
    },
    {
      id: "embercrown-reel",
      number: "07",
      title: "EmberCrown Cinematic Reel",
      subtitle: "AI Visual Cinema & VFX Production",
      shortDesc: "Generative cinema production combining AI video workflows, custom motion VFX, and audio design.",
      description: "A cinematic creative project combining AI-generated visuals, motion graphics, visual effects, and sound design to bring a distinctive creative concept to life. It explores how emerging AI tools can support visual storytelling and add new possibilities to cinematic production.",
      category: "CREATIVE WORKS",
      technologies: ["Runway Gen-3", "Kling AI", "After Effects", "ElevenLabs"],
      imageUrl: "/assets/projects/ember_crown.jpg",
      frontImageUrl: "/assets/projects/ember_crown.jpg",
      detailImageUrl: "/assets/projects/ember_crown.jpg",
      youtubeUrl: "https://youtube.com/@EmberCrownStudios",
      highlights: [
        "Combined AI-generated video sequences with custom motion graphics",
        "Created cinematic visual effects, transitions, and sound design elements",
        "Developed a signature visual showcase for the EmberCrown Studios identity"
      ]
    }
  ] as Project[],
  certificates: [
    {
      id: "cert-codejam-2026",
      title: "CodeJam 2026 Finalist",
      issuer: "SLIIT",
      year: "2026",
      credentialUrl: "",
      skillsGained: ["JavaScript", "Teamwork", "Problem Solving", "Rapid Prototyping"],
      badgeColor: "amber",
      track: "Competitive Software Engineering",
      issuerDomain: "sliit",
      summary: "Reached the finals of CodeJam 2026, building working software under tight deadlines while collaborating closely with a team."
    },
    {
      id: "cert-ibm-intro-se",
      title: "Introduction to Software Engineering",
      issuer: "IBM",
      year: "2026",
      credentialUrl: "",
      skillsGained: ["Software Development Lifecycle", "Agile Practices", "System Architecture", "Version Control"],
      badgeColor: "cobalt",
      track: "Software Engineering",
      issuerDomain: "ibm",
      summary: "Built a solid foundation in how real-world software projects are planned, structured, tested, and shipped across modern engineering teams."
    },
    {
      id: "cert-google-ai",
      title: "Google AI Essentials",
      issuer: "Google",
      year: "2026",
      credentialUrl: "",
      skillsGained: ["Prompt Engineering", "AI Workflows", "Responsible AI", "Productivity Automation"],
      badgeColor: "emerald",
      track: "Applied Artificial Intelligence",
      issuerDomain: "google",
      summary: "Learned practical ways to apply generative AI tools to everyday tasks and workflows while keeping accuracy, limits, and responsible use in mind."
    },
    {
      id: "cert-cisco-modern-ai",
      title: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      year: "2026",
      credentialUrl: "",
      skillsGained: ["Computer Vision", "Speech Recognition", "Machine Learning Concepts", "Data Fundamentals"],
      badgeColor: "cyan",
      track: "Artificial Intelligence",
      issuerDomain: "cisco",
      summary: "Explored core modern AI capabilities—including computer vision and speech recognition—and how data powers intelligent applications."
    },
    {
      id: "cert-sliit-git-github-101",
      title: "Git and GitHub 101",
      issuer: "Software Engineering Student Community - SLIIT",
      year: "2026",
      credentialUrl: "",
      skillsGained: ["Git", "GitHub", "Branching & Merging", "Collaborative Workflows"],
      badgeColor: "violet",
      track: "Developer Tooling & Workflows",
      issuerDomain: "sliit",
      summary: "Picked up hands-on Git and GitHub workflows for tracking code changes, managing branches, and collaborating smoothly on shared repositories."
    },
    {
      id: "cert-github-community",
      title: "GitHub Community Contribution",
      issuer: "SLIIT Software Engineering Student Community",
      year: "2024",
      credentialUrl: "https://drive.google.com/file/d/1DPjodjUKW5P3qr22t6d9ofTISnpODLaz/view",
      skillsGained: ["Open Source", "Git & GitHub", "Peer Mentorship"],
      badgeColor: "teal",
      track: "Community & Open Source",
      issuerDomain: "github",
      summary: "Awarded for contributing to student open-source repositories and helping peers get started with version control and collaborative development."
    },
    {
      id: "cert-azure-ai",
      title: "Azure AI Foundry Technical Program",
      issuer: "Microsoft Azure Community",
      year: "2025",
      credentialUrl: "https://drive.google.com/file/d/1zjQEz-DWt6Xdfx82oqINtfirwH78dpYl/view",
      skillsGained: ["Azure AI Studio", "Cloud ML Deployments", "Cognitive APIs"],
      badgeColor: "cobalt",
      track: "Cloud AI Architecture",
      issuerDomain: "microsoft",
      summary: "Completed practical training in Azure AI Foundry, exploring model deployment, prompt evaluation, and cloud AI integration."
    },
    {
      id: "cert-github-day",
      title: "GitHub Developer Day 2025",
      issuer: "GitHub",
      year: "2025",
      credentialUrl: "https://drive.google.com/file/d/15OEtAGkM6rEwVlG-dbECJ5vx-jgs9w0a/view",
      skillsGained: ["AI-Assisted Workflows", "GitHub Actions", "Code Security"],
      badgeColor: "violet",
      track: "Developer Productivity",
      issuerDomain: "github",
      summary: "Attended hands-on technical sessions on modern developer workflows, automated CI/CD pipelines with GitHub Actions, and code security best practices."
    },
    {
      id: "cert-azure-chatbot",
      title: "AI Chatbot with Azure AI Foundry",
      issuer: "Microsoft Foundry",
      year: "2025",
      credentialUrl: "https://drive.google.com/file/d/1pjJIn4L3OjnLJMC198RjwFdvl1El1dtX/view",
      skillsGained: ["RAG Architecture", "Prompt Flow", "Vector Search"],
      badgeColor: "amber",
      track: "Conversational Systems",
      issuerDomain: "microsoft",
      summary: "Hands-on project building an intelligent conversational bot using Azure AI Foundry, vector embeddings, and retrieval-augmented generation."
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

