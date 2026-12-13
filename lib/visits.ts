export const VISIT_COOLDOWN_MS = 24 * 60 * 60 * 1000

/** One logged visit advances one growth stage, up to 5 (full bloom). */
export function growthStage(visits: number) {
  if (visits <= 0) return 0
  return Math.min(5, visits)
}

export function nextVisitAt(lastVisitedAt: string | null) {
  if (!lastVisitedAt) return null
  return new Date(new Date(lastVisitedAt).getTime() + VISIT_COOLDOWN_MS)
}

export function canCheckIn(lastVisitedAt: string | null, now = Date.now()) {
  const next = nextVisitAt(lastVisitedAt)
  if (!next) return true
  return next.getTime() <= now
}

export function hoursUntilCheckIn(lastVisitedAt: string | null, now = Date.now()) {
  const next = nextVisitAt(lastVisitedAt)
  if (!next) return 0
  const remaining = next.getTime() - now
  if (remaining <= 0) return 0
  return Math.max(1, Math.ceil(remaining / (60 * 60 * 1000)))
}
