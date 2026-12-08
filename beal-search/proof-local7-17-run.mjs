import {readFileSync,writeFileSync} from 'node:fs';
import {run} from './proof-local7-17.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const result=JSON.stringify(run(read('./results/descent13-12.json'),read('./results/j13-09.json')),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],result);else process.stdout.write(result);
