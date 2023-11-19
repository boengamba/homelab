import assert from 'node:assert/strict';
import { report } from './tool.mjs';
const marked = report([{ id: 'one', role: 'restore', restore: 'run book' }, { id: 'two', role: 'restore' }]);
assert.deepEqual(marked.roles.restore, ['one', 'two']);
assert.deepEqual(marked.withoutRestore, ['two']);
