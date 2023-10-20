import { readFileSync } from 'node:fs';

export function validate(devices) {
  if (!Array.isArray(devices)) throw new TypeError('Expected an array of devices');
  const seen = new Set();
  for (const device of devices) {
    if (!device?.id || !device.role || seen.has(device.id)) throw new Error('Missing or repeated device identifier or role');
    seen.add(device.id);
  }
  return devices;
}

