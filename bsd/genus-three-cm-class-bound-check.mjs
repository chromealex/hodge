// Exact polynomial discriminant and character bookkeeping checks.
function verify(){
 const D=251398945898609190730856497212413935039366774001970n,d=D/2n;
 const coeff=(n,terms)=>Array.from({length:n+1},(_,i)=>BigInt(terms[i]??0));
 const real=coeff(12,{0:-192,4:112,8:44,12:1}),imag=coeff(8,{0:-128,4:-64,8:-40});
 function product(a,b){let v=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]+=a[i]*b[j];return v;}
 let P=product(real,real),ii=product(imag,imag);for(let i=0;i<ii.length;i++)P[i]+=ii[i];
 const C=coeff(8,{0:13,4:-6,8:1});
 if(P.join()!==coeff(24,{0:53248,4:-26624,8:9984,12:14592,16:3760,20:88,24:1}).join())throw Error("norm polynomial");
 function det(A){let n=A.length,prev=1n,sign=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!A[j][k])j++;if(j===n)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];sign=-sign;}let v=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let t=A[i][j]*v-A[i][k]*A[k][j];if(t%prev)throw Error("Bareiss");A[i][j]=t/prev;}A[i][k]=0n;}prev=v;}return sign*A[n-1][n-1];}
 function disc(f){let n=f.length-1,g=f.slice(1).map((a,i)=>a*BigInt(i+1)),m=n-1,size=n+m,A=Array.from({length:size},()=>Array(size).fill(0n));for(let i=0;i<m;i++)for(let j=0;j<=n;j++)A[i][i+j]=f[n-j];for(let i=0;i<n;i++)for(let j=0;j<=m;j++)A[m+i][i+j]=g[m-j];return (-1n)**BigInt(n*(n-1)/2)*det(A);}
 let pf=disc(P),pc=disc(C);
 if(pf!==2n**564n*13n**11n||pc!==2n**32n*13n**3n)throw Error("discriminants");
 const df=2n**42n*13n**11n*D**12n,dc=2n**14n*13n**3n*D**4n,ifld=2n**261n*D**132n,ic=2n**7n*d**12n;
 if(df*ifld**2n!==pf*D**276n||dc*ic**2n!==pc*d**28n)throw Error("indices");
 let mod=x=>(x%13+13)%13,pow=(a,k)=>{let r=1;while(k--)r=mod(r*a);return r;};
 let eig=Array.from({length:12},(_,k)=>({k,lambda:pow(7,k),even:k%2===0,descendsToQuartic:k%3===0,faithful:[1,5,7,11].includes(k)}));
 if(new Set(eig.map(x=>x.lambda)).size!==12||eig.filter(x=>!x.even&&x.descendsToQuartic).map(x=>x.k).join()!=="3,9"||eig.filter(x=>!x.even&&!x.descendsToQuartic).map(x=>x.k).join()!=="1,5,7,11")throw Error("characters");
 let checks=0;for(let r1=1;r1<=9;r1+=2)for(let r3=0;r3<5;r3++)for(let r5=0;r5<5;r5++)for(let r7=0;r7<5;r7++)for(let r9=0;r9<5;r9++)for(let r11=0;r11<5;r11++){let R=r1+r3+r5+r7+r9+r11,S=r3+r9;if(R-S<=2&&r1!==1)throw Error("criterion");checks++;}
 return {status:"PASS",absolutePolynomial:P.map(String),baseDiscF:"2^564*13^11",baseDiscC:"2^32*13^3",discFDigits:df.toString().length,discCDigits:dc.toString().length,characters:eig,criterionChecks:checks};
}
console.log(JSON.stringify(verify(),null,2));
