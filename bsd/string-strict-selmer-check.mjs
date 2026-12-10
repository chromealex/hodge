// Exact square-class and point-count replay.
function check(){
const ck=(b,s)=>{if(!b)throw Error(s)};
function sc(n){let out=n<0?-1:1;n=Math.abs(n);for(let d=2;d*d<=n;d++){let e=0;while(n%d===0){n/=d;e^=1}if(e)out*=d}return out*n}
function cls(x,y){const v=[x,x-34,x+34];ck(y*y===x*(x*x-1156),"curve");return v.map((a,j)=>sc(a||v[(j+1)%3]*v[(j+2)%3]))}
const mul=(a,b)=>a.map((x,j)=>sc(x*b[j]));
const a=cls(-16,120),b=cls(-2,48),t=[[1,1,1],cls(0,0),cls(34,0),cls(-34,0)],s=[[1,1,1],a,b,mul(a,b)];
const all=new Set(t.flatMap(x=>s.map(y=>JSON.stringify(mul(x,y)))));
function count(p){let n=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-x*x*x+1156*x)%p===0)n++;return n}
const counts=[7,13].map(p=>[p,count(p)]);ck(counts[0][1]===8&&counts[1][1]===20,"torsion counts");ck(all.size===16,"independence mod 2");return {status:"PASS_TWO_DESCENT_INDEPENDENCE",points:[a,b],torsion:t,cosets:all.size,counts};
}
console.log(JSON.stringify(check(),null,2));
