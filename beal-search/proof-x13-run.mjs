import {writeFileSync} from 'node:fs';
import {model,monos} from './proof-x13.mjs';
const targets=[["864a1",-3,6,-216],["864b1",-24,48,-13824],["864c1",24,-16,1536]];
const data={schema:1,source:"Fisher arXiv:1912.10777 Theorems 2.1,2.2 (direct)",warning:"Cubic zero locus is curve plus 42 lines, not exact curve",quadraticMonomials:monos(2),cubicMonomials:monos(3),records:targets.map(([name,a,b,j])=>({name,...model(a,b,j)}))};
const out=JSON.stringify(data,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
