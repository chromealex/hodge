/* SU(2) Wilson heat bath + overrelaxation on periodic L^4; block-spin (APE smear + double link)
   and Schwinger-Dyson projected effective Wilson coupling beta_eff = 3<W0>/<|Wvec|^2>,
   W = V * (sum of 6 staples), exact identity at level 0 (sanity check).
   usage: su2beff L beta ntherm nmeas nskip nlevels seed */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct {double a[4];} Q;
static Q qm(Q x,Q y){Q r;r.a[0]=x.a[0]*y.a[0]-x.a[1]*y.a[1]-x.a[2]*y.a[2]-x.a[3]*y.a[3];
 r.a[1]=x.a[0]*y.a[1]+y.a[0]*x.a[1]-(x.a[2]*y.a[3]-x.a[3]*y.a[2]);
 r.a[2]=x.a[0]*y.a[2]+y.a[0]*x.a[2]-(x.a[3]*y.a[1]-x.a[1]*y.a[3]);
 r.a[3]=x.a[0]*y.a[3]+y.a[0]*x.a[3]-(x.a[1]*y.a[2]-x.a[2]*y.a[1]);return r;}
static Q qd(Q x){Q r={{x.a[0],-x.a[1],-x.a[2],-x.a[3]}};return r;}
static Q qadd(Q x,Q y,double c){for(int i=0;i<4;i++)x.a[i]+=c*y.a[i];return x;}
static double qn(Q x){return sqrt(x.a[0]*x.a[0]+x.a[1]*x.a[1]+x.a[2]*x.a[2]+x.a[3]*x.a[3]);}
static Q qs(Q x,double c){for(int i=0;i<4;i++)x.a[i]*=c;return x;}
static unsigned long long rs;
static double ru(){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return ((rs>>11)+0.5)*(1.0/9007199254740992.0);}
typedef struct {int L,V;Q *u;} Lat;
static int L_;static inline int site(int L,int*x){return ((x[0]*L+x[1])*L+x[2])*L+x[3];}
static int nb(int L,int s,int mu,int d){int x[4];int t=s;for(int i=3;i>=0;i--){x[i]=t%L;t/=L;}x[mu]=(x[mu]+d+L)%L;return site(L,x);}
#define U(l,s,mu) ((l)->u[(s)*4+(mu)])
static Q staple(Lat*l,int s,int mu){Q A={{0,0,0,0}};int L=l->L;int sp=nb(L,s,mu,1);
 for(int nu=0;nu<4;nu++){if(nu==mu)continue;int sn=nb(L,s,nu,1),sm=nb(L,s,nu,-1),spm=nb(L,sp,nu,-1);
  /* U_p = U(s,mu) U(s+mu,nu) U(s+nu,mu)^+ U(s,nu)^+ -> staple = U(s+mu,nu)U(s+nu,mu)^+U(s,nu)^+ */
  A=qadd(A,qm(qm(U(l,sp,nu),qd(U(l,sn,mu))),qd(U(l,s,nu))),1);
  A=qadd(A,qm(qm(qd(U(l,spm,nu)),qd(U(l,sm,mu))),U(l,sm,nu)),1);}
 return A;}
static Q randsu2(){Q r;double n;do{for(int i=0;i<4;i++)r.a[i]=2*ru()-1;n=qn(r);}while(n>1||n<1e-3);return qs(r,1/n);}
static double sample_x0(double a){ /* density sqrt(1-x^2) exp(a x) on [-1,1] (Kennedy-Pendleton for large a, else rejection)*/
 if(a>2.0){for(;;){double r1=ru(),r2=ru(),r3=ru();double c=cos(2*M_PI*r2);double l=-(log(r1)+c*c*log(r3))/a;
   if(ru()*ru()<=1-l/2 && 0){} double r4=ru(); if(r4*r4<=1-l/2) return 1-l;}}
 for(;;){double x=2*ru()-1;if(ru()<=sqrt(1-x*x)*exp(a*(x-1)))return x;}}
static void heatbath(Lat*l,double beta,int s,int mu){Q A=staple(l,s,mu);double k=qn(A);
 /* weight exp(beta/2 * ReTr(U A)) = exp(beta k x0) with X=U*Ahat */
 Q Ah=qs(A,1/k);double x0=sample_x0(beta*k);double r=sqrt(fmax(0,1-x0*x0));Q d=randsu2();double dn=sqrt(d.a[1]*d.a[1]+d.a[2]*d.a[2]+d.a[3]*d.a[3]);
 Q X={{x0,r*d.a[1]/dn,r*d.a[2]/dn,r*d.a[3]/dn}};U(l,s,mu)=qm(X,qd(Ah));}
