import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { DEMO_USER_ID } from "../lib/constants";
import { HttpError } from "../lib/http-error";

type SwipeDirection = "LIKE" | "PASS";

function toPublicProfile(user: {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
  bio: string;
  city: string | null;
  college: string | null;
  interests: string;
}) {
  return {
    id: user.id,
    name: user.name,
    age: user.age,
    photoUrl: user.photoUrl,
    bio: user.bio,
    city: user.city,
    college: user.college,
    interests: JSON.parse(user.interests) as string[],
  };
}

export async function createSwipe(
  targetUserId: string,
  direction: SwipeDirection,
) {
  return prisma.$transaction(async (tx) => {
    if (targetUserId === DEMO_USER_ID) {
      throw new HttpError(400, "You cannot swipe on yourself.");
    }

    const target = await tx.user.findUnique({
      where: { id: targetUserId },
    });

    if (!target) {
      throw new HttpError(404, "Profile not found.");
    }

    const existingSwipe = await tx.swipe.findUnique({
      where: {
        swiperId_targetId: {
          swiperId: DEMO_USER_ID,
          targetId: targetUserId,
        },
      },
    });

    if (existingSwipe) {
      throw new HttpError(409, "You have already swiped on this profile.");
    }

    await tx.swipe.create({
      data: {
        swiperId: DEMO_USER_ID,
        targetId: targetUserId,
        direction,
      },
    });

    let match = null;

    if (direction === "LIKE") {
      const reciprocalSwipe = await tx.swipe.findUnique({
        where: {
          swiperId_targetId: {
            swiperId: targetUserId,
            targetId: DEMO_USER_ID,
          },
        },
      });

      if (reciprocalSwipe?.direction === "LIKE") {
        const [userAId, userBId] = [DEMO_USER_ID, targetUserId].sort();

        const existingMatch = await tx.match.findUnique({
          where: {
            userAId_userBId: {
              userAId,
              userBId,
            },
          },
        });

        const createdMatch =
          existingMatch ??
          (await tx.match.create({
            data: {
              userAId,
              userBId,
            },
          }));

        match = {
          id: createdMatch.id,
          createdAt: createdMatch.createdAt,
          profile: toPublicProfile(target),
        };
      }
    }

    return {
      swipe: {
        targetUserId,
        direction,
      },
      match,
    };
  });
}
