import express from "express";
import cors from "cors";
import { feedRouter } from "./routes/feed.routes";
import { swipeRouter } from "./routes/swipe.routes";
import { matchesRouter } from "./routes/matches.routes";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL ?? "http://localhost:3000",
  }),
);

app.use(express.json());

app.use("/feed", feedRouter);

app.use("/swipe", swipeRouter);

app.use("/matches", matchesRouter);

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "coy-discover-api",
  });
});

export { app };
