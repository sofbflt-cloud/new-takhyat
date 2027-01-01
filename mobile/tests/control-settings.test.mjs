import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTROL_KEYS,
  DEFAULT_CONTROL_SETTINGS,
  STORAGE_KEY,
  clamp,
  normalizeControlSettings,
  readControlSettings,
  writeControlSettings
} from '../extensions/control-settings.mjs';

test('control keys include the steering wheel and supported driving buttons', () => {
  assert.deepEqual(CONTROL_KEYS, ['whl', 'gas', 'brk', 'hrn', 'lgt', 'hnd', 'tun']);
});

test('clamp bounds finite values and handles invalid values safely', () => {
  assert.equal(clamp(2, 0, 1), 1);
  assert.equal(clamp(-1, 0, 1), 0);
  assert.equal(clamp(0.4, 0, 1), 0.4);
  assert.equal(clamp(Number.NaN, 0.75, 1.4), 0.75);
});

test('normalization provides safe defaults for missing and malformed settings', () => {
  assert.deepEqual(normalizeControlSettings(), {
    scale: DEFAULT_CONTROL_SETTINGS.scale,
    opacity: DEFAULT_CONTROL_SETTINGS.opacity,
    positions: {}
  });
  assert.deepEqual(normalizeControlSettings(null), normalizeControlSettings());
  assert.deepEqual(normalizeControlSettings('not-json-object'), normalizeControlSettings());
});

test('normalization clamps scale and opacity to supported bounds', () => {
  const value = normalizeControlSettings({ scale: 9, opacity: 0.1 });
  assert.equal(value.scale, 1.4);
  assert.equal(value.opacity, 0.45);
});

test('only known controls are restored and positions are bounded', () => {
  const value = normalizeControlSettings({
    positions: {
      gas: { x: 9000, y: -9000 },
      whl: { x: '12.5', y: '24' },
      unknown: { x: 50, y: 50 },
      brk: 'invalid'
    }
  });
  assert.deepEqual(value.positions, {
    whl: { x: 12.5, y: 24 },
    gas: { x: 2400, y: -1600 }
  });
});

test('storage helpers round-trip normalized settings', () => {
  const state = new Map();
  const storage = {
    getItem: key => state.get(key) ?? null,
    setItem: (key, value) => state.set(key, value)
  };
  const value = { scale: 1.25, opacity: 0.8, positions: { gas: { x: 45, y: -20 } } };

  assert.equal(writeControlSettings(storage, value), true);
  assert.deepEqual(readControlSettings(storage), normalizeControlSettings(value));
  assert.equal(STORAGE_KEY, 'tekhyat.mobile.controls.v1');
});

test('storage failures fall back safely instead of throwing', () => {
  const brokenStorage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('quota'); }
  };
  assert.deepEqual(readControlSettings(brokenStorage), normalizeControlSettings());
  assert.equal(writeControlSettings(brokenStorage, {}), false);
});
