/**
 * AdZone — a reserved, disabled-by-default surface for future sponsor /
 * banner ads.
 *
 * AscendMe's brand is honest and uncluttered by design (docs/DECISIONS.md).
 * There are no ads today. This component exists so that flipping ads on later
 * is a single env flag — not a layout surgery. Until then it renders nothing
 * and ships zero markup to the visitor.
 *
 * To enable: set NEXT_PUBLIC_ADS_ENABLED="true" in .env.local and add the
 * sponsor/ad config (a separate data file). Keep the guard here the gate so
 * the no-clutter default can never be bypassed by a stray config.
 */
export default function AdZone() {
  const enabled = process.env.NEXT_PUBLIC_ADS_ENABLED === "true";
  if (!enabled) return null;

  // When enabled, render the sponsor/banner unit here from a data source.
  // Intentionally empty until ads actually exist — no "your ad here" teasers,
  // no placeholder banners. Honest: either a real ad or nothing.
  return null;
}
