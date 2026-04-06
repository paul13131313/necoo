import { useState, useRef, useEffect } from "react";

const PALETTES = [
  { bg: "#0d0d1a", accent: "#ff6b9d" },
  { bg: "#0a1628", accent: "#ffd93d" },
  { bg: "#1a0a2e", accent: "#6bcfff" },
  { bg: "#0f1a12", accent: "#a8e6cf" },
  { bg: "#1a1008", accent: "#ff8a5c" },
  { bg: "#120a1a", accent: "#dda0dd" },
  { bg: "#0a0f1e", accent: "#88d8b0" },
  { bg: "#1a0f0f", accent: "#ff6f61" },
];

const CatScene = ({ index, accent }) => {
  const scenes = [
    (ac) => (
      <g>
        <ellipse cx="150" cy="280" rx="55" ry="25" fill={ac} opacity="0.08" />
        <ellipse cx="150" cy="235" rx="38" ry="48" fill="#f5f0e8" />
        <circle cx="150" cy="178" r="33" fill="#f5f0e8" />
        <polygon points="126,160 119,126 141,150" fill="#f5f0e8" />
        <polygon points="174,160 181,126 159,150" fill="#f5f0e8" />
        <polygon points="126,160 122,132 138,150" fill="#ffb6c1" />
        <polygon points="174,160 178,132 162,150" fill="#ffb6c1" />
        <ellipse cx="139" cy="175" rx="4.5" ry="5.5" fill="#222">
          <animate attributeName="ry" values="5.5;0.8;5.5" dur="3.5s" repeatCount="indefinite" begin={`${index*0.7}s`} />
        </ellipse>
        <ellipse cx="161" cy="175" rx="4.5" ry="5.5" fill="#222">
          <animate attributeName="ry" values="5.5;0.8;5.5" dur="3.5s" repeatCount="indefinite" begin={`${index*0.7}s`} />
        </ellipse>
        <ellipse cx="150" cy="184" rx="3.5" ry="2.5" fill="#ffb6c1" />
        <path d="M146,188 Q150,193 154,188" stroke="#333" strokeWidth="1.3" fill="none" />
        <line x1="112" y1="180" x2="132" y2="182" stroke="#ddd" strokeWidth="0.8" opacity="0.5" />
        <line x1="112" y1="186" x2="132" y2="185" stroke="#ddd" strokeWidth="0.8" opacity="0.5" />
        <line x1="188" y1="180" x2="168" y2="182" stroke="#ddd" strokeWidth="0.8" opacity="0.5" />
        <line x1="188" y1="186" x2="168" y2="185" stroke="#ddd" strokeWidth="0.8" opacity="0.5" />
        <path d="M112,252 Q85,228 102,295" stroke="#f5f0e8" strokeWidth="7" fill="none" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0,102,295;12,102,295;0,102,295;-4,102,295;0,102,295" dur="2.5s" repeatCount="indefinite" />
        </path>
      </g>
    ),
    (ac) => (
      <g>
        <ellipse cx="155" cy="265" rx="75" ry="22" fill={ac} opacity="0.08" />
        <ellipse cx="160" cy="245" rx="65" ry="22" fill="#ffcc80" />
        <circle cx="108" cy="226" r="27" fill="#ffcc80" />
        <polygon points="88,212 82,180 102,205" fill="#ffcc80" />
        <polygon points="123,206 130,176 112,204" fill="#ffcc80" />
        <polygon points="88,212 84,186 99,205" fill="#ffb6c1" />
        <polygon points="123,206 128,182 114,204" fill="#ffb6c1" />
        <path d="M98,224 Q102,222 106,224" stroke="#333" strokeWidth="1.8" fill="none" />
        <path d="M110,222 Q114,220 118,222" stroke="#333" strokeWidth="1.8" fill="none" />
        <ellipse cx="108" cy="232" rx="3" ry="2" fill="#ffb6c1" />
        <path d="M218,238 Q242,225 248,248" stroke="#ffcc80" strokeWidth="6" fill="none" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0,218,238;-8,218,238;0,218,238;5,218,238;0,218,238" dur="2s" repeatCount="indefinite" />
        </path>
        <ellipse cx="84" cy="255" rx="13" ry="7" fill="#ffcc80" />
        <ellipse cx="132" cy="258" rx="13" ry="7" fill="#ffcc80" />
      </g>
    ),
    (ac) => (
      <g>
        <rect x="102" y="222" width="96" height="65" rx="4" fill="#d4a574" />
        <rect x="97" y="217" width="106" height="14" rx="3" fill="#c4955a" />
        <line x1="132" y1="232" x2="132" y2="283" stroke="#b8854a" strokeWidth="0.8" />
        <line x1="168" y1="232" x2="168" y2="283" stroke="#b8854a" strokeWidth="0.8" />
        <circle cx="150" cy="202" r="28" fill="#e8e0d0" />
        <polygon points="130,188 124,156 144,181" fill="#e8e0d0" />
        <polygon points="170,188 176,156 156,181" fill="#e8e0d0" />
        <polygon points="130,188 126,162 141,181" fill="#ffb6c1" />
        <polygon points="170,188 174,162 159,181" fill="#ffb6c1" />
        <ellipse cx="140" cy="199" rx="4.5" ry="5.5" fill="#222">
          <animate attributeName="ry" values="5.5;0.8;5.5" dur="2.8s" repeatCount="indefinite" begin={`${index*0.4}s`} />
        </ellipse>
        <ellipse cx="160" cy="199" rx="4.5" ry="5.5" fill="#222">
          <animate attributeName="ry" values="5.5;0.8;5.5" dur="2.8s" repeatCount="indefinite" begin={`${index*0.4}s`} />
        </ellipse>
        <ellipse cx="150" cy="209" rx="3.5" ry="2.5" fill="#ffb6c1" />
        <path d="M146,213 Q150,217 154,213" stroke="#333" strokeWidth="1.3" fill="none" />
        <ellipse cx="117" cy="220" rx="9" ry="5.5" fill="#e8e0d0" transform="rotate(-12,117,220)" />
        <ellipse cx="183" cy="220" rx="9" ry="5.5" fill="#e8e0d0" transform="rotate(12,183,220)" />
      </g>
    ),
    (ac) => (
      <g>
        <ellipse cx="152" cy="282" rx="60" ry="16" fill={ac} opacity="0.08" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-6;0,0" dur="0.9s" repeatCount="indefinite" />
          <ellipse cx="148" cy="242" rx="42" ry="28" fill="#ffd4a3" transform="rotate(-8,148,242)" />
          <circle cx="132" cy="208" r="26" fill="#ffd4a3" />
          <polygon points="114,194 108,164 128,187" fill="#ffd4a3" />
          <polygon points="150,190 158,162 140,187" fill="#ffd4a3" />
          <polygon points="114,194 110,170 126,187" fill="#ffb6c1" />
          <polygon points="150,190 155,168 142,187" fill="#ffb6c1" />
          <circle cx="124" cy="206" r="3.5" fill="#222" />
          <circle cx="123" cy="205" r="1.3" fill="white" />
          <circle cx="142" cy="204" r="3.5" fill="#222" />
          <circle cx="141" cy="203" r="1.3" fill="white" />
          <ellipse cx="133" cy="213" rx="3" ry="2" fill="#ffb6c1" />
          <path d="M129,216 Q133,220 137,216" stroke="#333" strokeWidth="1.3" fill="none" />
        </g>
        <circle cx="198" cy="225" r="7" fill={ac} opacity="0.3">
          <animate attributeName="cx" values="198;190;198;206;198" dur="1.4s" repeatCount="indefinite" />
          <animate attributeName="cy" values="225;216;225;230;225" dur="1.4s" repeatCount="indefinite" />
        </circle>
      </g>
    ),
    (ac) => (
      <g>
        <ellipse cx="150" cy="258" rx="52" ry="38" fill="#c8a882" />
        <circle cx="173" cy="228" r="23" fill="#c8a882" />
        <polygon points="158,214 154,188 170,208" fill="#c8a882" />
        <polygon points="188,212 194,186 178,208" fill="#c8a882" />
        <polygon points="158,214 155,192 168,208" fill="#ffb6c1" />
        <polygon points="188,212 192,190 180,208" fill="#ffb6c1" />
        <path d="M164,227 Q168,225 172,227" stroke="#333" strokeWidth="1.8" fill="none" />
        <path d="M178,225 Q182,223 186,225" stroke="#333" strokeWidth="1.8" fill="none" />
        <ellipse cx="175" cy="234" rx="3" ry="2" fill="#ffb6c1" />
        <path d="M122,244 Q104,234 112,262" stroke="#c8a882" strokeWidth="7" fill="none" strokeLinecap="round" />
        <g opacity="0.5">
          <text x="198" y="212" fontSize="13" fill={ac} fontFamily="serif">z
            <animate attributeName="y" values="212;197;182" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite" />
          </text>
          <text x="208" y="202" fontSize="10" fill={ac} fontFamily="serif">z
            <animate attributeName="y" values="202;187;172" dur="2.2s" repeatCount="indefinite" begin="0.6s" />
            <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite" begin="0.6s" />
          </text>
        </g>
      </g>
    ),
    (ac) => (
      <g>
        <ellipse cx="148" cy="282" rx="58" ry="16" fill={ac} opacity="0.08" />
        <ellipse cx="138" cy="248" rx="38" ry="32" fill="white" />
        <circle cx="138" cy="200" r="28" fill="white" />
        <polygon points="117,186 112,156 131,179" fill="white" />
        <polygon points="156,183 163,155 146,179" fill="white" />
        <polygon points="117,186 114,162 129,179" fill="#ffb6c1" />
        <polygon points="156,183 161,160 148,179" fill="#ffb6c1" />
        <circle cx="128" cy="197" r="3.5" fill="#4169e1" />
        <circle cx="127" cy="196" r="1.3" fill="white" />
        <circle cx="148" cy="195" r="3.5" fill="#4169e1" />
        <circle cx="147" cy="194" r="1.3" fill="white" />
        <ellipse cx="138" cy="205" rx="3" ry="2" fill="#ffb6c1" />
        <circle cx="192" cy="265" r="16" fill={ac} opacity="0.6" />
        <circle cx="192" cy="265" r="10" fill={ac} opacity="0.4" />
        <circle cx="192" cy="265" r="5" fill={ac} opacity="0.25" />
        <path d="M158,260 Q174,254 183,258" stroke={ac} strokeWidth="1.5" fill="none" opacity="0.7">
          <animate attributeName="d" values="M158,260 Q174,254 183,258;M158,255 Q174,260 183,258;M158,260 Q174,254 183,258" dur="1.2s" repeatCount="indefinite" />
        </path>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0;4,-2;0,0;-2,1;0,0" dur="0.7s" repeatCount="indefinite" />
          <ellipse cx="163" cy="260" rx="7" ry="4.5" fill="white" transform="rotate(-18,163,260)" />
        </g>
      </g>
    ),
    (ac) => (
      <g>
        <ellipse cx="152" cy="282" rx="65" ry="16" fill={ac} opacity="0.08" />
        <ellipse cx="168" cy="252" rx="32" ry="22" fill="#484848" transform="rotate(12,168,252)" />
        <ellipse cx="122" cy="262" rx="18" ry="13" fill="#484848" transform="rotate(-28,122,262)" />
        <circle cx="102" cy="234" r="23" fill="#484848" />
        <polygon points="84,220 79,192 97,215" fill="#484848" />
        <polygon points="117,216 123,188 107,214" fill="#484848" />
        <polygon points="84,220 81,196 95,215" fill="#ffb6c1" />
        <polygon points="117,216 121,193 109,214" fill="#ffb6c1" />
        <ellipse cx="94" cy="232" rx="3.5" ry="4.5" fill="#7fff00" />
        <circle cx="93" cy="232" r="1.8" fill="#222" />
        <ellipse cx="110" cy="230" rx="3.5" ry="4.5" fill="#7fff00" />
        <circle cx="109" cy="230" r="1.8" fill="#222" />
        <ellipse cx="102" cy="240" rx="2.5" ry="1.8" fill="#ffb6c1" />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0,198,258;-6,198,258;0,198,258;4,198,258;0,198,258" dur="1.8s" repeatCount="indefinite" />
          <path d="M198,255 Q226,242 230,260" stroke="#484848" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        </g>
      </g>
    ),
    (ac) => (
      <g>
        <ellipse cx="150" cy="288" rx="55" ry="16" fill={ac} opacity="0.08" />
        <rect x="122" y="225" rx="23" ry="23" width="56" height="50" fill="#b0b0b0" />
        <circle cx="150" cy="206" r="30" fill="#b0b0b0" />
        <polygon points="130,189 123,157 145,182" fill="#b0b0b0" />
        <polygon points="170,189 177,157 155,182" fill="#b0b0b0" />
        <polygon points="130,189 125,163 142,182" fill="#ffb6c1" />
        <polygon points="170,189 175,163 158,182" fill="#ffb6c1" />
        <ellipse cx="141" cy="203" rx="4.5" ry="5.5" fill="#222">
          <animate attributeName="ry" values="5.5;5.5;0.8;5.5;5.5" dur="4.5s" repeatCount="indefinite" begin={`${index*0.6}s`} />
        </ellipse>
        <ellipse cx="159" cy="203" rx="4.5" ry="5.5" fill="#222">
          <animate attributeName="ry" values="5.5;5.5;0.8;5.5;5.5" dur="4.5s" repeatCount="indefinite" begin={`${index*0.6}s`} />
        </ellipse>
        <ellipse cx="150" cy="212" rx="3.5" ry="2.5" fill="#ffb6c1" />
        <path d="M146,216 Q150,220 154,216" stroke="#444" strokeWidth="1.3" fill="none" />
        <rect x="127" y="272" rx="4" ry="4" width="11" height="20" fill="#b0b0b0" />
        <rect x="162" y="272" rx="4" ry="4" width="11" height="20" fill="#b0b0b0" />
        <path d="M176,248 Q205,236 198,262" stroke="#b0b0b0" strokeWidth="6" fill="none" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0,176,248;16,176,248;0,176,248" dur="2s" repeatCount="indefinite" />
        </path>
      </g>
    ),
  ];
  return (
    <svg viewBox="0 0 300 340" style={{ width: "100%", maxWidth: 240, display: "block" }}>
      {scenes[index % scenes.length](accent)}
    </svg>
  );
};

