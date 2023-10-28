import { pathToFileURL } from 'node:url';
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

export function report(devices) {
  const roles = new Map();
  const withoutRestore = [];
  for (const device of validate(devices)) {
    const group = roles.get(device.role) || [];
    group.push(device.id);
    roles.set(device.role, group);
    if (!device.restore) withoutRestore.push(device.id);
  }
  return { roles: Object.fromEntries(roles), withoutRestore };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const path = process.argv[2];
  console.log(JSON.stringify(report(JSON.parse(readFileSync(path, 'utf8'))), null, 2));
}
