const STORAGE_KEY = 'mandal-app-sessions-v2';
const LEGACY_KEYS = ['mandal-app-sessions', 'frequency-field-sessions'];

export function loadSessions() {
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    if (current) return normalize(JSON.parse(current));

    for (const key of LEGACY_KEYS) {
      const legacy = localStorage.getItem(key);
      if (!legacy) continue;
      const migrated = normalize(JSON.parse(legacy));
      saveSessions(migrated);
      return migrated;
    }
  } catch (error) {
    console.warn('Stratum session data could not be read:', error);
  }
  return [];
}

export function saveSessions(sessions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    return true;
  } catch (error) {
    console.warn('Stratum session data could not be saved:', error);
    return false;
  }
}

export function clearSessions() {
  localStorage.removeItem(STORAGE_KEY);
}

function normalize(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => item && typeof item === 'object').map((item) => ({
    id: item.id || crypto.randomUUID(),
    startTime: Number(item.startTime || item.timestamp || Date.now()),
    endTime: Number(item.endTime || item.timestamp || Date.now()),
    duration: Number(item.duration || 0),
    samples: Array.isArray(item.samples) ? item.samples : [],
    mandala: item.mandala && typeof item.mandala === 'object' ? item.mandala : null
  }));
}

export { STORAGE_KEY };
