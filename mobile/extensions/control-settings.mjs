export const STORAGE_KEY = 'tekhyat.mobile.controls.v1';

export const CONTROL_KEYS = Object.freeze([
  'whl',
  'gas',
  'brk',
  'hrn',
  'lgt',
  'hnd',
  'tun'
]);

export const DEFAULT_CONTROL_SETTINGS = Object.freeze({
  scale: 1,
  opacity: 1,
  positions: Object.freeze({})
});

export function clamp(value, minimum, maximum) {
  const number = Number(value);
  if (!Number.isFinite(number)) return minimum;
  return Math.max(minimum, Math.min(maximum, number));
}

function readNumber(value, fallback) {
  if (value === null || value === undefined || value === '') return fallback;
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

export function normalizeControlSettings(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value)
    ? value
    : {};

  const positions = {};
  const rawPositions = source.positions && typeof source.positions === 'object' &&
    !Array.isArray(source.positions)
    ? source.positions
    : {};

  for (const key of CONTROL_KEYS) {
    const raw = rawPositions[key];
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;

    const x = readNumber(raw.x, 0);
    const y = readNumber(raw.y, 0);
    positions[key] = {
      x: clamp(x, -2400, 2400),
      y: clamp(y, -1600, 1600)
    };
  }

  return {
    scale: clamp(readNumber(source.scale, DEFAULT_CONTROL_SETTINGS.scale), 0.75, 1.4),
    opacity: clamp(readNumber(source.opacity, DEFAULT_CONTROL_SETTINGS.opacity), 0.45, 1),
    positions
  };
}

export function readControlSettings(storage, key = STORAGE_KEY) {
  try {
    const raw = storage?.getItem?.(key);
    return normalizeControlSettings(raw ? JSON.parse(raw) : {});
  } catch {
    return normalizeControlSettings();
  }
}

export function writeControlSettings(storage, settings, key = STORAGE_KEY) {
  const safe = normalizeControlSettings(settings);
  try {
    storage?.setItem?.(key, JSON.stringify(safe));
    return true;
  } catch {
    return false;
  }
}
