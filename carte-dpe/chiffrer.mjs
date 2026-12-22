// Usage : CODE=<code d'accès> node chiffrer.mjs sites.json sites.enc.json
import {readFileSync,writeFileSync} from 'node:fs';
import {webcrypto as c,randomBytes} from 'node:crypto';
const [,,src,dst]=process.argv,code=process.env.CODE;
if(!code||!src||!dst)throw new Error('CODE, source et destination requis');
const txt=readFileSync(src,'utf8');JSON.parse(txt);
const sel=randomBytes(16),iv=randomBytes(12),tours=600000,b=x=>Buffer.from(x).toString('base64');
const k=await c.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
const key=await c.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sel,iterations:tours},k,{name:'AES-GCM',length:256},false,['encrypt']);
const d=await c.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(txt));
writeFileSync(dst,JSON.stringify({sel:b(sel),iv:b(iv),tours,data:b(d)}));
