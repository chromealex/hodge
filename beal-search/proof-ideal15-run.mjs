import {readFileSync,writeFileSync} from 'node:fs';
import {generate} from './proof-ideal15.mjs';
const base=JSON.parse(readFileSync(new URL('./results/descent13-12.json',import.meta.url),'utf8'));
const result=generate(base);
const out=JSON.stringify(result,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
