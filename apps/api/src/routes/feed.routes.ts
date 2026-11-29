import { Router } from "express";
import { getFeed } from "../services/feed.service";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const profiles = await getFeed();

    res.status(200).json({
      profiles,
      count: profiles.length,
    });
  } catch (error) {
    next(error);
  }
});

export { router as feedRouter };
