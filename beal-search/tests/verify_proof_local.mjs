import {readFileSync} from 'node:fs';
function verify(data){
 const ok=(v,m)=>{if(!v)throw Error(m);};
 const E=[3,5,7,11,13,17,19,23,29,31],expected=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)for(let k=j+1;k<E.length;k++)expected.push([E[i],E[j],E[k]]);
 ok(data.schema===1&&data.signatures===120&&data.records.length===120,"scope");
 const bound=E[7]**2*E[8]*E[9]+4;
 const composite=new Uint8Array(bound+1);composite[0]=composite[1]=1;
 for(let p=2;p*p<=bound;p++)if(!composite[p])for(let q=p*p;q<=bound;q+=p)composite[q]=1;
 const exact=(a,e,p)=>Number(BigInt(a)**BigInt(e)%BigInt(p));
 let checked=0,orientationChecks=0,smallPrimeChecks=0;
 for(let i=0;i<expected.length;i++){
   const r=data.records[i],s=expected[i], [x,y,z]=s;
   ok(JSON.stringify(r.signature)===JSON.stringify(s),"signature mismatch");
   const cutoff=x*x*y*z+4,step=2*x*y*z;
   ok(r.cutoff===cutoff&&r.step===step,"cutoff");
   const primes=[];for(let p=3;p<=cutoff;p+=2)if(!composite[p]&&(p-1)%step===0)primes.push(p);
   ok(JSON.stringify(primes)===JSON.stringify(r.checked.map(c=>c.p)),"missing or extra prime");
   ok(Array.isArray(r.odd_unit_obstructions)&&r.odd_unit_obstructions.length===0,"unexpected obstruction");
   for(const c of r.checked){
      const p=c.p,w=c.witness;
      ok(Array.isArray(w)&&w.length===3&&w.every(t=>Number.isSafeInteger(t)&&t>0&&t<p),"nonunit witness");
      ok((exact(w[0],x,p)+exact(w[1],y,p)-exact(w[2],z,p))%p===0,"bad witness");
      // Change the right-hand coordinate by changing signs of the other odd-powered terms.
      const signed=[1,1,-1];
      for(let k=0;k<3;k++){
        const ids=[0,1,2].filter(j=>j!==k);
        for(const [a,b] of [ids,ids.slice().reverse()]){
          const scale=-signed[k];
          const wa=(scale*signed[a]===1?w[a]:p-w[a]);
          const wb=(scale*signed[b]===1?w[b]:p-w[b]);
          ok((exact(wa,s[a],p)+exact(wb,s[b],p)-exact(w[k],s[k],p))%p===0,"orientation");
          orientationChecks++;
        }
      }
      checked++;
   }
   for(let p=3;p<=97;p+=2)if(!composite[p]){
      const sets=s.map(e=>new Set(Array.from({length:p-1},(_,a)=>exact(a+1,e,p))));
      let hit=false;
      for(const a of sets[0]){for(const b of sets[1])if(sets[2].has((a+b)%p)){hit=true;break;}if(hit)break;}
      ok(hit,"small prime missing all-unit witness");smallPrimeChecks++;
   }
 }
 ok(checked===data.exceptional_prime_checks,"counter");
 return {status:"PASS",signatures:120,exceptional_prime_witnesses:checked,orientation_checks:orientationChecks,small_odd_prime_checks:smallPrimeChecks,prime_sieve_bound:bound};
}
const data=JSON.parse(readFileSync(process.argv[2]||new URL('../results/proof-local-06.json',import.meta.url),'utf8'));
console.log(JSON.stringify(verify(data),null,2));
