import type { Video } from "./types";

const PEXELS_API_KEY = process.env.PEXELS_API_KEY;
const BASE_URL = "https://api.pexels.com/videos";

interface PexelsVideoFile {
  id: number;
  quality: string;
  file_type: string;
  width: number;
  height: number;
  link: string;
}

interface PexelsVideo {
  id: number;
  width: number;
  height: number;
  duration: number;
  image: string;
  video_files: PexelsVideoFile[];
}

interface PexelsResponse {
  videos: PexelsVideo[];
  total_results: number;
  page: number;
  per_page: number;
}

// Cat-specific queries for relevant results
const CAT_QUERIES = [
  "cute cat",
  "kitten",
  "cat playing",
  "funny cat",
  "sleeping cat",
  "cat kitten pet",
];

// Simple seeded shuffle (Fisher-Yates with LCG)
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const shuffled = [...arr];
  let s = seed;
  for (let i = shuffled.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = (s >>> 0) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export async function fetchCatVideos(
  page: number = 1,
  perPage: number = 10,
  seed?: number
): Promise<{ videos: Video[]; hasMore: boolean }> {
  if (!PEXELS_API_KEY) {
    return fetchMockVideos(page, perPage);
  }

  // Shuffle query order per session so content is different each visit
  const queries = seed != null ? seededShuffle(CAT_QUERIES, seed) : CAT_QUERIES;

  // Pick query based on page
  const query = queries[(page - 1) % queries.length];
  const fetchCount = Math.min(perPage + 5, 20);

  // Vary Pexels page offset with seed for more variety
  const pexelsPage = seed != null
    ? Math.ceil(page / queries.length) + ((seed % 5) + 1)
    : Math.ceil(page / queries.length);

  const res = await fetch(
    `${BASE_URL}/search?query=${encodeURIComponent(query)}&per_page=${fetchCount}&page=${pexelsPage}`,
    {
      headers: { Authorization: PEXELS_API_KEY },
      next: { revalidate: 300 },
    }
  );

  if (!res.ok) {
    console.error("Pexels API error:", res.status);
    return fetchMockVideos(page, perPage);
  }

  const data: PexelsResponse = await res.json();

  let videos: Video[] = data.videos
    .filter((v) => v.duration <= 60)
    .map((v) => {
      const file =
        v.video_files.find(
          (f) => f.quality === "sd" && f.file_type === "video/mp4"
        ) ||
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

  // Shuffle results within each page too
  if (seed != null) {
    videos = seededShuffle(videos, seed + page);
  }

  return {
    videos: videos.slice(0, perPage),
    hasMore: data.total_results > 0,
  };
}

// ---- Cat photo for hero ----
const PHOTOS_BASE = "https://api.pexels.com/v1";
const PHOTO_QUERIES = ["cute cat face", "kitten close up", "cat portrait", "fluffy cat"];

export async function fetchCatPhoto(): Promise<{ url: string } | null> {
  if (!PEXELS_API_KEY) return null;

  const query = PHOTO_QUERIES[Math.floor(Math.random() * PHOTO_QUERIES.length)];
  const page = Math.floor(Math.random() * 5) + 1;

  try {
    const res = await fetch(
      `${PHOTOS_BASE}/search?query=${encodeURIComponent(query)}&per_page=15&page=${page}&orientation=portrait`,
      {
        headers: { Authorization: PEXELS_API_KEY },
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (!data.photos || data.photos.length === 0) return null;

    const photo = data.photos[Math.floor(Math.random() * data.photos.length)];
    // Use "large" size for good quality without being too heavy
    return { url: photo.src?.large2x || photo.src?.large || photo.src?.original };
  } catch {
    return null;
  }
}

// Mock videos for development
function fetchMockVideos(
  page: number,
  perPage: number
): { videos: Video[]; hasMore: boolean } {
  const MOCK_VIDEOS: Video[] = [
    { id: 1, url: "/videos/cat1.mp4", width: 720, height: 1280, duration: 15 },
    { id: 2, url: "/videos/cat2.mp4", width: 720, height: 1280, duration: 12 },
    { id: 3, url: "/videos/cat3.mp4", width: 720, height: 1280, duration: 20 },
    { id: 4, url: "/videos/cat4.mp4", width: 720, height: 1280, duration: 10 },
    { id: 5, url: "/videos/cat5.mp4", width: 720, height: 1280, duration: 18 },
    { id: 6, url: "/videos/cat6.mp4", width: 720, height: 1280, duration: 14 },
    { id: 7, url: "/videos/cat7.mp4", width: 720, height: 1280, duration: 22 },
    { id: 8, url: "/videos/cat8.mp4", width: 720, height: 1280, duration: 16 },
  ];

  const start = (page - 1) * perPage;
  const videos = Array.from({ length: perPage }, (_, i) => {
    const mockIdx = (start + i) % MOCK_VIDEOS.length;
    return {
      ...MOCK_VIDEOS[mockIdx],
      id: start + i + 1,
    };
  });

  return { videos, hasMore: true };
}
