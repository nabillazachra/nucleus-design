const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawn}=require('node:child_process');
const out=path.resolve('test-results/responsive');
fs.mkdirSync(out,{recursive:true});
const site=fs.mkdtempSync(path.join(os.tmpdir(),'nucleus-responsive-'));
const assets=['index.html','components.html','tokens.css','brand.css','theme.css','theme.js','styles.css','app.js','studio.js','landing.css','landing.js'];
for(const asset of assets)fs.copyFileSync(asset,path.join(site,asset));
fs.cpSync('brand',path.join(site,'brand'),{recursive:true});
fs.cpSync('dist/showcase',path.join(site,'showcase'),{recursive:true});
const root='http://127.0.0.1:8767/';
const sizes=[
 ['small-phone',320,568],['phone',375,812],['phone-modern',390,844],['large-phone',430,932],
 ['phone-landscape',568,320],['tablet-portrait',768,1024],['tablet-large',820,1180],['tablet-landscape',1024,768],
 ['laptop',1280,800],['desktop',1440,900],['desktop-wide',1920,1080],['ultrawide',2560,1440]
];
const engines=[['chromium',chromium,sizes],['firefox',firefox,sizes.filter(s=>['small-phone','tablet-portrait','desktop'].includes(s[0]))],['webkit',webkit,sizes.filter(s=>['small-phone','phone-landscape','tablet-portrait','desktop'].includes(s[0]))]];
const routes=['overview','brand-logo','colors','gradients','typography','spacing','grid-layouts','radius-elevation','icons','button','social-buttons','checkbox','checkbox-group','radio','switch','slider','avatar','badge','table','charts','progress','pagination','tooltip','dialog'];
const keyRoutes=['overview','brand-logo','radius-elevation','button','table','charts','dialog'];
const failures=[],results=[];
const themes=['light','dark'];
async function verify(page,label){console.log('Verifying '+label);await page.evaluate(()=>document.fonts.ready);const logos=await page.locator('img[data-nucleus-logo]').evaluateAll(async imgs=>Promise.all(imgs.map(async img=>{try{await img.decode();return {src:img.getAttribute('src'),loaded:img.complete&&img.naturalWidth>0&&img.naturalHeight>0}}catch(e){return {src:img.getAttribute('src'),loaded:false,error:String(e)}}})));assert(logos.length>0&&logos.every(img=>img.loaded),label+' logo decode failure '+JSON.stringify(logos));const data=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:Math.max(document.body.scrollWidth,document.documentElement.scrollWidth),overflow:[...document.querySelectorAll('body *')].filter(el=>{if(el.closest('.table-wrap,.nd-table-wrap,pre,.skip,.sr-only,.nd-appearance-sr,[hidden],dialog:not([open])'))return false;const b=el.getBoundingClientRect();return b.width>0&&b.right>document.documentElement.clientWidth+2}).slice(0,8).map(el=>({tag:el.tagName,cls:typeof el.className==='string'?el.className:'svg',right:Math.round(el.getBoundingClientRect().right)}))}));results.push({label,...data});if(data.scroll>data.width+2)failures.push(label+' horizontal overflow: '+JSON.stringify(data));}
async function visit(page,url,ready){await page.goto(root+url,{waitUntil:'domcontentloaded'});await page.locator(ready).first().waitFor({state:'visible',timeout:10000});}
async function shot(page,label){try{await page.screenshot({path:path.join(out,label+'.png'),fullPage:false,animations:'disabled',timeout:8000})}catch(e){failures.push(label+' screenshot: '+e.message)}}
(async()=>{const server=spawn('python3',['-m','http.server','8767','--bind','127.0.0.1','--directory',site],{stdio:'ignore'});try{for(let i=0;i<50;i++){try{if((await fetch(root)).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
for(const [engine,browserType,viewports] of engines){let browser;try{browser=await browserType.launch({headless:true});const context=await browser.newContext({reducedMotion:'reduce'});await context.route('https://fonts.googleapis.com/**',r=>r.abort());await context.route('https://fonts.gstatic.com/**',r=>r.abort());const page=await context.newPage();page.on('pageerror',e=>failures.push(engine+' '+page.url()+': '+e.message));
for(const [device,w,h] of viewports){await page.setViewportSize({width:w,height:h});for(const theme of themes){await page.emulateMedia({colorScheme:theme});const prefix=engine+'-'+device+'-'+theme;try{
await visit(page,'','h1');await page.evaluate(mode=>localStorage.setItem('nucleus-theme',mode),theme);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#theme input').first().waitFor({state:'attached'});await verify(page,prefix+'-landing');if(engine==='chromium'&&theme==='light'&&['small-phone','tablet-portrait','desktop'].includes(device))await shot(page,prefix+'-landing');
const docsRoutes=engine==='chromium'&&['small-phone','tablet-portrait','desktop'].includes(device)?routes:keyRoutes;
for(const route of docsRoutes){await visit(page,'components.html#'+route,'main h1');await verify(page,prefix+'-docs-'+route);if(route==='button'){await page.locator('#studio-width').selectOption('320px');console.log(prefix+' checking width preset');await page.waitForFunction(()=>{const frame=document.querySelector('.studio-frame'),output=document.querySelector('#studio-actual-width');return frame.getBoundingClientRect().width<=321&&parseInt(output.textContent||output.value,10)>0},{},{timeout:10000});assert(await page.locator('.studio-frame').evaluate(el=>el.getBoundingClientRect().width<=321));await page.locator('#studio-custom-width').fill('500');assert.equal(await page.locator('#studio-width').inputValue(),'custom');assert.equal(await page.locator('.studio-frame').evaluate(el=>el.offsetWidth),500);await page.locator('#studio-width').selectOption('1440px');assert.equal(await page.locator('.studio-frame').evaluate(el=>el.offsetWidth),1440);await page.locator('#studio-scale').selectOption('actual');assert(await page.locator('.studio-viewport').evaluate(el=>el.scrollWidth>=el.clientWidth));await page.locator('#studio-scale').selectOption('fit');await page.locator('#studio-width').selectOption('auto');await verify(page,prefix+'-docs-button-fluid');if(engine==='chromium'&&theme==='light'&&['small-phone','tablet-portrait','desktop'].includes(device))await shot(page,prefix+'-docs-button');}
}
for(const route of ['overview','projects','board','tasks','team','calendar','history','project/PRJ-101','settings','components']){await visit(page,'showcase/#'+route,'main h1');await verify(page,prefix+'-atlas-'+route);if(route==='projects')assert(await page.locator('.nd-table-wrap').evaluate(el=>el.scrollWidth>=el.clientWidth));if(route==='overview'&&w<=820)assert(await page.locator('.atlas-mobile-brand img[data-nucleus-logo="mark"]').isVisible(),'Mobile Nucleus mark must be visible');if(engine==='chromium'&&['small-phone','tablet-portrait','desktop'].includes(device))await shot(page,prefix+'-atlas-'+route.replaceAll('/','-'));}
if(w<=760){await visit(page,'components.html#button','main h1');await page.locator('#menu').click();assert(await page.locator('#search').isVisible());await page.locator('#search').focus();await page.keyboard.press('Escape');assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');await verify(page,prefix+'-docs-menu-closed');}
}catch(e){failures.push(prefix+' interaction: '+e.message);await shot(page,prefix+'-failure');}
console.log(prefix+' checked');
}}
await context.close()}catch(e){failures.push(engine+' browser launch: '+e.message)}finally{await browser?.close()}}
}finally{server.kill();fs.rmSync(site,{recursive:true,force:true});fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({results,failures},null,2))}
console.log('Responsive checks: '+results.length+'; failures: '+failures.length);if(failures.length){console.error(failures.join('\n'));process.exitCode=1}})().catch(e=>{console.error(e);process.exitCode=1});
