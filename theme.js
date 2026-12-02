// Shared appearance preference for native documentation and React showcases.
const KEY='nucleus-theme';
const media=window.matchMedia('(prefers-color-scheme: dark)');
const valid=value=>['light','dark','system'].includes(value);
function read(){try{const value=localStorage.getItem(KEY);return valid(value)?value:'system'}catch{return 'system'}}
let preference=read();
const listeners=new Set();
export function getPreference(){return preference}
export function getResolvedTheme(){return preference==='system'?(media.matches?'dark':'light'):preference}
function apply(){document.documentElement.dataset.theme=getResolvedTheme();document.documentElement.dataset.themePreference=preference;listeners.forEach(fn=>fn())}
export function setPreference(value){if(!valid(value))return;preference=value;try{localStorage.setItem(KEY,value)}catch{}apply()}
export function subscribeTheme(fn){listeners.add(fn);return ()=>{listeners.delete(fn)}}
media.addEventListener('change',()=>{if(preference==='system')apply()});
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){preference=read();apply()}});
apply();
const paths={light:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',dark:'M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z',system:'M3 4h18v13H3z M8 21h8 M12 17v4'};
let counter=0;
export function mountThemeSelector(root){if(!root)return ()=>{};const name='nucleus-appearance-'+(++counter);root.innerHTML='<fieldset class="nd-appearance"><legend class="nd-appearance-sr">Appearance</legend>'+['light','dark','system'].map(value=>{const label=value.charAt(0).toUpperCase()+value.slice(1);return '<label class="nd-appearance-option" title="'+label+' theme"><input type="radio" name="'+name+'" value="'+value+'" aria-label="'+label+' theme"><span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[value]+'"/></svg></span></label>'}).join('')+'</fieldset>';const sync=()=>root.querySelectorAll('input').forEach(input=>{input.checked=input.value===preference});const onChange=e=>{if(e.target instanceof HTMLInputElement&&e.target.checked)setPreference(e.target.value)};root.addEventListener('change',onChange);const unsubscribe=subscribeTheme(sync);sync();return ()=>{unsubscribe();root.removeEventListener('change',onChange);root.replaceChildren()}}
