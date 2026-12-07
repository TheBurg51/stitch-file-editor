// Syntax-checks every inline script block in index.html. Run after any edit: node tools/check.cjs
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let bad = 0;
blocks.forEach((src, i) => { try { new Function(src); } catch (e) { bad++; console.error(`Block ${i + 1}: ${e.message}`); } });
console.log(bad ? `${bad} block(s) failed` : `All ${blocks.length} script blocks parse`);
process.exit(bad ? 1 : 0);
