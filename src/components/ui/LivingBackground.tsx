/**
 * Real, people-free ambient background for auth/onboarding screens — slow
 * ocean waves (Pexels, free license, "Slow Motion Shot of Waves Crashing on
 * the Beach" by Dexter George,
 * https://www.pexels.com/video/slow-motion-shot-of-waves-crashing-on-the-beach-4181931/,
 * re-encoded to public/video/auth-bg.mp4 for size). Re-cut as a 12s
 * forward+reverse "boomerang" (ffmpeg reverse+concat) so the loop point is
 * exact — no jump cut when it restarts. Same "real footage, not
 * code-generated" rule as the Hero background. The video is left clearly
 * visible (just softly blurred, not washed out) — readability for the form
 * on top comes from the form sitting on its own card (see AuthCard).
 * scale-110 compensates for the blur filter softening the edges.
 */

export function LivingBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-cream">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/video/auth-bg-poster.jpg"
        className="h-full w-full scale-110 object-cover blur-md"
      >
        <source src="/video/auth-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-ink/10" />
    </div>
  );
}
