import { prisma } from "../lib/prisma";
import { DEMO_USER_ID } from "../lib/constants";

export async function getFeed() {
  const profiles = await prisma.user.findMany({
    where: {
      id: {
        not: DEMO_USER_ID,
      },
      swipesReceived: {
        none: {
          swiperId: DEMO_USER_ID,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return profiles.map((profile) => ({
    id: profile.id,
    name: profile.name,
    age: profile.age,
    photoUrl: profile.photoUrl,
    bio: profile.bio,
    city: profile.city,
    college: profile.college,
    interests: JSON.parse(profile.interests) as string[],
  }));
}
