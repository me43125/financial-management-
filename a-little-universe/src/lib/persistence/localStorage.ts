export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota or private mode: ignore
  }
}

export function removeJSON(key: string): void {
  localStorage.removeItem(key);
}

export function clearAll(prefix: string): void {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) keys.push(key);
  }
  keys.forEach((key) => localStorage.removeItem(key));
}

export function exportAll(prefix: string = "alittleuniverse:"): Record<string, string> {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      data[key] = localStorage.getItem(key) as string;
    }
  }
  return data;
}

export function importAll(data: Record<string, string>, prefix: string = "alittleuniverse:"): void {
  Object.entries(data).forEach(([key, value]) => {
    if (key.startsWith(prefix)) {
      try {
        JSON.parse(value);
        localStorage.setItem(key, value);
      } catch {
        // skip invalid JSON
      }
    }
  });
}
