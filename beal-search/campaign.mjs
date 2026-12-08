#!/usr/bin/env node
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {normalized,build} from './campaign-core.mjs';
const home=dirname(fileURLToPath(import.meta.url));
const args=process.argv.slice(2);
let signatures=[],maxExp=31,n=10n**36n,budget=2_000_000_000n,max=100_000_000n,reuse=false,execute=false,workers=4,shard=128,out=resolve('runs/campaign05'),binary=join(home,'beal-screen'),catalog=join(home,'coverage-catalog.json'),maxJobs=Infinity;
function take(){if(!args.length)throw Error('missing argument');return args.shift();}
function positive(s){if(!/^[1-9][0-9]*$/.test(s))throw Error('positive decimal required');return BigInt(s);}
try{
while(args.length){const a=take();switch(a){
case '--signature':signatures.push([Number(take()),Number(take()),Number(take())]);break;
case '--max-exponent':maxExp=Number(take());break;
case '--limit':n=positive(take());break;
case '--budget':budget=positive(take());break;
case '--window-pairs':max=positive(take());break;
case '--reuse-local':reuse=true;break;
case '--execute':execute=true;break;
case '--workers':workers=Number(positive(take()));break;
case '--shard-size':shard=Number(positive(take()));break;
case '--max-jobs':maxJobs=Number(positive(take()));break;
case '--out':out=resolve(take());break;
case '--binary':binary=resolve(take());break;
case '--catalog':catalog=resolve(take());break;
default:throw Error('unknown option '+a);
}}
if(!Number.isInteger(maxExp)||maxExp<3||maxExp>1021||![workers,shard].every(Number.isSafeInteger)||!(maxJobs===Infinity||Number.isSafeInteger(maxJobs)))throw Error('invalid numeric option');
if(!signatures.length){const e=Array.from({length:maxExp-2},(_,i)=>i+3).filter(normalized);for(let i=0;i<e.length;i++)for(let j=i;j<e.length;j++)for(let k=j;k<e.length;k++)signatures.push([e[i],e[j],e[k]]);}
const records=JSON.parse(readFileSync(catalog,'utf8')).records;
const plan=build(signatures,n,budget,max,records,reuse);
const hash=x=>createHash('sha256').update(x).digest('hex');
const planHash=hash(JSON.stringify(plan));
mkdirSync(out,{recursive:true});
writeFileSync(join(out,'plan-'+planHash+'.json'),JSON.stringify(plan,null,2)+'\n');
console.log(JSON.stringify({plan:planHash,pairs:plan.pairs,selected:plan.selected.length,deferred:plan.deferred.length,excluded:plan.excluded.length,execute}));
if(execute){
 const binaryHash=hash(readFileSync(binary));
 let completed=0;
 for(const job of plan.selected.slice(0,maxJobs)){
 const id=hash(JSON.stringify({job,binaryHash,shard}));
 const dir=join(out,id);
 const cmd=[join(home,'dispatch.py'),'--big','--ordered','--binary',binary,'--signature',...job.signature.map(String),'--limit',job.limit,'--inner-start',job.inner_start,'--inner-end',job.inner_end,'--outer-start',job.outer_start,'--outer-end',job.outer_end,'--run-dir',dir,'--workers',String(workers),'--shard-size',String(shard)];
 const p=spawnSync('python3',cmd,{stdio:'inherit'});
 if(p.error||p.status!==0)throw Error('window failed or incomplete: '+id+' '+(p.error||p.status||p.signal));
 const summary=JSON.parse(readFileSync(join(dir,'summary.json'),'utf8'));
 if(summary.status!=='COMPLETE'||summary.shards_total!==summary.shards_complete||summary.counters.pair_space!==job.pairs||summary.coverage!=='WINDOW')throw Error('window coverage mismatch: '+id);
 completed++;
 if(summary.counterexamples.length){console.log(JSON.stringify({status:'COUNTEREXAMPLE_CANDIDATE',directory:dir}));process.exit(0);}
 }
 console.log(JSON.stringify({status:completed===plan.selected.length?'SELECTED_WINDOWS_COMPLETE':'PARTIAL_SELECTED_WINDOWS',completed,selected:plan.selected.length,deferred:plan.deferred.length}));
}
}catch(e){console.error('campaign: '+e.message);process.exitCode=2;}
