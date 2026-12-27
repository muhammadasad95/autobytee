/**
 * Drawn examples for the AI studio section. They are original drawings with
 * made-up words, not results from the studio, and every one carries the small
 * label "Drawn example" where it is shown.
 */
const ink = "#17120e";

export function DishPoster({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Drawn example: a poster for a restaurant lunch plate">
      <rect width="200" height="200" fill="#ffe3c2" />
      <circle cx="100" cy="98" r="64" fill="#ffb27a" opacity="0.5" />
      <ellipse cx="100" cy="124" rx="62" ry="16" fill="#17120e" opacity="0.12" />
      <ellipse cx="100" cy="112" rx="58" ry="22" fill="#fffaf2" />
      <ellipse cx="100" cy="108" rx="44" ry="15" fill="#e9b866" />
      <circle cx="84" cy="102" r="9" fill="#d9421a" /><circle cx="108" cy="98" r="8" fill="#2f6f68" />
      <circle cx="122" cy="108" r="7" fill="#7bb7a6" /><circle cx="96" cy="112" r="6" fill="#fff6e0" />
      <path d="M84 78c-6-8 6-12 0-20M104 74c-6-8 6-12 0-20M122 78c-6-8 6-12 0-20" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <rect x="22" y="150" width="156" height="30" rx="8" fill={ink} />
      <text x="100" y="170" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fffcf8" fontFamily="system-ui,sans-serif">New lunch plate</text>
    </svg>
  );
}

export function SalonCard({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Drawn example: an offer card for a hair salon">
      <rect width="200" height="200" fill="#f6e4ec" />
      <circle cx="152" cy="52" r="34" fill="#f3b8cf" />
      <path d="M126 70c8-34 38-34 48-4-10-10-30-10-48 4Z" fill="#9a4568" />
      <path d="M62 54l36 52M98 54L62 106" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <circle cx="58" cy="116" r="12" fill="none" stroke={ink} strokeWidth="5" />
      <circle cx="102" cy="116" r="12" fill="none" stroke={ink} strokeWidth="5" />
      <rect x="20" y="140" width="160" height="42" rx="10" fill="#fff" />
      <text x="100" y="158" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ink} fontFamily="system-ui,sans-serif">Bring a friend,</text>
      <text x="100" y="174" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#9a4568" fontFamily="system-ui,sans-serif">you both get a treatment</text>
    </svg>
  );
}

export function VideoFrame({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Drawn example: a frame from a short video of a dress, with a play button">
      <rect width="200" height="200" fill="#dbe8f5" />
      <path d="M0 150h200v50H0z" fill="#b5cfe6" />
      <path d="M86 34c3 8 8 10 14 10s11-2 14-10l8 6-4 16 7 5c-6 10-9 22-9 38l14 36H60l14-36c0-16-3-28-9-38l7-5-4-16 8-6Z" fill="#d9421a" />
      <path d="M92 40c2 6 5 8 8 8s6-2 8-8" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      <circle cx="100" cy="100" r="26" fill="#fff" opacity="0.92" />
      <path d="M93 86l24 14-24 14Z" fill={ink} />
      <rect x="18" y="166" width="164" height="7" rx="3.5" fill="#fff" opacity="0.7" />
      <rect x="18" y="166" width="104" height="7" rx="3.5" fill="#ff6a3d" />
      <circle cx="122" cy="169.5" r="6.5" fill="#fff" stroke="#ff6a3d" strokeWidth="2.5" />
      <text x="182" y="188" textAnchor="end" fontSize="11" fontWeight="600" fill={ink} fontFamily="system-ui,sans-serif">0:04 / 0:06</text>
    </svg>
  );
}

export function VoiceWave({ className = "" }: { className?: string }) {
  const h = [14, 30, 50, 22, 62, 40, 74, 34, 56, 20, 46, 66, 28, 52, 18, 36, 24];
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Drawn example: a voice wave reading the line Fresh bread, every morning">
      <rect width="200" height="200" fill="#e6f0e3" />
      <circle cx="40" cy="46" r="16" fill="#2f6f68" />
      <rect x="35" y="36" width="10" height="16" rx="5" fill="#fff" />
      <path d="M31 50a9 9 0 0018 0M40 59v5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      {h.map((v, i) => (
        <rect key={i} x={20 + i * 10} y={110 - v / 2} width="6" height={v} rx="3" fill={i < 10 ? "#2f6f68" : "#9cc2b4"} />
      ))}
      <rect x="20" y="152" width="160" height="30" rx="8" fill="#fff" />
      <text x="100" y="171" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ink} fontFamily="system-ui,sans-serif">“Fresh bread, every morning.”</text>
    </svg>
  );
}

export function ConsentStep({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Drawn example: a step where you record that the voice is your own and agree to its use">
      <rect width="200" height="200" fill="#efe6f7" />
      <rect x="20" y="22" width="160" height="54" rx="10" fill="#fff" />
      <circle cx="46" cy="49" r="11" fill="#d9421a" />
      <circle cx="46" cy="49" r="4.5" fill="#fff" />
      <path d="M68 49h8M82 41v16M90 36v26M98 44v10M106 38v22M114 46v6M122 41v16M130 47v4" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
      <text x="150" y="53" fontSize="11" fontWeight="600" fill={ink} fontFamily="system-ui,sans-serif">0:12</text>
      <rect x="20" y="88" width="160" height="50" rx="10" fill="#fff" />
      <rect x="32" y="102" width="22" height="22" rx="6" fill="#2f6f68" />
      <path d="M37 113l5 5 8-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="62" y="110" fontSize="11" fontWeight="700" fill={ink} fontFamily="system-ui,sans-serif">This is my own voice.</text>
      <text x="62" y="126" fontSize="11" fontWeight="500" fill={ink} fontFamily="system-ui,sans-serif">I agree to its use.</text>
      <rect x="20" y="152" width="160" height="30" rx="15" fill={ink} />
      <text x="100" y="172" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fffcf8" fontFamily="system-ui,sans-serif">Save my voice</text>
    </svg>
  );
}
