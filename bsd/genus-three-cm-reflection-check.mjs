// Exact finite-field checks for the five-step Miller function.
function verify(){
 const p=1301;const mod=a=>(a%p+p)%p;
 function pow(a,n){let r=1;a=mod(a);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2);}return r;}
 const inv=a=>{if(!mod(a))throw Error("zero");return pow(a,p-2)};
 const neg=P=>P&&[P[0],mod(-P[1])];
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v)===0)return null;let s=x===u?mod((3*x*x-1)*inv(2*y)):mod((v-y)*inv(u-x));let a=mod(s*s-x-u);return[a,mod(s*(x-a)-y)];}
 function mul(P,n){let R=null;while(n){if(n%2)R=add(R,P);P=add(P,P);n=Math.floor(n/2);}return R;}
 let i=0;while(mod(i*i+1))i++;
 let points=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x*x*x+x)===0)points.push([x,y]);
 let T=points.find(P=>mul(P,13)===null&&add(mul(P,3),neg(mul([mod(-P[0]),mod(i*P[1])],2)))===null);
 if(!T||points.length+1!==1352)throw Error("torsion");
 function g(P,Q,R){if(!P||!Q)return 1;let [x,y]=P,[u,v]=Q,[a,b]=R;if(x===u&&mod(y+v)===0){let l=mod(a-x);if(!l)throw Error("support");return l;}let s=x===u?mod((3*x*x-1)*inv(2*y)):mod((v-y)*inv(u-x));let W=add(P,Q),l=mod(b-y-s*(a-x));if(!l)throw Error("support");return mod(l*inv(a-W[0]));}
 function f(T,R){let U=T,v=1;for(let bit of "101"){v=mod(v*v*g(U,U,R));U=add(U,U);if(bit==="1"){v=mod(v*g(U,T,R));U=add(U,T);}}if(U!==null)throw Error("chain");return pow(v,(p-1)/13);}
 let valid=[],skip=0;for(let R of points){try{valid.push([R,f(T,R)])}catch{skip++;}}
 let checks=0,lin=0,nontrivial=0;for(let [R,v] of valid){if(v!==1)nontrivial++;for(let j=1;j<13;j++){let w;try{w=f(mul(T,j),R)}catch{continue;}if(w!==pow(v,j))throw Error("linear");lin++;}for(let [S,w] of valid.slice(0,20)){let U=add(R,S);if(!U)continue;let a;try{a=f(T,U)}catch{continue;}if(a!==mod(v*w))throw Error("bilinear");checks++;}}
 if(!nontrivial||!checks||!lin)throw Error("vacuous");
 return {status:"PASS",p,points:points.length+1,i,T,valid:valid.length,skip,nontrivial,checks,lin};
}
const result=verify(); if(result.checks!==26680||result.lin!==16084||result.nontrivial!==1248) throw Error('coverage'); console.log(JSON.stringify(result,null,2));
