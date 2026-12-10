#include <gmpxx.h>
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <string>
#include <vector>
using U=uint64_t; using W=__uint128_t; using I=__int128_t; using Poly=std::vector<U>;
U q;
void ck(bool b,const char*s){if(!b)throw std::runtime_error(s);}
U add(U a,U b){U s=a+b;return s>=q?s-q:s;}
U sub(U a,U b){return a>=b?a-b:a+q-b;}
U mul(U a,U b){return U(W(a)*b%q);}
U red(I a){a%=I(q);return U(a<0?a+q:a);}
U powm(U a,U n){U r=1;for(;n;n>>=1,a=mul(a,a))if(n&1)r=mul(r,a);return r;}
U inv(U a){ck(a!=0,"zero inverse");return powm(a,q-2);}
bool prime(U n){if(n<2||n%2==0)return n==2;for(U d=3;d<=n/d;d+=2)if(n%d==0)return false;return true;}
void trim(Poly&a){while(a.size()&&a.back()==0)a.pop_back();}
Poly pmul(const Poly&a,const Poly&b){if(a.empty()||b.empty())return {}; size_t n=a.size(),m=b.size();Poly c(n+m-1);
 if(std::min(n,m)<=32){for(size_t k=0;k<c.size();k++){W v=0;size_t lo=k>=m-1?k-(m-1):0,hi=std::min(k,n-1);for(size_t i=lo;i<=hi;i++)v+=W(a[i])*b[k-i];c[k]=U(v%q);}return c;}
 ck(q<(U(1)<<50)&&std::min(n,m)<(U(1)<<25),"packing bound");
 std::vector<U> x(2*n),y(2*m),z(2*c.size());for(size_t i=0;i<n;i++)x[2*i]=a[i];for(size_t i=0;i<m;i++)y[2*i]=b[i];
 mpz_class A,B,C;mpz_import(A.get_mpz_t(),x.size(),-1,sizeof(U),0,0,x.data());mpz_import(B.get_mpz_t(),y.size(),-1,sizeof(U),0,0,y.data());C=A*B;size_t written=0;mpz_export(z.data(),&written,-1,sizeof(U),0,0,C.get_mpz_t());ck(written<=z.size(),"packing overflow");for(size_t i=0;i<c.size();i++)c[i]=U((W(z[2*i+1])<<64|z[2*i])%q);return c;
}
Poly reverse_inv(const Poly& f,size_t n){ck(!f.empty()&&f.back()==1,"monic");Poly g{1};while(g.size()<n){size_t k=std::min(2*g.size(),n);Poly a;for(size_t j=0;j<std::min(k,f.size());j++)a.push_back(f[f.size()-1-j]);Poly t=pmul(a,g);t.resize(k);for(U&x:t)x=sub(0,x);t[0]=add(t[0],2);g=pmul(g,t);g.resize(k);}return g;}
Poly rem(const Poly&a,const Poly&b,Poly& bi){if(a.size()<b.size())return a;size_t k=a.size()-b.size()+1,d=b.size()-1;if(!d)return {};
 if(d<=32||k<=32){Poly r=a;for(size_t j=k;j--;){U v=r[j+d];if(v)for(size_t i=0;i<d;i++)r[j+i]=sub(r[j+i],mul(v,b[i]));}r.resize(d);trim(r);return r;}
 if(bi.size()<k)bi=reverse_inv(b,k);Poly ar(k),iv(bi.begin(),bi.begin()+k);for(size_t i=0;i<k;i++)ar[i]=a[a.size()-1-i];Poly t=pmul(ar,iv);t.resize(k);std::reverse(t.begin(),t.end());Poly prod=pmul(t,b);Poly r(d);for(size_t i=0;i<d;i++)r[i]=sub(a[i],prod[i]);trim(r);return r;
}
Poly roots(const std::vector<U>& x,size_t l,size_t r){if(l==r)return{1};if(r-l==1)return{sub(0,x[l]),1};size_t m=(l+r)/2;return pmul(roots(x,l,m),roots(x,m,r));}
struct Node{size_t l,r;Poly f,bi;int a=-1,b=-1;};
struct Tree{std::vector<Node> t;const std::vector<U>&x;Tree(const std::vector<U>&X):x(X){t.reserve(2*x.size());build(0,x.size());}int build(size_t l,size_t r){int i=t.size();t.push_back({l,r,{},{}});if(r-l==1)t[i].f={sub(0,x[l]),1};else {size_t m=(l+r)/2;int a=build(l,m),b=build(m,r);t[i].a=a;t[i].b=b;t[i].f=pmul(t[a].f,t[b].f);}return i;}
 void eval(int i,const Poly&f,std::vector<U>&out){Node&n=t[i];if(f.empty()){std::fill(out.begin()+n.l,out.begin()+n.r,0);return;}if(f.size()==1){std::fill(out.begin()+n.l,out.begin()+n.r,f[0]);return;}if(n.r-n.l<=16){for(size_t j=n.l;j<n.r;j++){U v=0;for(size_t k=f.size();k--;)v=add(mul(v,x[j]),f[k]);out[j]=v;}return;}Poly r=rem(f,n.f,n.bi);eval(n.a,r,out);eval(n.b,r,out);}
 std::vector<U> evaluate(const Poly&f){std::vector<U>o(x.size());eval(0,f,o);return o;}
};
struct G{int64_t a,b;};G gm(G x,G y){return{x.a*y.a-x.b*y.b,x.a*y.b+x.b*y.a};}G conj(G x){return{x.a,-x.b};}U norm(G x){return U(I(x.a)*x.a+I(x.b)*x.b);}G gd(G x,G y){G z=gm(x,conj(y));int64_t n=norm(y);ck(z.a%n==0&&z.b%n==0,"Gaussian divide");return{z.a/n,z.b/n};}int64_t imod(int64_t x,int64_t p){return (x%p+p)%p;}G primary(G x){for(int i=0;i<4;i++){if(imod(x.a,2)==1&&imod(x.b,2)==0&&imod(x.a+x.b,4)==1)return x;x={-x.b,x.a};}throw std::runtime_error("primary");}
struct Pt{U x=0,y=0;bool inf=true;};U ii;Pt neg(Pt a){if(!a.inf)a.y=sub(0,a.y);return a;}Pt ecadd(Pt a,Pt b){if(a.inf)return b;if(b.inf)return a;if(a.x==b.x&&add(a.y,b.y)==0)return{};U s=a.x==b.x?mul(sub(mul(3,mul(a.x,a.x)),1),inv(add(a.y,a.y))):mul(sub(b.y,a.y),inv(sub(b.x,a.x)));U x=sub(sub(mul(s,s),a.x),b.x);return{x,sub(mul(s,sub(a.x,x)),a.y),false};}
Pt sm(Pt a,int64_t n){if(n<0)return sm(neg(a),-n);Pt r;for(;n;n>>=1,a=ecadd(a,a))if(n&1)r=ecadd(r,a);return r;}Pt cm(Pt a,G g){Pt ia=a;if(!a.inf)ia={sub(0,a.x),mul(ii,a.y),false};return ecadd(sm(a,g.a),sm(ia,g.b));}
U sqrtm(U a){if(!a)return 0;if(powm(a,(q-1)/2)!=1)return q;U d=q-1,s=0;while(!(d&1)){d>>=1;s++;}U z=2;while(powm(z,(q-1)/2)!=q-1)z++;U c=powm(z,d),r=powm(a,(d+1)/2),t=powm(a,d);while(t!=1){U i=1,u=mul(t,t);while(u!=1){u=mul(u,u);i++;ck(i<s,"sqrt");}U b=powm(c,U(1)<<(s-i-1));r=mul(r,b);c=mul(b,b);t=mul(t,c);s=i;}return r;}
std::vector<Pt> table(Pt P,int n){std::vector<Pt> r(n);for(int i=1;i<n;i++)r[i]=ecadd(r[i-1],P);ck(ecadd(r.back(),P).inf,"order");return r;}
struct Case{int p;G P,l,a,pi;U oldz,oldr;int oldlog;};
Case cases[]={{5,{2,1},{1,10},{3,2},{-21759,-11560},599997434,208427701,3},{13,{3,2},{25,52},{2,1},{-114035,-1768},1103197028,5247783254,9},{61,{5,6},{121,244},{2,1},{-5035671,-5068856},32094813054044,39097444815941,53}};
const U old5[6][2]={{108824689,498262991},{117583806,269517630},{599541974,425002249},{247799785,314639711},{545385990,594336210},{138538435,287520582}};
const U old13[6][2]={{6861582224,6145524824},{10875099274,4438877022},{7526559673,6405548221},{6352248080,12470557585},{6374841656,6410343918},{11811678736,10165123263}};
void run(Case c,bool transpose=false){int p=c.p,L=norm(c.l),na=norm(c.a),m=(na-1)/2;q=norm(c.pi);ck(prime(q)&&prime(L)&&prime(na)&&(q-1)%p==0,"primes");G pr=primary(c.pi);ck(pr.a==c.pi.a&&pr.b==c.pi.b,"primary pi");G M=gm(gm({68,0},c.P),c.l),F={c.pi.a-1,c.pi.b};G cof=gd(F,gm(gm(M,c.a),conj(c.P)));ii=mul(red(-I(c.pi.a)),inv(red(c.pi.b)));ck(mul(ii,ii)==q-1,"CM embedding");
 int iP=0;while(imod(c.P.a+c.P.b*iP,p))iP++;auto leg17=[](int x){for(int i=1;i<17;i++)if(i*i%17==x%17)return 1;return -1;};auto theta=[&](G a){int n=norm(a);G b=primary(a);return imod((n%8==1||n%8==7?1:-1)*leg17(n)*(b.a+iP*b.b),p);};ck(theta(c.l)==1&&(L-1)%p==0,"admissible l");int unit=theta(conj(c.P));ck(unit!=0&&unit!=1,"unit root");
 G factors[]={{4,0},{4,1},{4,-1},c.P,c.l,c.a};std::array<Pt,6> gen;U xx=2;for(int j=0;j<6;j++){if(p==5||p==13){auto xy=p==5?old5[j]:old13[j];gen[j]={xy[0],xy[1],false};}else{G co=gd(F,factors[j]);bool found=false;for(int it=0;it<1000;it++){U x=xx++,y=sqrtm(sub(mul(mul(x,x),x),x));if(y==q)continue;Pt P{x,y,false};ck(cm(P,F).inf,"Frobenius");Pt T=cm(P,co);if(T.inf||(j==0&&cm(T,{2,-2}).inf))continue;gen[j]=T;found=true;break;}ck(found,"generator");}Pt P=gen[j];ck(mul(P.y,P.y)==sub(mul(mul(P.x,P.x),P.x),P.x)&&!P.inf&&cm(P,factors[j]).inf,"torsion");if(j==0)ck(!cm(P,{2,-2}).inf,"4-generator");}
 auto A=table(gen[1],17),B=table(gen[2],17),C=table(gen[3],p),D=table(gen[4],L),R=table(gen[5],na);
 std::vector<U> X;std::vector<int> weight;U totalw=0;for(G u: {G{1,0},G{3,2}})for(int a=1;a<17;a++)for(int b=1;b<17;b++){Pt P=ecadd(ecadd(cm(gen[0],u),A[a]),B[b]);int s=(u.a==1?1:-1)*leg17(a*b);for(int k=1;k<p;k++){Pt T=ecadd(P,C[k]);ck(!T.inf,"prefix");X.push_back(T.x);int ch=imod(s*k,p),ic=1;while(ic*ch%p!=1)ic++;weight.push_back(ic);totalw+=ic;}}
 auto xsort=X;std::sort(xsort.begin(),xsort.end());ck(std::adjacent_find(xsort.begin(),xsort.end())==xsort.end(),"prefix x duplicate");
 int primitive=2;std::vector<int> logs(L,-1);for(;;primitive++){std::fill(logs.begin(),logs.end(),-1);int v=1,t=0;for(;t<L-1&&logs[v]==-1;t++){logs[v]=t;v=int(int64_t(v)*primitive%L);}if(t==L-1&&v==1)break;}
 std::vector<std::vector<U>> den(16),num(16);std::vector<U> con(16,1);size_t nonzero=0;for(int d=1;d<=(L-1)/2;d++){int w=(logs[d]*(p==5?4:1))%p;ck(w==(logs[L-d]*(p==5?4:1))%p,"opposite weight");if(!w)continue;nonzero++;Pt P=D[d];U f=1;std::vector<U> rr;for(int k=1;k<=m;k++){f=mul(f,sub(P.x,R[k].x));Pt rp=ecadd(P,R[k]),rm=ecadd(P,neg(R[k]));ck(!rp.inf&&!rm.inf,"disjoint torsion");rr.push_back(rp.x);rr.push_back(rm.x);}ck(f!=0,"theta at auxiliary");for(int b=0;b<16;b++)if(w>>b&1){den[b].push_back(P.x);num[b].insert(num[b].end(),rr.begin(),rr.end());con[b]=mul(con[b],mul(f,f));}}
 auto ftheta=[&](U x){U t=1;for(int k=1;k<=m;k++)t=mul(t,sub(x,R[k].x));return t;};size_t sample=0;for(int t=1;t<=128;t++){Pt a=ecadd(ecadd(cm(gen[0],{1,0}),A[1+t%16]),ecadd(B[1+(7*t)%16],C[1+t%(p-1)]));Pt b=D[1+(101*t)%((L-1)/2)];U left=mul(ftheta(ecadd(a,b).x),ftheta(ecadd(a,neg(b)).x)),right=mul(ftheta(b.x),ftheta(b.x));for(int k=1;k<=m;k++)right=mul(right,mul(sub(a.x,ecadd(b,R[k]).x),sub(a.x,ecadd(b,neg(R[k])).x)));right=mul(right,powm(inv(sub(a.x,b.x)),2*m));ck(left==right&&left!=0,"divisor identity");sample++;}
 std::cout<<"p="<<p<<" q="<<q<<" ell="<<L<<" i="<<ii<<" unitRoot="<<unit<<" cofactor="<<cof.a<<","<<cof.b<<" primitive="<<primitive<<" prefix="<<X.size()<<" nonzeroPairs="<<nonzero<<" pairChecks="<<sample<<"\n";for(int j=0;j<6;j++)std::cout<<"generator "<<j<<" "<<gen[j].x<<" "<<gen[j].y<<"\n";std::cout.flush();
 U acc=1;if(!transpose){Tree tree(X);for(int b=0;b<16;b++){if(den[b].empty())continue;Poly N=roots(num[b],0,num[b].size()),Dpoly=roots(den[b],0,den[b].size());auto nv=tree.evaluate(N),dv=tree.evaluate(Dpoly);U top=1,bot=1;for(size_t k=0;k<X.size();k++){ck(nv[k]&&dv[k],"nonzero evaluation");top=mul(top,powm(nv[k],weight[k]));bot=mul(bot,powm(dv[k],weight[k]));}U ratio=mul(mul(powm(con[b],totalw),top),inv(powm(bot,2*m)));acc=mul(acc,powm(ratio,U(1)<<b));std::cout<<"bit "<<b<<" degN="<<num[b].size()<<" degD="<<den[b].size()<<" ratio="<<ratio<<"\n"<<std::flush;}
 }else{
 std::vector<U> Y,thetaAt;std::vector<int> auxWeight;
 for(int d=1;d<=(L-1)/2;d++){int w=(logs[d]*(p==5?4:1))%p;if(!w)continue;Pt P=D[d];Y.push_back(P.x);thetaAt.push_back(ftheta(P.x));auxWeight.push_back(w);for(int k=1;k<=m;k++){Y.push_back(ecadd(P,R[k]).x);Y.push_back(ecadd(P,neg(R[k])).x);}}
 auto ysort=Y;std::sort(ysort.begin(),ysort.end());ck(std::adjacent_find(ysort.begin(),ysort.end())==ysort.end(),"auxiliary x duplicate");Tree tree(Y);size_t stride=2*m+1;
 for(int b=0;b<16;b++){std::vector<U> rootsA;for(size_t k=0;k<X.size();k++)if(weight[k]>>b&1)rootsA.push_back(X[k]);if(rootsA.empty())continue;Poly P=roots(rootsA,0,rootsA.size());auto vals=tree.evaluate(P);U top=1,bot=1;for(size_t j=0;j<auxWeight.size();j++){size_t i=j*stride;U num=powm(thetaAt[j],2*rootsA.size());ck(vals[i]!=0,"transposed denominator");for(size_t k=1;k<stride;k++){ck(vals[i+k]!=0,"transposed numerator");num=mul(num,vals[i+k]);}top=mul(top,powm(num,auxWeight[j]));bot=mul(bot,powm(vals[i],auxWeight[j]));}U ratio=mul(top,inv(powm(bot,2*m)));acc=mul(acc,powm(ratio,U(1)<<b));std::cout<<"transpose bit "<<b<<" degP="<<rootsA.size()<<" evaluations="<<Y.size()<<" ratio="<<ratio<<"\n"<<std::flush;}
 }
 U z=c.oldz;if(!z){z=1;for(U x=2;z==1;x++)z=powm(x,(q-1)/p);}ck(z!=1&&powm(z,p)==1,"root order");U residue=powm(acc,(q-1)/p);int log=0;while(log<p&&powm(z,log)!=residue)log++;ck(log<p,"residue");if(c.oldz)ck(residue==c.oldr&&log==c.oldlog,"previous residue mismatch");std::cout<<"RESULT p="<<p<<" product="<<acc<<" zeta="<<z<<" residue="<<residue<<" log="<<log<<" nonzero="<<(residue!=1)<<" PASS\n"<<std::flush;
}
int main(int argc,char**argv){try{for(auto c:cases)if(argc==1||std::stoi(argv[1])==c.p)run(c,argc>=3&&std::string(argv[2])=="transpose");}catch(const std::exception&e){std::cerr<<"FAIL "<<e.what()<<"\n";return 1;}}
