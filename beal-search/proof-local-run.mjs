import {writeFileSync} from 'node:fs';
import {audit} from './proof-local.mjs';
const E=[3,5,7,11,13,17,19,23,29,31],sigs=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)for(let k=j+1;k<E.length;k++)sigs.push([E[i],E[j],E[k]]);
const records=sigs.map(audit);const result={schema:1,scope:"three distinct odd prime exponents <=31",signatures:records.length,exceptional_prime_checks:records.reduce((a,r)=>a+r.checked.length,0),records};
const output=JSON.stringify(result,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],output);else process.stdout.write(output);
