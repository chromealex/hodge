import {readFileSync,writeFileSync} from 'node:fs';
import {recover,monos} from './proof-x13-quartic.mjs';
const old=JSON.parse(readFileSync(new URL('./results/x13-10.json',import.meta.url),'utf8'));
const data={schema:1,source:"Fisher arXiv:1912.10777v1, Theorems 5.2, 5.10, section 5.2",quarticMonomials:monos(4),records:old.records.map(recover)};
const out=JSON.stringify(data,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
