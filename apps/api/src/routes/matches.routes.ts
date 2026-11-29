import { Router } from "express";
import { getMatches } from "../services/matches.service";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const matches = await getMatches();

    res.status(200).json({
      matches,
      count: matches.length,
    });
  } catch (error) {
    next(error);
  }
});

export { router as matchesRouter };
