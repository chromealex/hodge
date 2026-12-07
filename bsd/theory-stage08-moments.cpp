#include <cstdint>
#include <iostream>
#include <vector>
#include <array>
#include <cassert>
using U=uint64_t; using W=__uint128_t;
U l; int M,q,R,root; const U N=34;
U add(U a,U b){return (a+b)%l;} U sub(U a,U b){return a>=b?a-b:l-(b-a);} U mul(U a,U b){return l<=UINT32_MAX?a*b%l:W(a)*b%l;}
U pw(U x,U e){U z=1;while(e){if(e&1)z=mul(z,x);x=mul(x,x);e>>=1;}return z;}
U inv(U x){assert(x);return pw(x,l-2);}
struct P{U x=0,y=0;bool inf=true;};
P plus(P a,P b){if(a.inf)return b;if(b.inf)return a;U s;if(a.x==b.x){if(add(a.y,b.y)==0)return {};s=mul(sub(mul(3,mul(a.x,a.x)),N*N),inv(add(a.y,a.y)));}else s=mul(sub(b.y,a.y),inv(sub(b.x,a.x)));U x=sub(sub(mul(s,s),a.x),b.x);return {x,sub(mul(s,sub(a.x,x)),a.y),false};}
int mod(int x,int n){x%=n;return x<0?x+n:x;}
int powi(int x,int e,int n){int z=1;while(e){if(e&1)z=z*x%n;x=x*x%n;e>>=1;}return z;}
int main(){U x,y,ii,zeta; if(!(std::cin>>l>>M>>q>>x>>y>>ii>>zeta))return 1;assert(M==680*q&& (q==5||q==25));R=5*q;root=q==5?7:57;assert(root*root%R==R-1 && pw(zeta,q)==1 && pw(zeta,q/5)!=1);std::vector<P>A(M),B(M);P P0{x,y,false},I{sub(0,x),mul(ii,y),false}; for(int i=1;i<M;i++){A[i]=plus(A[i-1],P0);B[i]=plus(B[i-1],I);}
 std::vector<int> eta(R,-1);int v=1;for(int e=0;e<q;e++){eta[v]=e;v=v*6%R;}assert(v==1);std::vector<int> invR(R);for(int a=1;a<R;a++)if(a%5)for(int b=1;b<R;b++)if(a*b%R==1){invR[a]=b;break;}std::vector<int> fourth(R);for(int a=0;a<R;a++)fourth[a]=powi(a,4,R);std::vector<int> unitInv(q);for(int a=1;a<q;a++)if(a%5)for(int b=1;b<q;b++)if(a*b%q==1){unitInv[a]=b;break;}
 std::vector<std::vector<U>> prod(q,std::vector<U>(q,1)),ct(q,std::vector<U>(q)); std::vector<int> js,ws,es;std::vector<U> ds,prefix;js.reserve(M);ws.reserve(M);es.reserve(M);ds.reserve(M);prefix.reserve(M);
 U total=0;for(int a=1;a<M;a+=2){js.clear();ws.clear();es.clear();ds.clear();prefix.clear();U acc=1;for(int b=mod(1-a,4);b<M;b+=4){int nm=a*a+b*b;if(nm%5==0||nm%17==0)continue;int sign=((nm%8==1||nm%8==7)?1:-1)*(powi(nm%17,8,17)==1?1:-1);int w=unitInv[mod(sign*(a-(root%q)*b),q)];assert(w);int v1=fourth[mod(a+root*b,R)],v2=fourth[mod(a-root*b,R)];int e=eta[v1*invR[v2]%R];assert(e>=0);U d=b?sub(B[b].x,A[a].x):1;assert(d);acc=mul(acc,d);js.push_back(b);ws.push_back(w);es.push_back(e);ds.push_back(d);prefix.push_back(acc);}
 U ai=inv(acc);for(int j=int(js.size())-1;j>=0;j--){U di=mul(ai,j?prefix[j-1]:1);ai=mul(ai,ds[j]);int b=js[j],w=ws[j],e=es[j];U xx=A[a].x;if(b){U s=mul(sub(B[b].y,A[a].y),di);xx=sub(sub(mul(s,s),xx),B[b].x);}U X=mul(xx,xx);U poly=sub(sub(mul(3,mul(X,X)),mul(6*N*N,X)),N*N*N*N);assert(poly);prod[w][e]=mul(prod[w][e],poly);ct[w][e]++;total++;}assert(ai==1);}
 U delta=64;for(int k=0;k<6;k++)delta=mul(delta,N);int moments[2]={};std::vector<U> counts(q);U qpow=(l-1)/q;std::vector<U> roots(q);roots[0]=1;for(int k=1;k<q;k++)roots[k]=mul(roots[k-1],zeta);auto log=[&](U x){U r=pw(x,qpow);for(int k=0;k<q;k++)if(roots[k]==r)return k;assert(false);return -1;};int ld=log(delta);for(int w=1;w<q;w++)for(int e=0;e<q;e++)if(ct[w][e]){int t=mod(8*ld*int(ct[w][e]%q)-12*log(prod[w][e]),q);moments[0]=mod(moments[0]+t*w,q);moments[1]=mod(moments[1]+t*w*e,q);counts[e]+=ct[w][e];}assert(total==819200ULL*(q/5)*(q/5));std::cout<<total<<' '<<moments[0]<<' '<<moments[1];for(U c:counts){assert(c==total/q);std::cout<<' '<<c;}std::cout<<'\n';}
