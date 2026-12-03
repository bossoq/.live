import { browser } from '$app/env'

const PREFS_KEY = 'prefs'

export const ui = $state({ darkTheme: false, modalOpen: false })

/** Restore the saved theme, falling back to the OS preference. Call once on mount. */
export const initTheme = () => {
  if (!browser) return
  try {
    const prefs: unknown = JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}')
    if (prefs && typeof prefs === 'object' && 'darkTheme' in prefs) {
      ui.darkTheme = prefs.darkTheme === true
      return
    }
  } catch {
    // Ignore corrupt prefs and fall back to the OS preference.
  }
  ui.darkTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const toggleTheme = () => {
  ui.darkTheme = !ui.darkTheme
  if (browser) localStorage.setItem(PREFS_KEY, JSON.stringify({ darkTheme: ui.darkTheme }))
}
