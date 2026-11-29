import "dotenv/config";
import { PrismaClient } from "@prisma/client";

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
  [
    "Shreya",
    22,
    "Building things, exploring new cafes and chasing sunsets.",
    "Delhi",
    "DTU",
    ["Technology", "Photography", "Music"],
  ],
  [
    "Meera",
    21,
    "Book lover with a weakness for spontaneous road trips.",
    "Gurgaon",
    "Amity University",
    ["Books", "Travel", "Art"],
  ],
  [
    "Minnie",
    24,
    "Into fitness, good food and discovering hidden places.",
    "Noida",
    "Amity University",
    ["Fitness", "Food", "Travel"],
  ],
  [
    "Ananya",
    22,
    "Artist by heart, engineer by profession.",
    "Delhi",
    "NSUT",
    ["Art", "Design", "Movies"],
  ],
  [
    "Sukirti",
    23,
    "Music festivals, long drives and terrible puns.",
    "Faridabad",
    "Manav Rachna",
    ["Music", "Cars", "Comedy"],
  ],
  [
    "Isha",
    21,
    "Collecting memories, not things.",
    "Delhi",
    "IP University",
    ["Travel", "Photography", "Books"],
  ],
  [
    "Vihaan",
    25,
    "Startup enthusiast and aspiring chef.",
    "Gurgaon",
    "SRM",
    ["Startups", "Cooking", "Technology"],
  ],
  [
    "Diya",
    22,
    "Sunsets, poetry and a little bit of chaos.",
    "Noida",
    "JNU",
    ["Poetry", "Nature", "Music"],
  ],
  [
    "Arjun",
    23,
    "Football on weekends, code on weekdays.",
    "Delhi",
    "DTU",
    ["Football", "Gaming", "Technology"],
  ],
  [
    "Sara",
    24,
    "Always looking for my next adventure.",
    "Gurgaon",
    "Amity University",
    ["Adventure", "Travel", "Fitness"],
  ],
  [
    "Reyansh",
    22,
    "Coffee first. Everything else later.",
    "Faridabad",
    "MAIT",
    ["Coffee", "Movies", "Music"],
  ],
  [
    "Kiara",
    23,
    "Dancer, dreamer and dessert enthusiast.",
    "Delhi",
    "Delhi University",
    ["Dance", "Food", "Fashion"],
  ],
  [
    "Aditya",
    24,
    "Weekend cyclist and full-time optimist.",
    "Noida",
    "NSUT",
    ["Cycling", "Fitness", "Nature"],
  ],
  [
    "Myra",
    21,
    "Making playlists for every possible mood.",
    "Delhi",
    "IP University",
    ["Music", "Art", "Movies"],
  ],
  [
    "Dev",
    25,
    "Tech geek who loves mountain trails.",
    "Gurgaon",
    "DTU",
    ["Technology", "Hiking", "Gaming"],
  ],
  [
    "Tara",
    22,
    "A little introverted, a lot curious.",
    "Faridabad",
    "Manav Rachna",
    ["Books", "Photography", "Nature"],
  ],
  [
    "Ishaan",
    23,
    "Basketball, brunch and building side projects.",
    "Delhi",
    "MAIT",
    ["Basketball", "Technology", "Food"],
  ],
  [
    "Aditi",
    24,
    "Finding beauty in ordinary moments.",
    "Noida",
    "JNU",
    ["Photography", "Art", "Travel"],
  ],
  [
    "Neil",
    22,
    "Film buff. Occasional guitarist.",
    "Gurgaon",
    "Amity University",
    ["Movies", "Music", "Books"],
  ],
  [
    "Riya",
    23,
    "Trying every cafe in the city.",
    "Delhi",
    "Delhi University",
    ["Coffee", "Food", "Travel"],
  ],
  [
    "Yash",
    24,
    "Runner, reader and aspiring entrepreneur.",
    "Faridabad",
    "DTU",
    ["Running", "Books", "Startups"],
  ],
  [
    "Sana",
    21,
    "Dancing through life one song at a time.",
    "Noida",
    "IP University",
    ["Dance", "Music", "Fashion"],
  ],
  [
    "Kunal",
    25,
    "Into photography and offbeat destinations.",
    "Delhi",
    "NSUT",
    ["Photography", "Travel", "Adventure"],
  ],
  [
    "Naina",
    22,
    "Plant parent and weekend baker.",
    "Gurgaon",
    "JNU",
    ["Cooking", "Nature", "Art"],
  ],
  [
    "Dhruv",
    23,
    "Gaming, gadgets and good conversations.",
    "Faridabad",
    "MAIT",
    ["Gaming", "Technology", "Movies"],
  ],
  [
    "Pihu",
    24,
    "Exploring the world through food.",
    "Delhi",
    "Delhi University",
    ["Food", "Travel", "Cooking"],
  ],
  [
    "Atharv",
    21,
    "Learning something new every day.",
    "Noida",
    "DTU",
    ["Technology", "Books", "Fitness"],
  ],
  [
    "Misha",
    23,
    "Concerts, creative writing and chai.",
    "Gurgaon",
    "Amity University",
    ["Music", "Writing", "Food"],
  ],
  [
    "Samarth",
    24,
    "Avid trekker and amateur astronomer.",
    "Delhi",
    "NSUT",
    ["Hiking", "Science", "Nature"],
  ],
  [
    "Zoya",
    22,
    "Living for art, culture and conversations.",
    "Faridabad",
    "IP University",
    ["Art", "Culture", "Books"],
  ],
] as const;

async function main() {
  await prisma.user.upsert({
    where: { id: demoUser.id },
    update: demoUser,
    create: demoUser,
  });

  const seededUsers = [];

  for (let i = 0; i < profiles.length; i++) {
    const [name, age, bio, city, college, interests] = profiles[i];

    const user = await prisma.user.upsert({
      where: { id: `profile-${i + 1}` },
      update: {
        name,
        age,
        bio,
        city,
        college,
        interests: JSON.stringify(interests),
        photoUrl: `https://i.pravatar.cc/600?img=${20 + i}`,
      },
      create: {
        id: `profile-${i + 1}`,
        name,
        age,
        bio,
        city,
        college,
        interests: JSON.stringify(interests),
        photoUrl: `https://i.pravatar.cc/600?img=${20 + i}`,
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
