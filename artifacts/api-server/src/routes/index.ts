import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adsRouter from "./ads";
import newsRouter from "./news";
import magazineRouter from "./magazine";
import eventsRouter from "./events";
import forumsRouter from "./forums";
import communityRouter from "./community";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adsRouter);
router.use(newsRouter);
router.use(magazineRouter);
router.use(eventsRouter);
router.use(forumsRouter);
router.use(communityRouter);

export default router;
