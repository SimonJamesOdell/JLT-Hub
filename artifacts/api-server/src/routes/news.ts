import { Router, type IRouter } from "express";
import {
  ListNewsResponse,
  GetNewsArticleParams,
  GetNewsArticleResponse,
  ListLatestNewsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const mockNews = [
  {
    id: 1,
    title: "DMCC Records Highest Membership Growth in Q1 2026",
    summary: "Jumeirah Lake Towers' free zone authority DMCC welcomed over 1,200 new companies in the first quarter, marking a record high.",
    content: "The Dubai Multi Commodities Centre (DMCC) has reported record membership growth in Q1 2026, with over 1,200 new companies joining the free zone. This represents a 23% increase compared to the same period last year, reflecting JLT's continued appeal as a global business hub...",
    author: "JLT Community Editorial",
    category: "Business",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 3,
    tags: ["DMCC", "Business", "Economy"],
  },
  {
    id: 2,
    title: "New Metro Connector to Link JLT Clusters by 2027",
    summary: "RTA announces a new pedestrian and transit connector that will link all JLT clusters, reducing cross-cluster commute times significantly.",
    content: "The Roads and Transport Authority (RTA) has announced plans for an elevated pedestrian and light-transit connector that will link all 26 JLT clusters. The project, expected to be completed by Q3 2027, will significantly improve intra-cluster mobility...",
    author: "Transport Desk",
    category: "Transport",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 4,
    tags: ["Transport", "RTA", "Infrastructure"],
  },
  {
    id: 3,
    title: "JLT Lake Promenade Renovation to Begin Next Month",
    summary: "The iconic JLT lake promenade will undergo a major renovation including new seating, landscaping and F&B outlets.",
    content: "Dubai Municipality has confirmed that the JLT lake promenade renovation project will commence next month. The AED 45 million project will introduce new seating areas, enhanced landscaping, food and beverage kiosks, and improved lighting...",
    author: "Lifestyle Reporter",
    category: "Local",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 2,
    tags: ["Promenade", "Renovation", "Community"],
  },
  {
    id: 4,
    title: "JLT Residents Report Surge in Delivery Robots on Streets",
    summary: "Multiple autonomous delivery robots have been spotted across JLT clusters as part of a wider Dubai smart city pilot program.",
    content: "JLT residents have been spotting a new kind of neighbor this week — autonomous delivery robots navigating the cluster pathways. The robots are part of Dubai's Smart City pilot program and are being operated by three logistics companies...",
    author: "Tech Correspondent",
    category: "Lifestyle",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 3,
    tags: ["Tech", "Smart City", "Delivery"],
  },
  {
    id: 5,
    title: "JLT Food Festival Returns This October with 60+ Vendors",
    summary: "The annual JLT Food Festival is back with an expanded lineup of international cuisines, celebrity chefs and live entertainment.",
    content: "After a wildly successful edition last year, the JLT Food Festival is returning this October with over 60 vendors representing cuisines from 30 countries. This year's festival will span four weekends along the lake promenade...",
    author: "Events Desk",
    category: "Lifestyle",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 2,
    tags: ["Food", "Festival", "Events"],
  },
];

router.get("/news", async (req, res): Promise<void> => {
  const { category } = req.query;
  let articles = [...mockNews];
  if (category && typeof category === "string") {
    articles = articles.filter((a) => a.category.toLowerCase() === category.toLowerCase());
  }
  res.json(ListNewsResponse.parse(articles));
});

router.get("/news/latest", async (_req, res): Promise<void> => {
  const latest = mockNews.slice(0, 4);
  res.json(ListLatestNewsResponse.parse(latest));
});

router.get("/news/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetNewsArticleParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const article = mockNews.find((a) => a.id === params.data.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }
  res.json(GetNewsArticleResponse.parse(article));
});

export default router;
