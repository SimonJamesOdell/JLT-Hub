import { Router, type IRouter } from "express";
import {
  ListForumCategoriesResponse,
  ListForumThreadsResponse,
  CreateForumThreadBody,
  CreateForumThreadResponse,
  GetForumThreadParams,
  GetForumThreadResponse,
  ListHotThreadsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const mockCategories = [
  { id: 1, name: "General Discussion", description: "Chat about anything and everything JLT", slug: "general", threadCount: 234, icon: "MessageSquare" },
  { id: 2, name: "Housing & Apartments", description: "Tips, reviews and questions about JLT buildings", slug: "housing", threadCount: 187, icon: "Home" },
  { id: 3, name: "Recommendations", description: "Share your best local finds — restaurants, services, shops", slug: "recommendations", threadCount: 312, icon: "Star" },
  { id: 4, name: "Expat Life", description: "Visas, culture, settling in — for the global JLT family", slug: "expat-life", threadCount: 156, icon: "Globe" },
  { id: 5, name: "Buy & Sell", description: "Items for sale within the community", slug: "buy-sell", threadCount: 98, icon: "ShoppingBag" },
  { id: 6, name: "Pets & Animals", description: "Pet-friendly spots, lost pets, vet recommendations", slug: "pets", threadCount: 67, icon: "Heart" },
  { id: 7, name: "Safety & Security", description: "Community alerts, safety tips and incident reports", slug: "safety", threadCount: 44, icon: "Shield" },
];

const mockThreads = [
  {
    id: 1,
    title: "Best supermarket delivery in JLT? Noon vs Carrefour vs Instashop",
    content: "I've been going back and forth between the three main delivery apps and each one seems to have pros and cons. What's everyone's preference for weekly grocery shopping?",
    authorName: "Ravi Krishnamurti",
    category: "Recommendations",
    tags: ["grocery", "delivery", "food"],
    replyCount: 47,
    viewCount: 823,
    isHot: true,
    isPinned: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    title: "Water pressure issues in Cluster J — is anyone else experiencing this?",
    content: "Since Monday the water pressure in our building has been inconsistent. Some floors have full pressure, others barely a trickle. Anyone else in Cluster J having this problem?",
    authorName: "Elena Vasquez",
    category: "Housing & Apartments",
    tags: ["water", "maintenance", "cluster-j"],
    replyCount: 28,
    viewCount: 456,
    isHot: true,
    isPinned: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    title: "📋 Community Rules & Posting Guidelines",
    content: "Welcome to the JLT Community Forums. Please read these guidelines before posting to ensure a respectful and helpful community for all residents...",
    authorName: "JLT Community Moderator",
    category: "General Discussion",
    tags: ["rules", "guidelines", "welcome"],
    replyCount: 5,
    viewCount: 2341,
    isHot: false,
    isPinned: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 4,
    title: "Golden Visa application — anyone done it recently via DMCC?",
    content: "Planning to apply for the 10-year Golden Visa through my DMCC company. Has anyone done this recently? What were the processing times and what documents did you need?",
    authorName: "James Thornton",
    category: "Expat Life",
    tags: ["visa", "golden-visa", "dmcc"],
    replyCount: 34,
    viewCount: 1203,
    isHot: true,
    isPinned: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 5,
    title: "Suspect car break-in near Cluster P parking — please be careful",
    content: "Noticed my car window was smashed last night in the Cluster P underground car park. Security camera footage was checked but unclear. Please be careful and report anything suspicious.",
    authorName: "Anonymous JLT Resident",
    category: "Safety & Security",
    tags: ["security", "car", "parking", "alert"],
    replyCount: 19,
    viewCount: 678,
    isHot: false,
    isPinned: false,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    lastActivityAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 6,
    title: "Looking for a good vet near JLT — especially for cats",
    content: "Just moved to JLT with my two cats and need to register with a local vet. Any recommendations for cat-experienced vets in or near JLT?",
    authorName: "Fatima Al Qassim",
    category: "Pets & Animals",
    tags: ["vet", "cats", "pets"],
    replyCount: 22,
    viewCount: 341,
    isHot: false,
    isPinned: false,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
];

let nextThreadId = mockThreads.length + 1;

router.get("/forums", async (_req, res): Promise<void> => {
  res.json(ListForumCategoriesResponse.parse(mockCategories));
});

router.get("/forums/threads/hot", async (_req, res): Promise<void> => {
  const hot = mockThreads.filter((t) => t.isHot).slice(0, 5);
  res.json(ListHotThreadsResponse.parse(hot));
});

router.get("/forums/threads", async (req, res): Promise<void> => {
  const { category } = req.query;
  let threads = [...mockThreads];
  if (category && typeof category === "string") {
    threads = threads.filter((t) => t.category.toLowerCase() === category.toLowerCase());
  }
  threads.sort((a, b) => new Date(b.lastActivityAt).getTime() - new Date(a.lastActivityAt).getTime());
  res.json(ListForumThreadsResponse.parse(threads));
});

router.get("/forums/threads/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetForumThreadParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const thread = mockThreads.find((t) => t.id === params.data.id);
  if (!thread) {
    res.status(404).json({ error: "Thread not found" });
    return;
  }
  res.json(GetForumThreadResponse.parse(thread));
});

router.post("/forums/threads", async (req, res): Promise<void> => {
  const parsed = CreateForumThreadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const now = new Date().toISOString();
  const newThread = {
    id: nextThreadId++,
    ...parsed.data,
    replyCount: 0,
    viewCount: 0,
    isHot: false,
    isPinned: false,
    createdAt: now,
    lastActivityAt: now,
  };
  mockThreads.push(newThread);
  res.status(201).json(CreateForumThreadResponse.parse(newThread));
});

export default router;
