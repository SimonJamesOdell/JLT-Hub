import { Router, type IRouter } from "express";
import {
  ListAdsResponse,
  CreateAdBody,
  CreateAdResponse,
  GetAdParams,
  GetAdResponse,
  ListFeaturedAdsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const mockAds = [
  {
    id: 1,
    title: "Spacious 2BR Apartment in JLT Cluster N",
    description: "Fully furnished 2-bedroom apartment with stunning lake view. Brand new appliances, gym and pool access included.",
    price: 95000,
    currency: "AED",
    category: "Apartments",
    imageUrl: null,
    location: "JLT Cluster N, Dubai",
    contactName: "Ahmed Al Farsi",
    contactEmail: "ahmed@example.com",
    isFeatured: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    title: "Toyota Camry 2022 - Excellent Condition",
    description: "Well-maintained Toyota Camry with full service history. Single owner, accident-free. Comes with 1-year warranty.",
    price: 85000,
    currency: "AED",
    category: "Cars",
    imageUrl: null,
    location: "JLT, Dubai",
    contactName: "Sara Malik",
    contactEmail: "sara@example.com",
    isFeatured: true,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    title: "Marketing Manager Position - Digital Agency",
    description: "We are hiring a Marketing Manager with 5+ years experience in digital marketing. JLT-based office, hybrid work model.",
    price: null,
    currency: "AED",
    category: "Jobs",
    imageUrl: null,
    location: "JLT Cluster A, Dubai",
    contactName: "HR Department",
    contactEmail: "hr@digitalagency.ae",
    isFeatured: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 4,
    title: "Home Cleaning Services - Weekly/Monthly",
    description: "Professional home cleaning services available for JLT residents. Experienced team, eco-friendly products.",
    price: 250,
    currency: "AED",
    category: "Services",
    imageUrl: null,
    location: "JLT, Dubai",
    contactName: "Clean Pro Dubai",
    contactEmail: "contact@cleanpro.ae",
    isFeatured: false,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 5,
    title: "Lost: Orange Tabby Cat near Cluster Q",
    description: "Lost our beloved orange tabby cat near Cluster Q park area on Thursday evening. He is microchipped. Please contact if found.",
    price: null,
    currency: "AED",
    category: "Lost & Found",
    imageUrl: null,
    location: "JLT Cluster Q, Dubai",
    contactName: "Priya Sharma",
    contactEmail: "priya@example.com",
    isFeatured: false,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 6,
    title: "Studio Apartment for Rent - Cluster M",
    description: "Cozy studio apartment for rent in JLT Cluster M. Fully furnished, close to DMCC Metro Station.",
    price: 52000,
    currency: "AED",
    category: "Apartments",
    imageUrl: null,
    location: "JLT Cluster M, Dubai",
    contactName: "Khalid Hassan",
    contactEmail: "khalid@example.com",
    isFeatured: false,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

let nextAdId = mockAds.length + 1;

router.get("/ads", async (req, res): Promise<void> => {
  const { category } = req.query;
  let ads = [...mockAds];
  if (category && typeof category === "string") {
    ads = ads.filter((a) => a.category.toLowerCase() === category.toLowerCase());
  }
  res.json(ListAdsResponse.parse(ads));
});

router.get("/ads/featured", async (_req, res): Promise<void> => {
  const featured = mockAds.filter((a) => a.isFeatured);
  res.json(ListFeaturedAdsResponse.parse(featured));
});

router.get("/ads/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetAdParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const ad = mockAds.find((a) => a.id === params.data.id);
  if (!ad) {
    res.status(404).json({ error: "Ad not found" });
    return;
  }
  res.json(GetAdResponse.parse(ad));
});

router.post("/ads", async (req, res): Promise<void> => {
  const parsed = CreateAdBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const newAd = {
    id: nextAdId++,
    ...parsed.data,
    isFeatured: false,
    createdAt: new Date().toISOString(),
  };
  mockAds.push(newAd);
  res.status(201).json(CreateAdResponse.parse(newAd));
});

export default router;