static void overrelax(Lat*l,int s,int mu){Q A=staple(l,s,mu);double k=qn(A);Q W=qs(A,1/k);Q u=U(l,s,mu);U(l,s,mu)=qm(qm(qd(W),qd(u)),qd(W));}
static void reunit(Lat*l){for(int i=0;i<l->V*4;i++)l->u[i]=qs(l->u[i],1/qn(l->u[i]));}
static void sweep(Lat*l,double beta){for(int s=0;s<l->V;s++)for(int mu=0;mu<4;mu++)heatbath(l,beta,s,mu);
 for(int k=0;k<3;k++)for(int s=0;s<l->V;s++)for(int mu=0;mu<4;mu++)overrelax(l,s,mu);reunit(l);}
static void measure(Lat*l,double*plaq,double*w0,double*w2){double P=0,a=0,b=0;
 for(int s=0;s<l->V;s++)for(int mu=0;mu<4;mu++){Q A=staple(l,s,mu);Q W=qm(U(l,s,mu),A);a+=W.a[0];b+=W.a[1]*W.a[1]+W.a[2]*W.a[2]+W.a[3]*W.a[3];P+=W.a[0];}
 *plaq=P/(l->V*4*6.0);*w0=a/(l->V*4.0);*w2=b/(l->V*4.0);}
static Lat* alloc(int L){Lat*l=malloc(sizeof(Lat));l->L=L;l->V=L*L*L*L;l->u=malloc(sizeof(Q)*l->V*4);return l;}
static Lat* block(Lat*l,int nape,double alpha){ /* APE smearing (all 4 dirs) then V = proj(U'(x,mu) U'(x+mu,mu)) on even sublattice */
 int L=l->L;Lat*t=alloc(L);memcpy(t->u,l->u,sizeof(Q)*l->V*4);Lat*t2=alloc(L);
 for(int it=0;it<nape;it++){for(int s=0;s<t->V;s++)for(int mu=0;mu<4;mu++){Q A=staple(t,s,mu);Q n=qadd(qs(U(t,s,mu),1-alpha),qd(A),alpha/6.0);U(t2,s,mu)=qs(n,1/qn(n));}
  Q*sw=t->u;t->u=t2->u;t2->u=sw;}
 Lat*b=alloc(L/2);for(int s=0;s<b->V;s++){int x[4];int q=s;for(int i=3;i>=0;i--){x[i]=(q%(L/2))*2;q/=(L/2);}int fs=site(L,x);
  for(int mu=0;mu<4;mu++){Q v=qm(U(t,fs,mu),U(t,nb(L,fs,mu,1),mu));U(b,s,mu)=qs(v,1/qn(v));}}
 free(t->u);free(t);free(t2->u);free(t2);return b;}
int main(int argc,char**argv){int L=atoi(argv[1]);double beta=atof(argv[2]);int nth=atoi(argv[3]),nm=atoi(argv[4]),nsk=atoi(argv[5]),nlev=atoi(argv[6]);rs=88172645463325252ULL^(unsigned long long)atoi(argv[7])*2654435761ULL;
 int nape=argc>8?atoi(argv[8]):2;double alpha=argc>9?atof(argv[9]):0.5;
 Lat*l=alloc(L);for(int i=0;i<l->V*4;i++)l->u[i]=randsu2();
 for(int i=0;i<nth;i++)sweep(l,beta);
 double S[8][3]={{0}},S2[8][2]={{0}};
 for(int m=0;m<nm;m++){for(int i=0;i<nsk;i++)sweep(l,beta);Lat*c=l;
  for(int lev=0;lev<nlev;lev++){double p,a,b;measure(c,&p,&a,&b);S[lev][0]+=p;S[lev][1]+=a;S[lev][2]+=b;double be=3*a/b;S2[lev][0]+=be;S2[lev][1]+=be*be;
   if(lev<nlev-1){Lat*n=block(c,nape,alpha);if(c!=l){free(c->u);free(c);}c=n;}}
  if(c!=l){free(c->u);free(c);} }
 for(int lev=0;lev<nlev;lev++){double be=3*S[lev][1]/S[lev][2];double mb=S2[lev][0]/nm,sd=sqrt(fmax(0,S2[lev][1]/nm-mb*mb)/nm);
  printf("L=%d beta=%.3f level=%d b=%d plaq=%.5f beta_eff=%.4f (+-%.4f)\n",L,beta,lev,1<<lev,S[lev][0]/nm,be,sd);}
 return 0;}
