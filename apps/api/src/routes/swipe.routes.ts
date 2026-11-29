import { Router } from "express";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { createSwipe } from "../services/swipe.service";
import { HttpError } from "../lib/http-error";

const router = Router();

const swipeSchema = z.object({
  targetUserId: z.string().min(1),
  direction: z.enum(["LIKE", "PASS"]),
});

router.post("/", async (req, res) => {
  const validation = swipeSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      error: "Invalid swipe request.",
      details: validation.error.issues,
    });
    return;
  }

  try {
    const result = await createSwipe(
      validation.data.targetUserId,
      validation.data.direction,
    );

    res.status(201).json(result);
  } catch (error) {
    if (error instanceof HttpError) {
      res.status(error.statusCode).json({
        error: error.message,
      });
      return;
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      res.status(409).json({
        error: "You have already swiped on this profile.",
      });
      return;
    }

    console.error("Swipe failed:", error);

    res.status(500).json({
      error: "Something went wrong while processing your swipe.",
    });
  }
});

export { router as swipeRouter };
