import '../../brand.css';
const markUrl=new URL('../../brand/nucleus-mark.png',import.meta.url).href;
const wordmarkUrl=new URL('../../brand/nucleus-wordmark.png',import.meta.url).href;
export function NucleusLogo({compact=false,label='Nucleus',className=''}:{compact?:boolean;label?:string;className?:string}){return <span className={'nd-brand-lockup '+className} role="img" aria-label={label}><img className="nd-logo-mark" data-nucleus-logo="mark" src={markUrl} width={85} height={88} alt=""/>{!compact&&<img className="nd-logo-wordmark" data-nucleus-logo="wordmark" src={wordmarkUrl} width={257} height={52} alt=""/>}</span>}
