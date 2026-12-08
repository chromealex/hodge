import {readFileSync,writeFileSync} from 'node:fs';
import {run} from './proof-descent-j14.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const out=JSON.stringify(run(read('./results/descent13-12.json'),read('./results/j13-09.json')))+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
