#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { decodeInBase, computeP0FromPoints } = require('./solver');

function usage() {
  console.error('Usage: node src/index.js <input.json>');
  process.exit(1);
}

if (process.argv.length < 3) usage();

const file = process.argv[2];
let raw;
try {
  raw = fs.readFileSync(file, 'utf8');
} catch (e) {
  console.error('Failed to read file', file);
  process.exit(2);
}

let j;
try {
  j = JSON.parse(raw);
} catch (e) {
  console.error('Invalid JSON input');
  process.exit(3);
}

const keysObj = j['keys'];
if (!keysObj || !keysObj.k) {
  console.error('JSON must contain keys.k (the value k)');
  process.exit(4);
}
const k = Number(keysObj.k);

const points = [];
// iterate over sorted keys that are numeric strings excluding "keys"
for (const key of Object.keys(j).filter(k=>k!=='keys').sort((a,b)=>Number(a)-Number(b))) {
  const item = j[key];
  if (!item || !item.base || !item.value) continue;
  const x = BigInt(key);
  const y = decodeInBase(item.value, Number(item.base));
  points.push({x, y});
}

if (points.length < k) {
  console.error(`Not enough points: need k=${k} points, but found ${points.length}`);
  process.exit(5);
}

// use the first k points
const used = points.slice(0,k);
console.log('Using points:');
for (const p of used) {
  console.log(`x=${p.x.toString()}  y=${p.y.toString()}`);
}

const res = computeP0FromPoints(used);
console.log('\nSecret C = P(0) =', res.toString());
