import { prisma } from "../lib/prisma";
import { DEMO_USER_ID } from "../lib/constants";

export async function getMatches() {
  const matches = await prisma.match.findMany({
    where: {
      OR: [{ userAId: DEMO_USER_ID }, { userBId: DEMO_USER_ID }],
    },
    include: {
      userA: true,
      userB: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return matches.map((match) => {
    const otherUser =
      match.userAId === DEMO_USER_ID ? match.userB : match.userA;

    return {
      id: match.id,
      matchedAt: match.createdAt,
      profile: {
        id: otherUser.id,
        name: otherUser.name,
        age: otherUser.age,
        photoUrl: otherUser.photoUrl,
        bio: otherUser.bio,
        city: otherUser.city,
        college: otherUser.college,
        interests: JSON.parse(otherUser.interests) as string[],
      },
    };
  });
}
