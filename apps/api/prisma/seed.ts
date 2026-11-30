import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import characterImages from "./character-images.json";

const characterImagesByName = characterImages as Record<string, string>;

const prisma = new PrismaClient();

const demoUser = {
  id: "demo-user",
  name: "Alex Morgan",
  age: 23,
  photoUrl: "https://i.pravatar.cc/600?img=12",
  bio: "Coffee enthusiast, weekend explorer and amateur photographer.",
  city: "Delhi",
  college: "Delhi University",
  interests: JSON.stringify(["Photography", "Travel", "Coffee", "Music"]),
};

const profiles = [
  // The Sopranos
  [
    "Carmela Soprano",
    45,
    "Looking for someone who appreciates fine dining, architecture, and financial stability.",
    "North Caldwell, NJ",
    "Montclair State University",
    ["Interior Design", "Food", "Family"],
  ],
  [
    "Meadow Soprano",
    24,
    "Law student. Strong opinions. Not particularly interested in your excuses.",
    "New York, NY",
    "Columbia University",
    ["Law", "Politics", "Travel"],
  ],
  [
    "Adriana La Cerva",
    25,
    "Music, fashion, and hoping this next relationship works out.",
    "New Jersey",
    "Fashion Institute of Technology",
    ["Music", "Fashion", "Clubbing"],
  ],
  [
    "Dr. Jennifer Melfi",
    42,
    "Psychiatrist. Great listener. Please don't ask me to psychoanalyse you on the first date.",
    "New Jersey",
    "Columbia University",
    ["Psychology", "Books", "Coffee"],
  ],
  [
    "Janice Soprano",
    40,
    "Spiritual seeker, entrepreneur, and misunderstood creative soul.",
    "New Jersey",
    "Unknown",
    ["Spirituality", "Music", "Entrepreneurship"],
  ],
  [
    "Rosalie Aprile",
    43,
    "Old-school values. Good food. Absolutely no drama.",
    "New Jersey",
    "Unknown",
    ["Cooking", "Family", "Fashion"],
  ],
  [
    "Gloria Trillo",
    35,
    "Sales executive. Spontaneous trips and emotionally complicated conversations.",
    "New Jersey",
    "Rutgers University",
    ["Travel", "Fashion", "Photography"],
  ],
  [
    "Charmaine Bucco",
    40,
    "Restaurant owner. I appreciate ambition, good food, and people who mind their business.",
    "New Jersey",
    "Unknown",
    ["Cooking", "Business", "Food"],
  ],
  [
    "Svetlana Kirilenko",
    36,
    "Independent, practical, and not looking for anyone to rescue me.",
    "New Jersey",
    "Unknown",
    ["Business", "Fitness", "Travel"],
  ],
  [
    "Livia Soprano",
    78,
    "I gave my life to my children on a silver platter. Nobody appreciates anything anymore.",
    "New Jersey",
    "School of Hard Knocks",
    ["Complaining", "Manipulation", "Being a Mother"],
  ],

  // Breaking Bad
  [
    "Skyler White",
    38,
    "Accounting, family, and keeping things from falling apart.",
    "Albuquerque, NM",
    "University of New Mexico",
    ["Finance", "Cooking", "Family"],
  ],
  [
    "Marie Schrader",
    38,
    "Open houses, shopping, and a little harmless collecting.",
    "Albuquerque, NM",
    "University of New Mexico",
    ["Shopping", "Interior Design", "True Crime"],
  ],
  [
    "Jane Margolis",
    26,
    "Artist. Into alternative music, illustration, and late-night conversations.",
    "Albuquerque, NM",
    "University of New Mexico",
    ["Art", "Music", "Drawing"],
  ],
  [
    "Lydia Rodarte-Quayle",
    36,
    "Corporate executive. I like efficiency, precision, and chamomile tea.",
    "Albuquerque, NM",
    "University of Houston",
    ["Business", "Travel", "Tea"],
  ],
  [
    "Andrea Cantillo",
    25,
    "Family first. Trying to build a better future.",
    "Albuquerque, NM",
    "University of New Mexico",
    ["Family", "Music", "Cooking"],
  ],
  [
    "Gretchen Schwartz",
    40,
    "Scientist and entrepreneur. Interested in ambitious people.",
    "Albuquerque, NM",
    "California Institute of Technology",
    ["Science", "Technology", "Business"],
  ],
  [
    "Wendy",
    35,
    "Night owl. I know all the best spots in town.",
    "Albuquerque, NM",
    "University of New Mexico",
    ["Nightlife", "Music", "Food"],
  ],
  [
    "Francesca Liddy",
    32,
    "Office professional. I know more than I probably should.",
    "Albuquerque, NM",
    "Central New Mexico Community College",
    ["Office Life", "Coffee", "Movies"],
  ],

  // The Wire
  [
    "Kima Greggs",
    34,
    "Detective. Long hours, strong coffee, and absolutely no nonsense.",
    "Baltimore, MD",
    "University of Maryland",
    ["Crime Fiction", "Coffee", "Running"],
  ],
  [
    "Beadie Russell",
    35,
    "Port authority officer. Quiet weekends and honest conversations.",
    "Baltimore, MD",
    "Unknown",
    ["Nature", "Reading", "Family"],
  ],
  [
    "Rhonda Pearlman",
    36,
    "Assistant State's Attorney. I appreciate intelligence and good arguments.",
    "Baltimore, MD",
    "University of Maryland",
    ["Law", "Politics", "Books"],
  ],
  [
    "Felicia 'Snoop' Pearson",
    28,
    "I keep things simple. Don't ask too many questions.",
    "Baltimore, MD",
    "Baltimore City Community College",
    ["Music", "Streetwear", "Gaming"],
  ],
  [
    "Brianna Barksdale",
    45,
    "Family business. Loyalty matters more than anything.",
    "Baltimore, MD",
    "Unknown",
    ["Family", "Business", "Cooking"],
  ],
  [
    "De'Londa Brice",
    32,
    "I know what I want. Confidence is attractive.",
    "Baltimore, MD",
    "Unknown",
    ["Fashion", "Shopping", "Music"],
  ],
  [
    "Shardene Innes",
    26,
    "Trying to leave the nightlife behind and find something meaningful.",
    "Baltimore, MD",
    "Unknown",
    ["Travel", "Fitness", "Music"],
  ],
  [
    "Elena McNulty",
    35,
    "Trying to keep life together while navigating Baltimore.",
    "Baltimore, MD",
    "Unknown",
    ["Family", "Books", "Coffee"],
  ],

  // Bonus joke profiles
  [
    "Tony Soprano",
    46,
    "Waste management consultant. Loves ducks, gabagool, and asking questions.",
    "New Jersey",
    "Seton Hall University",
    ["Food", "Animals", "Business"],
  ],
  [
    "Walter White",
    50,
    "Chemistry teacher. Entrepreneurial mindset. Looking for someone who respects science.",
    "Albuquerque, NM",
    "California Institute of Technology",
    ["Chemistry", "Cooking", "Business"],
  ],
  [
    "Jesse Pinkman",
    26,
    "Yeah, science! Into music, art, and making questionable life decisions.",
    "Albuquerque, NM",
    "Unknown",
    ["Music", "Art", "Gaming"],
  ],
  [
    "Saul Goodman",
    42,
    "Need a lawyer? Better call me. Looking for someone with excellent credit.",
    "Albuquerque, NM",
    "University of American Samoa",
    ["Law", "Business", "Marketing"],
  ],
] as const;

