function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}

function pow(a,e,p){let r=1;while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}

function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}

function lcm(a,b){return a/gcd(a,b)*b;}

function residues(e,p){const m=new Map();for(let a=1;a<p;a++){const r=pow(a,e,p);if(!m.has(r))m.set(r,a);}return m;}

function witness(s,p){const [x,y,z]=s;
 // Fast witness attempt; if it fails, exhaust the residue sets.
 const d=gcd(z,p-1);
 for(let a=1;a<=Math.min(16,p-1);a++)for(let b=1;b<=Math.min(128,p-1);b++){
 const c=(pow(a,x,p)+pow(b,y,p))%p;
 if(c!==0&&pow(c,(p-1)/d,p)===1){for(let w=1;w<p;w++)if(pow(w,z,p)===c)return [a,b,w];throw Error("membership inconsistency");}
 }
 const [A,B,C]=s.map(e=>residues(e,p));for(const [u,a] of A)for(const [v,b] of B){const w=C.get((u+v)%p);if(w!==undefined)return [a,b,w];}return null;
}

function audit(s){const sorted=[...s].sort((a,b)=>a-b);const [x,y,z]=sorted;if(!sorted.every(e=>prime(e)&&e%2===1)||new Set(sorted).size!==3||z>31)throw Error("three distinct odd primes <=31 required");const L=lcm(lcm(x,y),z),D=x*x*y*z,cut=D+4,checked=[];for(let p=2*L+1;p<=cut;p+=2*L)if(prime(p)){const w=witness(sorted,p);if(w&&((pow(w[0],x,p)+pow(w[1],y,p)-pow(w[2],z,p))%p!==0||w.some(a=>a<=0||a>=p)))throw Error("invalid witness");checked.push({p,witness:w});}return {signature:sorted,cutoff:cut,step:2*L,checked,odd_unit_obstructions:checked.filter(a=>!a.witness).map(a=>a.p)};}
export {prime,pow,gcd,lcm,residues,witness,audit};
