"use client";

/**
 * Cat paw print loader — soft beige background with paw prints appearing one by one
 * in a walking pattern, like a cat padding across the screen.
 */

function PawPrint({ size = 18, color = "#c4a882" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill={color}>
      {/* Main pad */}
      <ellipse cx="16" cy="22" rx="7" ry="6" />
      {/* Toe beans */}
      <ellipse cx="9" cy="13" rx="3.2" ry="3.8" />
      <ellipse cx="16" cy="10" rx="3.2" ry="3.8" />
      <ellipse cx="23" cy="13" rx="3.2" ry="3.8" />
    </svg>
  );
}

interface PawLoaderProps {
  /** "full" = full-screen initial load, "inline" = compact inline loader */
  variant?: "full" | "inline";
}

export default function PawLoader({ variant = "inline" }: PawLoaderProps) {
  // Paw positions centered within their container
  // 4 paws walking left→right, alternating up/down
  const fullPaws = [
    { x: 0, y: 12, rotate: -15, delay: 0 },
    { x: 30, y: -4, rotate: 20, delay: 0.4 },
    { x: 60, y: 14, rotate: -10, delay: 0.8 },
    { x: 90, y: -2, rotate: 15, delay: 1.2 },
  ];

  if (variant === "full") {
    // Container = 130px wide, paws span 0–112px (90 + 22px icon)
    return (
      <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
        style={{ background: "linear-gradient(160deg, #f5ebe0 0%, #eddcd2 40%, #e8d5c4 100%)" }}
      >
        <div className="relative" style={{ width: 130, height: 50 }}>
          {fullPaws.map((p, i) => (
            <div
              key={i}
              className="absolute paw-step"
              style={{
                left: p.x,
                top: p.y,
                transform: `rotate(${p.rotate}deg)`,
                animationDelay: `${p.delay}s`,
              }}
            >
              <PawPrint size={22} color="#c4a882" />
            </div>
          ))}
        </div>

        <p
          className="mt-6 text-sm tracking-wider"
          style={{ color: "#b09a7e", fontFamily: "'Trebuchet MS', 'Avenir', sans-serif" }}
        >
          loading...
        </p>
      </div>
    );
  }

  // Inline variant — smaller, used in Feed bottom & VideoCard placeholder
  const inlinePaws = [
    { x: 0, y: 8, rotate: -15, delay: 0 },
    { x: 22, y: -3, rotate: 20, delay: 0.4 },
    { x: 44, y: 9, rotate: -10, delay: 0.8 },
    { x: 66, y: -1, rotate: 15, delay: 1.2 },
  ];

  // Container = 98px wide, paws span 0–82px (66 + 16px icon)
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative" style={{ width: 98, height: 36 }}>
        {inlinePaws.map((p, i) => (
          <div
            key={i}
            className="absolute paw-step"
            style={{
              left: p.x,
              top: p.y,
              transform: `rotate(${p.rotate}deg)`,
              animationDelay: `${p.delay}s`,
            }}
          >
            <PawPrint size={16} color="#c4a882" />
          </div>
        ))}
      </div>
    </div>
  );
}
