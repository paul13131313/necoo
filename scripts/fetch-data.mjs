import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

const VIDEO_QUERIES = [
  "cute cat",
  "kitten",
  "cat playing",
  "funny cat",
  "sleeping cat",
  "cat kitten pet",
];

const PHOTO_QUERIES = ["cute cat face", "kitten close up", "cat portrait", "fluffy cat"];

const PER_PAGE = 15;
const PAGES_PER_QUERY = 3;

async function fetchVideos(query, page) {
  const res = await fetch(
    `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=${PER_PAGE}&page=${page}`,
    { headers: { Authorization: PEXELS_API_KEY } }
  );
  if (!res.ok) throw new Error(`Pexels Videos API error: ${res.status} for "${query}" page ${page}`);
  const data = await res.json();
  return data.videos
    .filter((v) => v.duration <= 60)
    .map((v) => {
      const file =
        v.video_files.find((f) => f.quality === "sd" && f.file_type === "video/mp4") ||
        v.video_files.find((f) => f.file_type === "video/mp4") ||
        v.video_files[0];
      return {
        id: v.id,
        url: file.link,
        width: file.width,
        height: file.height,
        duration: v.duration,
        poster: v.image,
      };
    });
}

async function fetchHeroPhotos() {
  const photos = [];
  for (const query of PHOTO_QUERIES) {
    for (let page = 1; page <= 2; page++) {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=15&page=${page}&orientation=portrait`,
        { headers: { Authorization: PEXELS_API_KEY } }
      );
      if (!res.ok) continue;
      const data = await res.json();
      for (const p of data.photos) {
        photos.push(p.src?.large2x || p.src?.large || p.src?.original);
      }
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  return photos;
}

async function main() {
  if (!PEXELS_API_KEY) throw new Error("PEXELS_API_KEY environment variable is required");

  console.log("Fetching videos from Pexels API...");
  const allVideos = [];
  const seenIds = new Set();

  for (const query of VIDEO_QUERIES) {
    for (let page = 1; page <= PAGES_PER_QUERY; page++) {
      console.log(`  Videos: "${query}" page ${page}...`);
      const videos = await fetchVideos(query, page);
      for (const v of videos) {
        if (!seenIds.has(v.id)) {
          seenIds.add(v.id);
          allVideos.push(v);
        }
      }
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  console.log("Fetching hero photos...");
  const heroPhotos = await fetchHeroPhotos();

  for (let i = allVideos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allVideos[i], allVideos[j]] = [allVideos[j], allVideos[i]];
  }

  const output = { videos: allVideos, heroPhotos };
  const outputPath = join(__dirname, "..", "public", "data.json");
  writeFileSync(outputPath, JSON.stringify(output, null, 0));
  console.log(`Saved ${allVideos.length} videos + ${heroPhotos.length} hero photos to public/data.json`);
}

main().catch((err) => { console.error(err); process.exit(1); });
