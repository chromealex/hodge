// Polynomial identities over Z[a,b,c,d,e,f,s], no sampling.
const P=(...terms)=>new Map(terms);
const add=(a,b)=>{const r=new Map(a);for(const [k,v] of b)r.set(k,(r.get(k)||0)+v);return new Map([...r].filter(x=>x[1]!==0))};
const mul=(a,b)=>{let r=new Map();for(const [k,v] of a)for(const [l,w] of b){const z=[...k+l].sort().join("");r=add(r,P([z,v*w]))}return r};
const scale=(a,n)=>mul(a,P(["",n]));
const t=(k,n=1)=>P([[...k].sort().join(""),n]);
const A=t("as",2), B=add(t(""),t("bs")), C=t("ds"), D=t("cs",2), E=t("es"), F=t("fs",2);
const prod=(...xs)=>xs.reduce(mul,t(""));
const actual=[prod(A,D,F),scale(prod(B,C,E),2),scale(prod(A,E,E),-1),scale(prod(D,C,C),-1),scale(prod(F,B,B),-1)].reduce(add,new Map());
const expected=[t("fs",-2),t("bfss",-4),t("dess",2),t("acfsss",8),t("aeesss",-2),t("bbfsss",-2),t("bdesss",2),t("cddsss",-2)].reduce(add,new Map());
if(add(actual,scale(expected,-1)).size)throw Error("determinant identity");
const ratios=[[[1],[0,0,1]],[[1,-1],[0,1]],[[-1],[0,-1,1]],[[-1,1],[0,0,1]],[[1],[-1,1]]];
for(const [n,d] of ratios){if(!d.some(Boolean)||!n.some(Boolean))throw Error("zero polynomial");const N=n.findIndex(Boolean),D=d.findIndex(Boolean);if(!Array.from({length:Math.max(n.length,d.length)},(_,i)=>(n[i]||0)*d[D]-(d[i]||0)*n[N]).some(Boolean))throw Error("constant ratio")}
console.log(JSON.stringify({status:"PASS_EXACT_QUADRATIC_OBSTRUCTION",determinantMonomials:actual.size,nonconstantRatios:ratios.length,scope:"symbolic identities only"}));
