import {monsky} from './bsd.mjs';

function squarefree(n){if(!Number.isSafeInteger(n)||n<1||n>1000000)return false;for(let p=2;p*p<=n;p++)if(n%(p*p)===0)return false;return true}

function reps(n,a,b,c){const ys=new Map();for(let y=0;b*y*y<=n;y++)ys.set(b*y*y,y===0?1:2);let count=0;for(let z=0;c*z*z<=n;z++)for(let x=0;a*x*x+c*z*z<=n;x++)count+=(x===0?1:2)*(z===0?1:2)*(ys.get(n-a*x*x-c*z*z)||0);return count}

function tunnell(n){if(!squarefree(n))throw Error("positive squarefree n <= 1000000 required");const [a,b,c,d]=n%2?[2,1,32,8]:[8,2,64,16];const A=reps(n,a,b,c),B=reps(n,a,b,d);return {A,B,delta:2*A-B}}

function census(limit,monsky){if(!Number.isSafeInteger(limit)||limit<1||limit>10000)throw Error("limit must be 1..10000");const report={limit,squarefree:0,rankZeroByTunnell:0,pureSelmerTwo:0,selmerTwoRankZero:[],selmerTwoCentralZero:[]};for(let n=1;n<=limit;n++){if(!squarefree(n))continue;report.squarefree++;const {delta}=tunnell(n),{upper}=monsky(n);if(delta!==0)report.rankZeroByTunnell++;if(upper===2){report.pureSelmerTwo++;report[delta!==0?"selmerTwoRankZero":"selmerTwoCentralZero"].push(n)}}return report}

function stage02Test(monsky){const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({actual:a,expected:b}))};eq(tunnell(1),{A:2,B:2,delta:2});eq(tunnell(17),{A:4,B:16,delta:-8});eq(tunnell(34),{A:4,B:8,delta:0});eq(tunnell(41).delta,0);eq(monsky(17).upper,2);for(let n=1;n<=100;n++)if(squarefree(n)){const [a,b,c,d]=n%2?[2,1,32,8]:[8,2,64,16];const brute=(k)=>{let r=0;const m=Math.floor(Math.sqrt(n));for(let x=-m;x<=m;x++)for(let y=-m;y<=m;y++)for(let z=-m;z<=m;z++)if(a*x*x+b*y*y+k*z*z===n)r++;return r};eq(tunnell(n),{A:brute(c),B:brute(d),delta:2*brute(c)-brute(d)})}return census(1000,monsky)}

console.log(JSON.stringify(stage02Test(monsky),null,2));
