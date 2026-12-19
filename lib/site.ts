export const SITE = {
  name: "RouteRift",
  fullName: "RouteRift Technologies",
  tagline: "Explore. Learn. Secure.",
  description:
    "Networking roadmap, MCQ practice and hands-on labs for beginners in networking and ethical hacking. By RouteRift Technologies.",
  instagramHandle: "routerift",
  instagramUrl: "https://www.instagram.com/routerift/",
};

// Top reels shown on the home page. Add or remove IDs here.
// ID is the part after /reel/ in the Instagram link.
export const REELS: string[] = [
  "Dg2AJ7vNVyv",
  "DhDCPB9tr3S",
  "Dg_ycaltu78",
  "Dg1f2mmNEdJ",
  "Dg4UrOINX7x",
  "DhHeV5nNp03",
];

export type Product = {
  id: "roadmap" | "mcq" | "labs" | "bundle";
  name: string;
  price: number; // in rupees
  tagline: string;
  features: string[];
  badge?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "roadmap",
    name: "Networking Roadmap",
    price: 49,
    tagline: "A clear path from zero to job-ready networking skills.",
    features: [
      "Step-by-step learning order",
      "OSI, TCP/IP, subnetting, routing, switching, security",
      "Free resources and tools for every stage",
      "Downloadable PDF",
    ],
  },
  {
    id: "mcq",
    name: "MCQ Pack",
    price: 29,
    tagline: "50 practice questions with answers and explanations.",
    features: [
      "50 topic-wise questions",
      "Instant score on the website",
      "Explanation for every answer",
      "Great for exams and interviews",
    ],
  },
  {
    id: "labs",
    name: "Networking Labs",
    price: 49,
    tagline: "Hands-on labs you can finish at home.",
    features: [
      "Step-by-step lab guides",
      "Packet Tracer, GNS3 and Wireshark exercises",
      "Real-world scenarios",
      "Downloadable PDF",
    ],
  },
  {
    id: "bundle",
    name: "Full Bundle",
    price: 99,
    tagline: "Everything in one pack. Save ₹28.",
    badge: "BEST VALUE",
    features: [
      "Networking Roadmap",
      "MCQ Pack (50 questions)",
      "Networking Labs",
      "Future updates included",
    ],
  },
];

export const FAQ = [
  {
    q: "How do I get access after paying?",
    a: "Log in with your email or Google, pay securely with Razorpay, and your purchase unlocks instantly in your account. You can download the PDFs and take the quiz any time.",
  },
  {
    q: "I am a complete beginner. Is this for me?",
    a: "Yes. The roadmap starts from zero and the labs are step by step, so you do not need any prior experience.",
  },
  {
    q: "Which payment methods work?",
    a: "UPI, cards, net banking and wallets, all handled securely by Razorpay. We never see your card or UPI details.",
  },
  {
    q: "What if I face a problem?",
    a: "Send us a DM on Instagram @routerift and we will help you out.",
  },
  {
    q: "Is this content for hacking real systems?",
    a: "No. Everything here is for learning and for practising on your own lab setups. Never test on networks you do not own or have permission to test.",
  },
];
