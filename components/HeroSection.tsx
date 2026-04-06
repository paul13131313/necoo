"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
    fetch(`${BASE_PATH}/data.json`)
      .then((r) => r.json())
      .then((data: { heroPhotos?: string[] }) => {
        if (data.heroPhotos && data.heroPhotos.length > 0) {
          const idx = Math.floor(Math.random() * data.heroPhotos.length);
          setPhotoUrl(data.heroPhotos[idx]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch hero data:", err);
      });
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background photo */}
      {photoUrl && (
        <img
          src={photoUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: photoUrl ? 1 : 0 }}
        />
      )}

      {/* Fallback dark bg when photo hasn't loaded */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(160deg, #0d0d1a 0%, #1a0a2e 50%, #0a1628 100%)",
          opacity: photoUrl ? 0 : 1,
          transition: "opacity 1s ease",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Bottom gradient to blend into feed */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, rgba(13,13,26,0.8) 60%, #0d0d1a 100%)",
        }}
      />

      {/* Bottom arrow + swipe text */}
      <div className="absolute bottom-12 z-10 flex flex-col items-center">
        <div className="arrow-bounce">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </div>
        <p className="text-white/35 text-[10px] tracking-wider mt-1.5 swipe-fade">
          swipe up
        </p>
      </div>
    </section>
  );
}
