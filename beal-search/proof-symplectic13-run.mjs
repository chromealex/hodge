import {readFileSync,writeFileSync} from 'node:fs';
import {generate} from './proof-symplectic13.mjs';
const data=JSON.parse(readFileSync(new URL('./results/frey13-07.json',import.meta.url),'utf8'));
const out=JSON.stringify(generate(data),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
