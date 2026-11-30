import { writeFile } from "node:fs/promises";

type TVMazeImage = {
  medium: string;
  original: string;
};

type CastMember = {
  person: {
    name: string;
    image: TVMazeImage | null;
  };
  character: {
    name: string;
    image: TVMazeImage | null;
  };
};

const shows = [
  { id: 527, name: "The Sopranos" },
  { id: 169, name: "Breaking Bad" },
  { id: 179, name: "The Wire" },
];

async function main() {
  const images: Record<string, string> = {};

  for (const show of shows) {
    const response = await fetch(
      `https://api.tvmaze.com/shows/${show.id}/cast`,
      {
        headers: {
          "User-Agent": "CoyDiscover/1.0",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch ${show.name}: ${response.status}`);
    }

    const cast = (await response.json()) as CastMember[];

    for (const member of cast) {
      const image =
        member.character.image?.medium ?? member.person.image?.medium;

      if (image) {
        images[member.character.name] = image;
      }
    }

    console.log(`${show.name}: processed ${cast.length} cast members`);
  }

  await writeFile(
    "prisma/character-images.json",
    JSON.stringify(images, null, 2),
  );

  console.log(`Saved ${Object.keys(images).length} character image URLs.`);
}

main().catch((error) => {
  console.error("Image fetching failed:", error);
  process.exitCode = 1;
});
