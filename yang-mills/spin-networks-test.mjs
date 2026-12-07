import { gcd, Q, add, neg, mul, div, eq, labels, fusion, invariantDimension, binomial, weightBasis, zeroMatrix, identity, rref, transpose, matmul, inverse, projector, graph, sectorDimension, countSectors, cycleCheck, insertionCandidates, loopInsertion } from "./spin-networks.mjs";

function runTests(){let passed=0;const test=(name,f)=>{if(!f())throw Error(name);passed++};const cycle=graph(4,[[0,1],[1,2],[2,3],[3,0]]),theta=graph(2,[[0,1],[0,1],[1,0]]);
const matrixEq=(A,B)=>A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((a,j)=>eq(a,B[i][j])));
test("CG dimension identity",()=>{for(const ns of [[],[1,2],[2,3,4],[1,1,1,1,1,1],[0,5,0]]){const m=fusion(ns),d=[...m].reduce((s,[n,c])=>s+BigInt(n+1)*c,0n);if(d!==ns.reduce((s,n)=>s*BigInt(n+1),1n))return false}return true});
test("four, six and eight fundamental singlets",()=>invariantDimension([1,1,1,1])===2n&&invariantDimension(Array(6).fill(1))===5n&&invariantDimension(Array(8).fill(1))===14n);
test("parity insufficient",()=>invariantDimension([1,1,1,5])===0n&&invariantDimension([1,1,1,3])===1n);
test("three-valent rule",()=>invariantDimension([2,3,3])===1n&&invariantDimension([2,3,6])===0n&&invariantDimension([2,3,4])===0n);
test("fundamental projector exact",()=>{const p=projector([1,1]);return p.dimension===1n&&matrixEq(p.matrix,[[Q(1n,2n),Q(-1n,2n)],[Q(-1n,2n),Q(1n,2n)]])});
test("spin one metric and projector",()=>{const p=projector([2,2]);return p.dimension===1n&&eq(p.metric[1],Q(1n,4n))&&eq(p.matrix[0][1],Q(-1n,6n))&&eq(p.matrix[1][0],Q(-2n,3n))});
test("projector rank equals fusion",()=>[[],[0],[1],[2],[1,2,3],[2,2,2],[1,1,1,1],[1,1,1,5],[2,1,3,2],[1,1,1,1,1,1]].every(ns=>projector(ns).dimension===invariantDimension(ns)));
test("P squared P, trace rank, weighted self adjoint, raising annihilation",()=>[[1,1],[2,2],[2,1,3,2],[1,1,1,1],[1,1,1,1,1,1],[1,1,1,5]].every(ns=>{const p=projector(ns),P=p.matrix;return matrixEq(matmul(P,P),P)&&eq(P.reduce((s,row,i)=>add(s,row[i]),Q(0n)),Q(p.dimension))&&P.every((row,i)=>row.every((a,j)=>eq(mul(p.metric[i],a),mul(p.metric[j],P[j][i]))))&&matmul(p.raising,P).every(row=>row.every(a=>a[0]===0n))}));
test("empty vertex trivial projector",()=>matrixEq(projector([]).matrix,[[Q(1n)]]));
test("degree one excitation rejected",()=>sectorDimension(graph(2,[[0,1]]),[1])===0n);
test("cycle sectors",()=>sectorDimension(cycle,[2,2,2,2])===1n&&sectorDimension(cycle,[1,1,1,2])===0n&&countSectors(cycle,2).dimension===3n);
test("theta graph exact count",()=>{const c=countSectors(theta,1);return c.dimension===4n&&c.sectors===4&&c.visited===8});
test("parallel edge cycle",()=>insertionCandidates(theta,[0,0,0],[0,1]).length===1&&insertionCandidates(theta,[0,0,0],[0,1])[0].labels.join(",")==="1,1,0");
test("vacuum plaquette selection",()=>{const c=insertionCandidates(cycle,[0,0,0,0],[0,1,2,3]);return c.length===1&&c[0].labels.every(n=>n===1)});
test("fundamental insertion on single cycle",()=>{const c=insertionCandidates(cycle,[1,1,1,1],[0,1,2,3]);return c.length===2&&c[0].labels.every(n=>n===0)&&c[1].labels.every(n=>n===2)&&loopInsertion(1).every(a=>eq(a.coefficient,Q(1n,2n)))});
test("graph sector multiplicities product",()=>sectorDimension(graph(2,Array.from({length:4},()=>[0,1])),[1,1,1,1])===4n);
test("bad inputs and budgets",()=>[()=>projector(Array(16).fill(1)),()=>graph(1,[[0,0]]),()=>sectorDimension(cycle,[1]),()=>insertionCandidates(cycle,[0,0,0,0],[0,1]),()=>countSectors(cycle,32),()=>fusion([-1])].every(f=>{try{f();return false}catch{return true}}));
return {status:"PASS",passed}}
console.log(JSON.stringify(runTests(),null,2));
