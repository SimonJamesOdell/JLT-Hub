import { Router, type IRouter } from "express";
import {
  ListEventsResponse,
  CreateEventBody,
  CreateEventResponse,
  GetEventParams,
  GetEventResponse,
  ListUpcomingEventsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const now = new Date();

const mockEvents = [
  {
    id: 1,
    title: "JLT Morning Yoga & Meditation by the Lake",
    description: "Start your week right with a community yoga session along the JLT promenade. Suitable for all levels. Bring your own mat.",
    venue: "JLT Lake Promenade, Cluster A",
    address: "JLT Cluster A Lakefront, Dubai",
    category: "Sports",
    imageUrl: null,
    startDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: null,
    price: null,
    isFree: true,
    organizerName: "JLT Wellness Collective",
    maxAttendees: 50,
    currentAttendees: 23,
  },
  {
    id: 2,
    title: "JLT Business Networking Evening",
    description: "Connect with fellow JLT entrepreneurs and business owners at our monthly networking evening. Refreshments provided.",
    venue: "The Club, JLT Cluster C",
    address: "Club Vista Mare, JLT Cluster C, Dubai",
    category: "Business",
    imageUrl: null,
    startDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: null,
    price: 50,
    isFree: false,
    organizerName: "DMCC Business Network",
    maxAttendees: 120,
    currentAttendees: 67,
  },
  {
    id: 3,
    title: "Kids Science Workshop — Build Your Own Robot",
    description: "A hands-on STEM workshop for children aged 8-14. Kids will build and programme a simple robot using provided kits.",
    venue: "JLT Community Centre",
    address: "JLT Community Centre, Cluster T, Dubai",
    category: "Kids",
    imageUrl: null,
    startDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: null,
    price: 150,
    isFree: false,
    organizerName: "Code Kids Dubai",
    maxAttendees: 30,
    currentAttendees: 18,
  },
  {
    id: 4,
    title: "Eid Al Adha Community Celebration",
    description: "Join the JLT community for a joyful Eid celebration with traditional food, music and cultural activities for the whole family.",
    venue: "JLT Cluster R Park",
    address: "JLT Cluster R, Dubai",
    category: "Cultural",
    imageUrl: null,
    startDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: null,
    price: null,
    isFree: true,
    organizerName: "JLT Community Committee",
    maxAttendees: 500,
    currentAttendees: 201,
  },
  {
    id: 5,
    title: "JLT Saturday Social Run",
    description: "Weekly 5K and 10K community run around JLT lakes. Pace groups for all abilities. Post-run coffee at Caffe Nero.",
    venue: "JLT Lake Promenade, Cluster M",
    address: "Cluster M Lakefront, JLT, Dubai",
    category: "Sports",
    imageUrl: null,
    startDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: null,
    price: null,
    isFree: true,
    organizerName: "JLT Running Club",
    maxAttendees: null,
    currentAttendees: 45,
  },
];

let nextEventId = mockEvents.length + 1;

router.get("/events", async (req, res): Promise<void> => {
  const { category } = req.query;
  let events = [...mockEvents];
  if (category && typeof category === "string") {
    events = events.filter((e) => e.category.toLowerCase() === category.toLowerCase());
  }
  res.json(ListEventsResponse.parse(events));
});

router.get("/events/upcoming", async (_req, res): Promise<void> => {
  const upcoming = mockEvents
    .filter((e) => new Date(e.startDate) > new Date())
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, 4);
  res.json(ListUpcomingEventsResponse.parse(upcoming));
});

router.get("/events/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetEventParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const event = mockEvents.find((e) => e.id === params.data.id);
  if (!event) {
    res.status(404).json({ error: "Event not found" });
    return;
  }
  res.json(GetEventResponse.parse(event));
});

router.post("/events", async (req, res): Promise<void> => {
  const parsed = CreateEventBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const newEvent = {
    id: nextEventId++,
    ...parsed.data,
    currentAttendees: 0,
    imageUrl: parsed.data.imageUrl ?? null,
    endDate: parsed.data.endDate ?? null,
    price: parsed.data.price ?? null,
    maxAttendees: parsed.data.maxAttendees ?? null,
  };
  mockEvents.push(newEvent);
  res.status(201).json(CreateEventResponse.parse(newEvent));
});

export default router;