async function main() {
  await prisma.$transaction([
    prisma.match.deleteMany(),
    prisma.swipe.deleteMany(),
  ]);

  await prisma.user.upsert({
    where: { id: demoUser.id },
    update: demoUser,
    create: demoUser,
  });

  const seededUsers = [];

  for (let i = 0; i < profiles.length; i++) {
    const [name, age, bio, city, college, interests] = profiles[i];
    const photoUrl =
      characterImagesByName[name] ?? `https://i.pravatar.cc/600?img=${20 + i}`;

    const user = await prisma.user.upsert({
      where: { id: `profile-${i + 1}` },
      update: {
        name,
        age,
        bio,
        city,
        college,
        interests: JSON.stringify(interests),
        photoUrl,
      },
      create: {
        id: `profile-${i + 1}`,
        name,
        age,
        bio,
        city,
        college,
        interests: JSON.stringify(interests),
        photoUrl,
      },
    });

    seededUsers.push(user);
  }

  const incomingLikeIndexes = [2, 7, 12, 18, 24];

  for (const index of incomingLikeIndexes) {
    const user = seededUsers[index];

    await prisma.swipe.upsert({
      where: {
        swiperId_targetId: {
          swiperId: user.id,
          targetId: demoUser.id,
        },
      },
      update: {
        direction: "LIKE",
      },
      create: {
        swiperId: user.id,
        targetId: demoUser.id,
        direction: "LIKE",
      },
    });
  }

  console.log("Database seeded successfully.");
  console.log(`Demo user: ${demoUser.name}`);
  console.log(`Discoverable profiles: ${seededUsers.length}`);
  console.log(`Incoming likes: ${incomingLikeIndexes.length}`);
  console.log("Pre-created matches: 0");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
