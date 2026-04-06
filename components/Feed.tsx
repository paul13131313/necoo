"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import VideoCard from "./VideoCard";
import PawLoader from "./PawLoader";
import HeroSection from "./HeroSection";
import type { Video } from "@/lib/types";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const PAGE_SIZE = 10;

const PALETTES = [
  { bg: "#0d0d1a" },
  { bg: "#0a1628" },
  { bg: "#1a0a2e" },
  { bg: "#0f1a12" },
  { bg: "#1a1008" },
  { bg: "#120a1a" },
  { bg: "#0a0f1e" },
  { bg: "#1a0f0f" },
];

export default function Feed() {
  const [allVideos, setAllVideos] = useState<Video[]>([]);
  const [displayCount, setDisplayCount] = useState(3);
  const [loading, setLoading] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const dataLoaded = useRef(false);

  useEffect(() => {
    if (dataLoaded.current) return;
    dataLoaded.current = true;
    fetch(`${BASE_PATH}/data.json`)
      .then((res) => res.json())
      .then((data: { videos: Video[] }) => {
        setAllVideos(data.videos);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch data.json:", err);
        setLoading(false);
      });
  }, []);

  const videos = allVideos.slice(0, displayCount);
  const hasMore = displayCount < allVideos.length;

  const loadMore = useCallback(() => {
    if (hasMore) {
      setDisplayCount((prev) => Math.min(prev + PAGE_SIZE, allVideos.length));
    }
  }, [hasMore, allVideos.length]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore) {
          loadMore();
        }
      },
      { rootMargin: "600px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return (
    <div>
      {/* Hero at the very top — seamless scroll into video feed */}
      <HeroSection />

      {/* Video feed */}
      {videos.map((video, i) => {
        const nextBg = PALETTES[(i + 1) % PALETTES.length].bg;
        return (
          <VideoCard
            key={video.id}
            video={video}
            index={i}
            nextBg={nextBg}
            priority={i < 2}
          />
        );
      })}

      {/* Inline paw loader for loading */}
      {loading && <PawLoader variant="inline" />}

      {/* Sentinel for infinite scroll */}
      <div ref={sentinelRef} className="h-px" />
    </div>
  );
}
