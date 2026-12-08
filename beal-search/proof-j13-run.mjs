import {readFileSync,writeFileSync} from 'node:fs';
import {generate,decodeJ,sieveJ} from './proof-j13.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
if(process.argv[2]==='--j'){
 if(process.argv.length!==5)throw Error('usage: node proof-j13-run.mjs --j numerator denominator');
 const n=BigInt(process.argv[3]),d=BigInt(process.argv[4]);
 console.log(JSON.stringify({exact:decodeJ(n,d),local:sieveJ(n,d,read('./results/j13-09.json'))},null,2));
}else{
 const out=JSON.stringify(generate(read('./results/symplectic13-08.json')),null,2)+'\n';
 if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
}
