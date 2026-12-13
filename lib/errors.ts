/** Turn Supabase / fetch failures into a short line for the UI. */
export function friendlyDataError(message: string) {
  const lower = message.toLowerCase()
  if (message.includes('<!DOCTYPE') || message.includes('<html')) {
    if (lower.includes('526') || lower.includes('invalid ssl')) {
      return 'Supabase could not connect (SSL / hibernation error). If the dashboard already shows Healthy, hard-refresh this page (Cmd+Shift+R). Otherwise open the project in Supabase, wait until it is active, then try again.'
    }
    return 'The database returned an error page instead of cafe data. Check that your Supabase project is awake and that NEXT_PUBLIC_SUPABASE_URL in .env.local matches it.'
  }
  if (lower.includes('fetch failed') || lower.includes('enotfound')) {
    return 'Could not reach Supabase. Check your internet connection and NEXT_PUBLIC_SUPABASE_URL in .env.local.'
  }
  if (message.length > 280) {
    return `${message.slice(0, 280)}…`
  }
  return message
}