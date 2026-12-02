const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('landing.js','utf8'),docs=fs.readFileSync('components.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'Duplicate IDs');
for(const m of js.matchAll(/\$\('#([^']+)'\)/g))assert(ids.includes(m[1]),'Missing target '+m[1]);
for(const m of html.matchAll(/href="(\.\/[^"#]+)(?:#[^"]*)?"/g))assert(fs.existsSync(m[1]),'Missing link '+m[1]);
assert(docs.includes('href="./index.html"'));
assert(html.includes('id="token-lab"'));assert(html.includes('class="hero-brand-mark" href="./brand/nucleus-mark.svg"'),'Hero must use vector mark');assert(!html.includes('fill="#FFF8F4"'),'Avoid opaque hero logo badge');for(const file of ['brand/nucleus-mark.png','brand/nucleus-mark.svg','brand/nucleus-wordmark.png','brand.css'])assert(fs.existsSync(file),'Missing brand asset '+file);for(const page of [html,docs]){assert(page.includes('rel="icon" type="image/png" href="./brand/nucleus-mark.png"'),'Missing Nucleus favicon');assert(page.includes('data-nucleus-logo="wordmark"'),'Missing original wordmark')}assert(html.includes('id="nucleus-hero-critical"'),'Hero layout and motion must be bundled with markup');assert(html.includes('landing.css?v=hero-motion-10')&&html.includes('landing.js?v=hero-motion-10'),'Version landing assets');console.log('Static structure checks passed');
