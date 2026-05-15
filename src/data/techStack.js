import {
  Layers,
  Smartphone,
  Server,
  Zap,
  Cloud,
} from "lucide-react";

export const TECH_STACK = [
  {
    cat: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
    icon: Layers,
    c: "from-indigo-500 to-blue-500",
  },
  {
    cat: "Mobile",
    items: ["React Native", "Expo", "Android", "iOS"],
    icon: Smartphone,
    c: "from-violet-500 to-fuchsia-500",
  },
  {
    cat: "Backend",
    items: ["Node.js", "Express.js", "MongoDB", "Redis"],
    icon: Server,
    c: "from-emerald-500 to-teal-500",
  },
  {
    cat: "Integrations",
    items: [
      "Payment Gateway",
      "WebSocket",
      "TradingView",
      "REST APIs",
      "Email",
      "SMS",
    ],
    icon: Zap,
    c: "from-amber-500 to-orange-500",
  },
  {
    cat: "Deployment",
    items: ["AWS", "Nginx", "SSL", "Docker", "MongoDB Atlas"],
    icon: Cloud,
    c: "from-blue-500 to-cyan-500",
  },
];
