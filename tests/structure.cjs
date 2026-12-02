const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('landing.js','utf8'),docs=fs.readFileSync('components.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'Duplicate IDs');
for(const m of js.matchAll(/\$\('#([^']+)'\)/g))assert(ids.includes(m[1]),'Missing target '+m[1]);
for(const m of html.matchAll(/href="(\.\/[^"#]+)(?:#[^"]*)?"/g))assert(fs.existsSync(m[1]),'Missing link '+m[1]);
assert(docs.includes('href="./index.html"'));
assert(html.includes('id="token-lab"'));console.log('Static structure checks passed');
