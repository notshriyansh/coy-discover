import { beforeEach, afterAll, describe, expect, it } from "vitest";
import request from "supertest";

import { app } from "../src/app";
import { prisma } from "../src/lib/prisma";
import { DEMO_USER_ID } from "../src/lib/constants";

async function createUser(id: string, name: string) {
  return prisma.user.create({
    data: {
      id,
      name,
      age: 23,
      photoUrl: "https://example.com/photo.jpg",
      bio: "Test profile",
      city: "Delhi",
      college: "Test University",
      interests: JSON.stringify(["Technology", "Music"]),
    },
  });
}

describe("Coy Discover API", () => {
  beforeEach(async () => {
    await prisma.match.deleteMany();
    await prisma.swipe.deleteMany();
    await prisma.user.deleteMany();

    await createUser(DEMO_USER_ID, "Alex");
    await createUser("profile-1", "Rohan");
    await createUser("profile-2", "Meera");

    // Rohan has already liked Alex.
    // This must remain private until Alex likes Rohan back.
    await prisma.swipe.create({
      data: {
        swiperId: "profile-1",
        targetId: DEMO_USER_ID,
        direction: "LIKE",
      },
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe("GET /feed", () => {
    it("returns profiles without exposing incoming likes", async () => {
      const response = await request(app).get("/feed");

      expect(response.status).toBe(200);
      expect(response.body.count).toBe(2);

      const profileIds = response.body.profiles.map(
        (profile: { id: string }) => profile.id,
      );

      expect(profileIds).toContain("profile-1");

      // Public profile data only. No swipe information.
      expect(response.body.profiles[0]).not.toHaveProperty("swipesSent");
      expect(response.body.profiles[0]).not.toHaveProperty("swipesReceived");
      expect(response.body.profiles[0].interests).toEqual([
        "Technology",
        "Music",
      ]);
    });

    it("does not return profiles already swiped on", async () => {
      await prisma.swipe.create({
        data: {
          swiperId: DEMO_USER_ID,
          targetId: "profile-2",
          direction: "PASS",
        },
      });

      const response = await request(app).get("/feed");

      expect(response.status).toBe(200);
      expect(response.body.count).toBe(1);
      expect(response.body.profiles[0].id).toBe("profile-1");
    });
  });

  describe("POST /swipe", () => {
    it("records a LIKE without creating a unilateral match", async () => {
      const response = await request(app).post("/swipe").send({
        targetUserId: "profile-2",
        direction: "LIKE",
      });

      expect(response.status).toBe(201);
      expect(response.body.swipe.direction).toBe("LIKE");
      expect(response.body.match).toBeNull();

      expect(await prisma.match.count()).toBe(0);
    });

    it("records a PASS without creating a match", async () => {
      const response = await request(app).post("/swipe").send({
        targetUserId: "profile-2",
        direction: "PASS",
      });

      expect(response.status).toBe(201);
      expect(response.body.swipe.direction).toBe("PASS");
      expect(response.body.match).toBeNull();
    });

    it("creates a match only after a reciprocal LIKE", async () => {
      const response = await request(app).post("/swipe").send({
        targetUserId: "profile-1",
        direction: "LIKE",
      });

      expect(response.status).toBe(201);
      expect(response.body.match.profile.id).toBe("profile-1");
      expect(response.body.match.profile.name).toBe("Rohan");

      expect(await prisma.match.count()).toBe(1);
    });

    it("rejects duplicate swipes", async () => {
      const firstResponse = await request(app).post("/swipe").send({
        targetUserId: "profile-2",
        direction: "LIKE",
      });

      const secondResponse = await request(app).post("/swipe").send({
        targetUserId: "profile-2",
        direction: "PASS",
      });

      expect(firstResponse.status).toBe(201);
      expect(secondResponse.status).toBe(409);
    });

    it("rejects invalid targets and malformed requests", async () => {
      const unknownProfile = await request(app).post("/swipe").send({
        targetUserId: "does-not-exist",
        direction: "LIKE",
      });

      const selfSwipe = await request(app).post("/swipe").send({
        targetUserId: DEMO_USER_ID,
        direction: "LIKE",
      });

      const invalidDirection = await request(app).post("/swipe").send({
        targetUserId: "profile-2",
        direction: "MAYBE",
      });

      expect(unknownProfile.status).toBe(404);
      expect(selfSwipe.status).toBe(400);
      expect(invalidDirection.status).toBe(400);
    });
  });

  describe("GET /matches", () => {
    it("returns only mutual matches", async () => {
      const response = await request(app).get("/matches");

      expect(response.status).toBe(200);
      expect(response.body.count).toBe(0);
    });

    it("returns the matched profile after a reciprocal LIKE", async () => {
      await request(app).post("/swipe").send({
        targetUserId: "profile-1",
        direction: "LIKE",
      });

      const response = await request(app).get("/matches");

      expect(response.status).toBe(200);
      expect(response.body.count).toBe(1);
      expect(response.body.matches[0].profile.name).toBe("Rohan");
    });
  });
});
