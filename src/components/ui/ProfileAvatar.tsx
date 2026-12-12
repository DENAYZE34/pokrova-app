import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
  name: string;
  seed: string;
  photoUrl?: string | null;
  className?: string;
}

// Each variant is a linen base (the site's own cream ramp) paired with one
// embroidery thread color from the real palette — never an invented hue.
const VARIANTS = [
  { base: "#f3ecdf", baseDeep: "#e6dccb", thread: "#7b2335", threadDeep: "#5e1626" },
  { base: "#efe9db", baseDeep: "#e2d8c3", thread: "#6f7d5e", threadDeep: "#556147" },
  { base: "#f4ede1", baseDeep: "#e8dcc8", thread: "#b08d57", threadDeep: "#8a6c3e" },
  { base: "#f0e8da", baseDeep: "#e4d9c2", thread: "#5e1626", threadDeep: "#3f0e19" },
];

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Shows the user's own uploaded photo when there is one (profile.photoUrl,
 * set by StepPhoto during onboarding) — real photos always win. Only when
 * none exists yet does this fall back to a built-in-code visual: no image
 * generation tool is available in this environment, and fabricating fake
 * photographs of real-looking people for dating profiles would be worse
 * than an honest illustrated placeholder. The card's one "rich" element
 * (per unslop: quiet chrome, one bright moment) is a rushnyk-style cross
 * stitch border in a real embroidery thread color, on a woven linen base —
 * the site's actual signature motif, not a generic gradient rectangle. The
 * same border frames a real photo too, so the motif reads consistently
 * whether or not the person has uploaded one yet.
 */
export function ProfileAvatar({ name, seed, photoUrl, className }: ProfileAvatarProps) {
  const variant = VARIANTS[hashSeed(seed) % VARIANTS.length];
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  const uid = seed.replace(/[^a-zA-Z0-9]/g, "");
  const weaveId = `weave-${uid}`;
  const stitchId = `stitch-${uid}`;

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ backgroundColor: variant.base }}
    >
      {photoUrl ? (
        // Portraits put the face in the upper third: anchor crops there so a
        // wide or round frame never cuts the face off.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoUrl} alt={name} className="absolute inset-0 h-full w-full object-cover object-[50%_22%]" />
      ) : null}

      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          {/* Subtle woven-linen cross-hatch, almost invisible — texture, not pattern. */}
          <pattern id={weaveId} width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M0 0 L6 6 M6 0 L0 6" stroke={variant.baseDeep} strokeWidth="0.6" opacity="0.5" />
          </pattern>
          {/* Cross-stitch vine: a diamond chain in the thread color, the card's signature. */}
          <pattern id={stitchId} width="28" height="28" patternUnits="userSpaceOnUse">
            <polygon points="7,18 11,22 7,26 3,22" fill={variant.thread} />
            <polygon points="21,2 25,6 21,10 17,6" fill={variant.thread} />
            <path
              d="M7 18 L21 10 M7 26 L21 18"
              stroke={variant.threadDeep}
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </pattern>
        </defs>
        {/* A real photo is shown clean, edge to edge; the stitch frame dresses only the placeholder. */}
        {photoUrl ? null : (
          <>
            <rect width="100%" height="100%" fill={`url(#${weaveId})`} />
            <rect width="100%" height="22" fill={`url(#${stitchId})`} />
            <rect width="100%" height="22" y="calc(100% - 22px)" fill={`url(#${stitchId})`} />
          </>
        )}
      </svg>

      {photoUrl ? null : (
        // Embroidered monogram patch — a deliberate small moment, not a giant watermark letter.
        <div
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed"
          style={{ borderColor: variant.thread, backgroundColor: variant.base }}
        >
          <span className="font-display text-lg" style={{ color: variant.threadDeep }}>
            {initial}
          </span>
        </div>
      )}
    </div>
  );
}
