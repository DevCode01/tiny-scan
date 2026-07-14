#!/usr/bin/env node
/**
 * $name - $DESC
 */

const args = process.argv.slice(2);

console.log(`$NAME v0.1.0`);
console.log(`$DESC`);

if (args.length > 0) {
  console.log(`Processing: ${args.join(' ')}`);
} else {
  console.log(`Usage: node index.js [input]`);
}

// TODO: implement core logic
