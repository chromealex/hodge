function root(n,e){if(n<0n)throw Error("negative root");let a=0n,b=1n;while(b**BigInt(e)<=n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m**BigInt(e)<=n)a=m;else b=m;}return a;}

function normalized(e){if(!Number.isInteger(e)||e<3||e>1021)return false;if(e===4)return true;if(e%2===0)return false;for(let i=3;i*i<=e;i+=2)if(e%i===0)return false;return true;}

function orders(s){return [...new Set(s.map((_,i)=>[...s.filter((_,j)=>i!==j).sort((a,b)=>a-b),s[i]].join(",")))].map(s=>s.split(",").map(Number));}

function axes(s){return [0,1,2].sort((a,b)=>s[a]-s[b]||a-b);}

function cost(r){return (r[1]-r[0]+1n)*(r[3]-r[2]+1n);}

function remaining(s,n,old){const [k,i,j]=axes(s);const u=root(n,s[i]),v=root(n,s[j]);if(old>=n)return [];if(old<=0n)return [[1n,u,1n,v]];const b=k===2?old/2n:old;const x=root(b,s[i]),y=root(b,s[j]);return [[x+1n,u,1n,v],[1n,x,y+1n,v]].filter(r=>r[0]<=r[1]&&r[2]<=r[3]);}

function split(r,max){const width=r[1]-r[0]+1n,w=width<max?width:max;const h=max/w;const out=[];for(let i=r[0];i<=r[1];i+=w)for(let j=r[2];j<=r[3];j+=h){out.push([i,i+w-1n<r[1]?i+w-1n:r[1],j,j+h-1n<r[3]?j+h-1n:r[3]]);if(out.length>100000)throw Error("too many windows");}return out;}

function cmp(a,b){const den=s=>s.reduce((p,x)=>p*BigInt(x),1n),num=s=>s.reduce((p,x)=>p+den(s)/BigInt(x),0n);const d=num(b)*den(a)-num(a)*den(b);return d<0n?-1:d>0n?1:a.join(",").localeCompare(b.join(","));}

function build(signatures,n,budget,max,records,reuse){if(n<1n||budget<1n||max<1n||max>budget||budget/max>100000n)throw Error("invalid limits or window count");const keys=new Set();for(const s of signatures){if(s.length!==3||!s.every(normalized))throw Error("non-normalized signature");keys.add([...s].sort((a,b)=>a-b).join(","));}const selected=[],deferred=[],excluded=[];let left=budget;for(const s of [...keys].map(x=>x.split(",").map(Number)).sort(cmp)){if(s.every(x=>x===s[0])){excluded.push({signature:s,reason:"Fermat's Last Theorem"});continue;}for(const sig of orders(s)){const key=sig.join(",");let old=0n;for(const r of records){if(r.kind==="local_complete_report"&&r.signature.join(",")===key&&reuse&&BigInt(r.limit)>old)old=BigInt(r.limit);}const rectangles=remaining(sig,n,old);const total=rectangles.reduce((a,r)=>a+cost(r),0n);if(!total){excluded.push({signature:sig,reason:"local bounded report reused",limit:String(old)});continue;}if(total>left){deferred.push({signature:sig,pairs:String(total),reason:"campaign pair budget"});continue;}for(const r of rectangles)for(const w of split(r,max)){selected.push({signature:sig,limit:String(n),inner_start:String(w[0]),inner_end:String(w[1]),outer_start:String(w[2]),outer_end:String(w[3]),pairs:String(cost(w)),prior_bound:String(old)});if(selected.length>100000)throw Error("too many windows");}left-=total;}}
return {schema:1,limit:String(n),budget:String(budget),max_window_pairs:String(max),reuse_local_reports:reuse,pairs:String(budget-left),selected,deferred,excluded};}
export {root,normalized,orders,axes,cost,remaining,split,build};
