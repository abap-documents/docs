import fs from 'node:fs';
import {createHash} from 'node:crypto';
const file='scripts/translations.json';
const hashes={};
for(const name of fs.readdirSync('docs/public/deutsch',{recursive:true}).sort()){
 if(!name.endsWith('.html'))continue;
 const src='docs/'+name.replace(/html$/,'md');
 if(!fs.existsSync(src))continue;
 hashes[name]=createHash('sha256').update(fs.readFileSync(src)).update(fs.readFileSync('docs/public/deutsch/'+name)).digest('hex');
}
// the chapters; the reference is generated and has no German copy
if(Object.keys(hashes).length<60)throw Error('Missing translation snapshots');
const text=JSON.stringify(hashes,null,2)+'\n';
if(process.argv.includes('--record'))fs.writeFileSync(file,text);
if(fs.readFileSync(file,'utf8')!==text)throw Error('Review changed English pages and German snapshots, then run node scripts/translations.mjs --record');
