import assert from 'node:assert/strict';
import { validate, report } from './tool.mjs';

assert.deepEqual(report([{ id: 'spare', role: 'test' }]).withoutRestore, ['spare']);
assert.throws(() => validate([{ id: 'a', role: 'test' }, { id: 'a', role: 'test' }]));
