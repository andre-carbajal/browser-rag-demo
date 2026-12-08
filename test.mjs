import assert from 'node:assert/strict';
import { rank } from './retrieval.mjs';
const docs = [{id:'a'},{id:'b'},{id:'c'}];
assert.deepEqual(rank([1,0], [[0,1],[1,0],[.5,.5]], docs, 2).map(d => d.id), ['b','c']);
assert.throws(() => rank([1,0], [[1]], [{id:'a'}]), /dimensions/);
console.log('retrieval tests passed');