const generateVideos = (startId, count) => {
  const items = [];
  for (let i = 0; i < count; i++) {
    const p = PALETTES[(startId + i) % PALETTES.length];
    items.push({ id: startId + i, ...p });
  }
  return items;
};

/* 
  Logo: "Necoo" where the two o's seamlessly form an ∞.
  Drawn as an SVG so the oo-infinity is optically matched 
  to the weight / baseline / size of the surrounding letters.
*/
const NecooLogo = () => (
  <svg width="90" height="26" viewBox="0 0 90 26" style={{ display: "block" }}>
    <text
      x="0" y="20"
      fill="white"
      fontFamily="'Trebuchet MS', 'Avenir', 'Helvetica Neue', sans-serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="-0.3"
    >
      Nec
    </text>
    <path
      d="
        M 49,14.5
        C 49,11.8  51.2,9.8  54,9.8
        C 56.8,9.8  59,11.8  59,14.5
        C 59,17.2  56.8,19.2  54,19.2
        C 51.2,19.2  49,17.2  49,14.5
        Z
        M 49,14.5
        C 49,17.2  46.8,19.2  44,19.2
        C 41.2,19.2  39,17.2  39,14.5
        C 39,11.8  41.2,9.8  44,9.8
        C 46.8,9.8  49,11.8  49,14.5
        Z
      "
      fill="none"
      stroke="white"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Necoo() {
  const [videos, setVideos] = useState(() => generateVideos(0, 12));
  const sentinelRef = useRef(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVideos((prev) => [...prev, ...generateVideos(prev.length, 8)]);
        }
      },
      { rootMargin: "600px" }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{
      width: "100%",
      minHeight: "100vh",
      background: "#000",
      fontFamily: "'Trebuchet MS', 'Avenir', sans-serif",
    }}>
      <style>{`
        @keyframes f0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes f1 { 0%,100%{transform:translateY(0) translateX(0)} 50%{transform:translateY(-10px) translateX(5px)} }
        @keyframes f2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-22px)} }
        ::-webkit-scrollbar{display:none}
        html{scrollbar-width:none}
      `}</style>

      {/* Fixed logo */}
      <div style={{
        position: "fixed",
        top: 0, left: 0, right: 0, zIndex: 100,
        padding: "14px 0 20px",
        background: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}>
        <NecooLogo />
      </div>

      {/* Seamless feed */}
      {videos.map((video, i) => {
        const nextBg = videos[i + 1]?.bg || video.bg;
        return (
          <div
            key={video.id}
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "48px 0",
              background: `linear-gradient(180deg, ${video.bg} 0%, ${video.bg} 70%, ${nextBg} 100%)`,
              overflow: "hidden",
            }}
          >
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: `radial-gradient(ellipse at 50% 50%, ${video.accent}06 0%, transparent 70%)`,
            }} />
            {[0,1,2].map(j => (
              <div key={j} style={{
                position: "absolute",
                width: 2 + j * 2, height: 2 + j * 2,
                borderRadius: "50%",
                background: video.accent,
                opacity: 0.06 + j * 0.02,
                left: `${18 + j * 28}%`,
                top: `${25 + j * 18}%`,
                animation: `f${j} ${3 + j * 1.5}s ease-in-out infinite`,
                animationDelay: `${j * 0.3 + i * 0.15}s`,
                pointerEvents: "none",
              }} />
            ))}
            <CatScene index={i} accent={video.accent} />
          </div>
        );
      })}

      <div ref={sentinelRef} style={{ height: 1 }} />
    </div>
  );
}
