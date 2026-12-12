/**
 * Safe localStorage helpers with JSON parse recovery.
 * Corrupted data is cleared rather than crashing the UI.
 */
export function readJSON(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeKey(key) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}

export function readSessionJSON(key, fallback = null) {
  try {
    const raw = window.sessionStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    try {
      window.sessionStorage.removeItem(key)
    } catch {
      /* ignore */
    }
    return fallback
  }
}

export function writeSessionJSON(key, value) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeSessionKey(key) {
  try {
    window.sessionStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}
