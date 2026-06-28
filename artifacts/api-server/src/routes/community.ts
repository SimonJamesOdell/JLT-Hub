import { Router, type IRouter } from "express";
import { GetCommunityStatsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/community/stats", async (_req, res): Promise<void> => {
  const stats = {
    totalMembers: 12847,
    totalAds: 3219,
    totalEvents: 156,
    totalThreads: 4821,
    activeToday: 347,
  };
  res.json(GetCommunityStatsResponse.parse(stats));
});

export default router;
