import {writeFileSync} from 'node:fs';
import {generate} from './proof-frey13.mjs';
const out=JSON.stringify(generate(),null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],out);else process.stdout.write(out);
