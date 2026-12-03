import { browser } from '$app/env'

const PREFS_KEY = 'prefs'

export const ui = $state({ darkTheme: false, modalOpen: false })

/**
 * Sync state with the theme already applied by the inline script in app.html,
 * which reads the saved preference (or the OS setting) before first paint.
 */
export const initTheme = () => {
  if (browser) ui.darkTheme = document.documentElement.classList.contains('dark')
}

export const toggleTheme = () => {
  ui.darkTheme = !ui.darkTheme
  if (!browser) return
  document.documentElement.classList.toggle('dark', ui.darkTheme)
  localStorage.setItem(PREFS_KEY, JSON.stringify({ darkTheme: ui.darkTheme }))
}
