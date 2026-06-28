import { Router, type IRouter } from "express";
import {
  ListMagazineArticlesResponse,
  GetMagazineArticleParams,
  GetMagazineArticleResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const mockMagazine = [
  {
    id: 1,
    title: "Living the JLT Life: A Guide to Making the Most of Your Community",
    subtitle: "From sunrise jogs around the lake to rooftop sundowners — the ultimate insider's guide",
    content: "Jumeirah Lake Towers is more than an address — it's a lifestyle. With its three interconnected artificial lakes, 80+ towers, and a community of over 150,000 residents representing 80 nationalities, JLT has quietly become one of Dubai's most vibrant urban villages...",
    author: "Maya Nasser",
    coverImageUrl: null,
    issue: "June 2026",
    category: "Lifestyle",
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    featured: true,
  },
  {
    id: 2,
    title: "The New Wave of JLT Entrepreneurs",
    subtitle: "Meet the founders building the next generation of startups from their lake-view offices",
    content: "Walk into any café in JLT on a Tuesday morning and you'll find a dozen laptop warriors. But look closer — many are not employees. They're founders, freelancers, and force-of-nature entrepreneurs who chose JLT as their base...",
    author: "Tariq Al Midfa",
    coverImageUrl: null,
    issue: "June 2026",
    category: "Business",
    publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
  },
  {
    id: 3,
    title: "JLT's Best Hidden Restaurants You Probably Don't Know About",
    subtitle: "Our food editors spent three months eating their way through every cluster",
    content: "Everyone knows the big names on the JLT promenade. But tucked behind lobby doors and up service elevators are some of Dubai's most underrated dining gems. We found them...",
    author: "Sofia Reyes",
    coverImageUrl: null,
    issue: "May 2026",
    category: "Food",
    publishedAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
  },
  {
    id: 4,
    title: "Wellness in JLT: A Neighbourhood That Takes Health Seriously",
    subtitle: "From CrossFit boxes to silent meditation pods — the complete wellness map",
    content: "There's a reason JLT residents look energised. The community has quietly cultivated one of the most comprehensive wellness ecosystems in Dubai, from boutique fitness studios to dedicated running tracks and recovery centres...",
    author: "Dr. Aisha Bhatt",
    coverImageUrl: null,
    issue: "May 2026",
    category: "Wellness",
    publishedAt: new Date(Date.now() - 36 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
  },
];

router.get("/magazine", async (_req, res): Promise<void> => {
  res.json(ListMagazineArticlesResponse.parse(mockMagazine));
});

router.get("/magazine/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetMagazineArticleParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const article = mockMagazine.find((a) => a.id === params.data.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }
  res.json(GetMagazineArticleResponse.parse(article));
});

export default router;
