// Exact polynomial coefficient checks for the six possible triangle ratios.
// Coefficients in ascending degree; no evaluation at numerical t.
const rows=[
 ["0,1,t",[1],[1]],
 ["0,t,1",[1],[0,0,1]],
 ["1,0,t",[1,-1],[0,1]],
 ["1,t,0",[-1],[0,-1,1]],
 ["t,0,1",[-1,1],[0,0,1]],
 ["t,1,0",[1],[-1,1]]
];
let checks=0;
for(const [name,n,d] of rows){
 if(!d.some(Boolean))throw Error("zero denominator");
 for(const [a,b] of [[-1,1],[2,1],[1,2]]){
  if(!Array.from({length:Math.max(n.length,d.length)},(_,i)=>b*(n[i]??0)-a*(d[i]??0)).some(Boolean))throw Error("harmonic ratio: "+name);
  checks++;
 }
}
console.log(JSON.stringify({status:"PASS_EXACT_HARMONIC_OBSTRUCTION",permutations:rows.length,checks,scope:"symbolic ratio checks; geometry case split in proof"}));
