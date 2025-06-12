// Base interface for common properties
export interface BaseCard {
  type: "promo" | "info" | "feature";
  id: string; // Added id field
  title: string;
  imageUrl?: string;
  timestamp: string;
  squads?: string; // Added squads as optional
  isReport?: boolean; // Added isReport as optional
  username?: string;
  fullName?: string;
  detailType: "self" | "share" | "video";
}

// Interface for Promotional Card
export interface PromoCard extends BaseCard {
  type: "promo";
  discount: string;
  promoCode: string;
  ctaText: string;
  isPromoted: boolean;
  isViewed: boolean;
}

// Interface for Informational Card
export interface InfoCard extends BaseCard {
  type: "info";
  description: string;
  tags: string[];
  readTime: string;
  avatar: string;
  techIcon: string;
  interactions: number;
}

// Interface for Feature Card
export interface FeatureCard extends BaseCard {
  type: "feature";
  description: string;
  techIcon: string;
  tags: string[];
  readTime: string;
  isViewed: boolean;
}

// Union type for all card types
export type CardData = PromoCard | InfoCard | FeatureCard;

// Array type
export type CardDataList = CardData[];

export const cardDataList: CardDataList = [
  {
    id: "promo-001",
    type: "promo" as const,
    title:
      "Build Your Own Tech Course & Start Earning: 30% off with code '10XR'",

    imageUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80",
    discount: "30% OFF",
    promoCode: "10XR",
    ctaText: "Learn More",
    isPromoted: true,
    isViewed: false, // Added required isViewed field
    timestamp: "Jun 06, 2025",
    fullName: "Ismael garcia",
    detailType: "self",
  },
  {
    id: "info-001",
    type: "info" as const,
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    title: "IW Profiler: Your Digital Detective Platform ",
    description: "Uncover Hidden Profiles with Just One Click.",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80",
    tags: ["#security", "#cyber", "#osint"],
    timestamp: "May 28, 2025",
    readTime: "7m read time",
    avatar:
      "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    fullName: "Ismael garcia",
    detailType: "share",
    interactions: 7,
  },
  {
    id: "info-001",
    type: "info" as const,
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    title: "IW Profiler: Your Digital Detective Platform ",
    description:
      "I applied internally to grow as a developer—motivated and ready to learn. Instead, I walked into an environment where I was seen as a threat for asking questions and offering help. I was seen as a threat for asking questions and offering help. I was seen as a threat for asking questions and offering help.",
    squads: "Nodejs",
    username: "user1",
    // imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80",
    tags: ["#security", "#cyber", "#osint"],
    timestamp: "May 28, 2025",
    readTime: "7m read time",
    avatar:
      "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    fullName: "Ismael garcia",
    detailType: "share",
    interactions: 7,
  },
  // Feature Card (Visual Studio Code)
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    readTime: "3m read",
    isViewed: true, // Added required isViewed field
    fullName: "Ismael garcia",
    detailType: "video",
    isReport: true,
  },
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    fullName: "Ismael garcia",
    detailType: "share",
    readTime: "3m read",
    isViewed: true, // Added required isViewed field
  },
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    fullName: "Ismael garcia",
    readTime: "3m read",
    detailType: "self",
    isViewed: true, // Added required isViewed field
  },
  {
    id: "promo-001",
    type: "promo" as const,
    title:
      "Build Your Own Tech Course & Start Earning: 30% off with code '10XR",
    imageUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
    discount: "30% OFF",
    promoCode: "10XR",
    ctaText: "Learn More",
    fullName: "Ismael garcia",
    isPromoted: true,
    detailType: "self",
    isViewed: false,
    timestamp: "Jun 06, 2025",
  },
];

export const tags = [
  "AI",
  "Audit",
  "Augmented",
  "Automation",
  "Autonomous",
  "Big data",
  "Blockchain",
  "Chatbots",
  "Cloud",
  "Compliance",
  "Cybersecurity",
  "Data analytics",
  "Deep learning",
  "Digital",
  "Edge",
  "Ethical",
  "Explainable AI",
  "Fintech",
  "Fraud detection",
  "Governance",
  "IoT",
  "Machine learning",
  "Natural language processing",
  "Neural networks",
  "Predictive analytics",
  "Quantum",
  "Regulatory",
  "Risk",
  "Robotic process automation",
  "Smart contracts",
  "Supervised learning",
  "Unsupervised learning",
  "Advanced analytics",
  "Algorithmic trading",
  "Artificial general intelligence",
  "Augmented intelligence",
  "Automated decision making",
  "Biometric authentication",
  "Business intelligence",
  "Computer vision systems",
  "Conversational AI platforms",
  "Cryptographic protocols",
  "Data privacy frameworks",
  "Decentralized technologies",
  "Digital transformation",
  "Distributed ledger tech",
  "Edge computing networks",
  "Emotional intelligence AI",
  "Enterprise AI solutions",
  "Federated learning models",
  "Generative adversarial nets",
  "Hybrid cloud architectures",
  "Intelligent automation",
  "Knowledge graph systems",
  "Large language models",
  "Multi-modal AI systems",
  "Natural language generation",
  "Neuromorphic computing",
  "Predictive maintenance",
  "Quantum machine learning",
  "Real-time data processing",
  "Reinforcement learning",
  "Robotic intelligence",
  "Self-organizing networks",
  "Sentiment analysis tools",
  "Software defined networks",
  "Swarm intelligence",
  "Synthetic data generation",
  "Threat intelligence",
  "Trusted AI frameworks",
  "Unified data platforms",
  "Virtual assistant tech",
  "Web3 infrastructure",

  // Additional tags
  "Advanced persistent threats",
  "Ambient intelligence systems",
  "Autonomous drone networks",
  "Behavioral prediction models",
  "Bioengineered computing",
  "Cognitive architecture",
  "Computational neuroscience",
  "Contextual intelligence",
  "Continuous learning systems",
  "Conversational intelligence",
  "Cross-domain AI integration",
  "Cryptographic machine learning",
  "Cybernetic intelligence",
  "Data sovereignty frameworks",
  "Decentralized identity systems",
  "Deep reinforcement learning",
  "Differential privacy techniques",
  "Digital twin technologies",
  "Distributed artificial intelligence",
  "Dynamic risk assessment",
  "Emergent system behaviors",
  "Evolutionary computation",
  "Explainable decision systems",
  "Federated privacy networks",
  "Generative design algorithms",
  "Holistic AI governance",
  "Human-AI collaboration",
  "Hyperdimensional computing",
  "Intelligent ecosystem management",
  "Interpretable machine learning",
  "Memetic algorithms",
  "Meta-learning frameworks",
  "Microgrid intelligence",
  "Multimodal interaction design",
  "Neuroplastic computing",
  "Next-generation cryptography",
  "Probabilistic programming",
  "Quantum cryptographic protocols",
  "Recursive neural architectures",
  "Resilient computing systems",
  "Self-healing networks",
  "Semantic intelligence",
  "Swarm robotics",
  "Synthetic biology computing",
  "Temporal knowledge graphs",
  "Trustless computation models",
  "Universal reasoning engines",
  "Verifiable AI systems",
  "Zero-knowledge machine learning",
];

