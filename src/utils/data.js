// Central place for static demo data used across multiple pages.

export const productData = [
  {
    id: "p1",
    name: "Campus Hoodie",
    price: 39.99,
    imageUrl: "https://picsum.photos/seed/hoodie/600/400"
  },
  {
    id: "p2",
    name: "Notebook Set",
    price: 12.5,
    imageUrl: "https://picsum.photos/seed/notebooks/600/400"
  },
  {
    id: "p3",
    name: "Backpack",
    price: 49.0,
    imageUrl: "https://picsum.photos/seed/backpack/600/400"
  },
  {
    id: "p4",
    name: "Water Bottle",
    price: 9.99,
    imageUrl: "https://picsum.photos/seed/bottle/600/400"
  },
  {
    id: "p5",
    name: "Wireless Mouse",
    price: 24.75,
    imageUrl: "https://picsum.photos/seed/mouse/600/400"
  },
  {
    id: "p6",
    name: "Desk Lamp",
    price: 18.99,
    imageUrl: "https://picsum.photos/seed/lamp/600/400"
  }
];

export const marksStudentsSeed = [
  { roll: "101", name: "Aisha Khan", math: 86, science: 91 },
  { roll: "102", name: "Rahul Verma", math: 72, science: 68 },
  { roll: "103", name: "Meera Iyer", math: 95, science: 89 },
  { roll: "104", name: "Arjun Patel", math: 64, science: 70 },
  { roll: "105", name: "Sara Ahmed", math: 88, science: 83 },
  { roll: "106", name: "Daniel Kim", math: 78, science: 92 }
].map((s) => ({ ...s, total: s.math + s.science }));

export const quizQuestions = [
  {
    question: "Which hook is used for component state in React?",
    options: ["useFetch", "useState", "useRoute", "useMemo"],
    correctIndex: 1
  },
  {
    question: "React Router uses which component to define routes?",
    options: ["<Switch>", "<Routes>", "<RouterLink>", "<Path>"],
    correctIndex: 1
  },
  {
    question: "Tailwind CSS is primarily a…",
    options: ["Component library", "Utility-first CSS framework", "JS bundler", "Database"],
    correctIndex: 1
  },
  {
    question: "Keys in lists help React to…",
    options: ["Encrypt data", "Identify items efficiently", "Fetch API data", "Style components"],
    correctIndex: 1
  },
  {
    question: "Which command builds a Vite app for production?",
    options: ["npm run start", "npm run build", "vite dev", "npm run ship"],
    correctIndex: 1
  }
];

export const blogPosts = [
  {
    id: "welcome",
    title: "Welcome to the Mini Blog",
    excerpt: "A tiny blog to demonstrate nested routes with React Router.",
    content:
      "This post demonstrates routing to a detail view using useParams. In a real app you might fetch this content from an API, but static data is perfect for learning."
  },
  {
    id: "react-state",
    title: "React State: A Friendly Reminder",
    excerpt: "State updates are asynchronous and should be immutable.",
    content:
      "Treat state as immutable: create new arrays/objects rather than mutating existing ones. This keeps React updates predictable and helps avoid subtle bugs."
  },
  {
    id: "tailwind",
    title: "Tailwind Tips",
    excerpt: "A few practical Tailwind patterns for clean UIs.",
    content:
      "Build UI from small composable pieces. Use consistent spacing, readable typography, and a restrained color palette. Tailwind makes this fast—just don’t go wild with 47 classes on one div (unless you enjoy that sort of thing)."
  }
];

export function avatarUrl(seed) {
  // Deterministic placeholder avatar per seed
  return `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(seed)}`;
}