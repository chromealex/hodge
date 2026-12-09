// SU(2) Wilson lattice on T x S x C x C with 't Hooft twist in (2,3) plane (dirs 2,3 compact, size C).
// Twist: plaquettes in plane (2,3) at x2=C-1,x3=C-1 have sign -1. Heat bath + overrelaxation.
// Measures zero-momentum spatial-plaquette energy correlator along dir 0 (time).
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
typedef struct {double a0,a1,a2,a3;} Q;
static int D[4], V, TW; static double beta; static Q *U; static int *nb;
static uint64_t rs=88172645463325252ULL;
static inline uint64_t xr(){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return rs;}
static inline double ur(){return (xr()>>11)*(1.0/9007199254740992.0);}
static inline Q qm(Q a,Q b){Q c; c.a0=a.a0*b.a0-a.a1*b.a1-a.a2*b.a2-a.a3*b.a3;
 c.a1=a.a0*b.a1+a.a1*b.a0-a.a2*b.a3+a.a3*b.a2; c.a2=a.a0*b.a2+a.a2*b.a0-a.a3*b.a1+a.a1*b.a3;
 c.a3=a.a0*b.a3+a.a3*b.a0-a.a1*b.a2+a.a2*b.a1; return c;}
static inline Q qd(Q a){Q c={a.a0,-a.a1,-a.a2,-a.a3};return c;}
static int *co; // coords
static inline double sgn(int s,int mu,int nu){ // sign of plaquette at site s in plane mu,nu
 if(!TW) return 1; int a=mu<nu?mu:nu, b=mu<nu?nu:mu; if(a==2&&b==3&&co[s*4+2]==D[2]-1&&co[s*4+3]==D[3]-1) return -1; return 1;}
static Q staple(int s,int mu){Q S={0,0,0,0};
 for(int nu=0;nu<4;nu++){ if(nu==mu)continue; int sp=nb[s*8+mu], sn=nb[s*8+nu], sb=nb[s*8+4+nu], spb=nb[sp*8+4+nu];
  Q t=qm(qm(U[sp*4+nu],qd(U[sn*4+mu])),qd(U[s*4+nu])); double g=sgn(s,mu,nu);
  S.a0+=g*t.a0;S.a1+=g*t.a1;S.a2+=g*t.a2;S.a3+=g*t.a3;
  Q u=qm(qm(qd(U[spb*4+nu]),qd(U[sb*4+mu])),U[sb*4+nu]); g=sgn(sb,mu,nu);
  S.a0+=g*u.a0;S.a1+=g*u.a1;S.a2+=g*u.a2;S.a3+=g*u.a3;} return S;}
static void hb(int s,int mu){Q S=staple(s,mu); double k=sqrt(S.a0*S.a0+S.a1*S.a1+S.a2*S.a2+S.a3*S.a3);
 if(k<1e-12)return; Q W={S.a0/k,S.a1/k,S.a2/k,S.a3/k}; double bk=beta*k,x0;
 for(;;){double r1=1-ur(),r2=1-ur(),r3=ur(); double c=cos(2*M_PI*r3); double d=-(log(r1)+c*c*log(r2))/bk;
  double r4=ur(); if(r4*r4<=1-0.5*d){x0=1-d;break;}}
 double r=sqrt(fmax(0,1-x0*x0)); double ct=2*ur()-1, st=sqrt(1-ct*ct), ph=2*M_PI*ur();
 Q X={x0,r*st*cos(ph),r*st*sin(ph),r*ct}; U[s*4+mu]=qm(X,qd(W));}
static void ovr(int s,int mu){Q S=staple(s,mu); double k=sqrt(S.a0*S.a0+S.a1*S.a1+S.a2*S.a2+S.a3*S.a3);
 if(k<1e-12)return; Q W={S.a0/k,-S.a1/k,-S.a2/k,-S.a3/k}; U[s*4+mu]=qm(qm(W,qd(U[s*4+mu])),W);}
static double plaq(int s,int mu,int nu){int sp=nb[s*8+mu],sn=nb[s*8+nu];
 Q p=qm(qm(U[s*4+mu],U[sp*4+nu]),qm(qd(U[sn*4+mu]),qd(U[s*4+nu]))); return sgn(s,mu,nu)*p.a0;}
static Q *Us;
static Q sstaple(Q *W,int s,int mu){Q S={0,0,0,0};
 for(int nu=1;nu<4;nu++){ if(nu==mu)continue; int sp=nb[s*8+mu], sn=nb[s*8+nu], sb=nb[s*8+4+nu], spb=nb[sp*8+4+nu];
  // forward staple W_nu(s) W_mu(s+nu) W_nu(s+mu)^+ ; sign of plaquette (s,mu,nu)
  Q t=qm(qm(W[s*4+nu],W[sn*4+mu]),qd(W[sp*4+nu])); double g=sgn(s,mu,nu);
  S.a0+=g*t.a0;S.a1+=g*t.a1;S.a2+=g*t.a2;S.a3+=g*t.a3;
  Q u=qm(qm(qd(W[sb*4+nu]),W[sb*4+mu]),W[spb*4+nu]); g=sgn(sb,mu,nu);
  S.a0+=g*u.a0;S.a1+=g*u.a1;S.a2+=g*u.a2;S.a3+=g*u.a3;} return S;}
static void ape(int n,double al){ Q *tmp=malloc(sizeof(Q)*V*4);
 for(int i=0;i<V*4;i++)Us[i]=U[i];
 for(int k=0;k<n;k++){ for(int s=0;s<V;s++)for(int mu=1;mu<4;mu++){Q S=sstaple(Us,s,mu); Q u=Us[s*4+mu];
   Q r={(1-al)*u.a0+al/4*S.a0,(1-al)*u.a1+al/4*S.a1,(1-al)*u.a2+al/4*S.a2,(1-al)*u.a3+al/4*S.a3};
   double nn=sqrt(r.a0*r.a0+r.a1*r.a1+r.a2*r.a2+r.a3*r.a3); r.a0/=nn;r.a1/=nn;r.a2/=nn;r.a3/=nn; tmp[s*4+mu]=r;}
  for(int s=0;s<V;s++)for(int mu=1;mu<4;mu++)Us[s*4+mu]=tmp[s*4+mu];}
 free(tmp);}
static double splaq(int s,int mu,int nu){int sp=nb[s*8+mu],sn=nb[s*8+nu];
 Q p=qm(qm(Us[s*4+mu],Us[sp*4+nu]),qm(qd(Us[sn*4+mu]),qd(Us[s*4+nu]))); return sgn(s,mu,nu)*p.a0;}
int main(int argc,char**argv){
 D[0]=atoi(argv[1]); D[1]=atoi(argv[2]); D[2]=D[3]=atoi(argv[3]); beta=atof(argv[4]); TW=atoi(argv[5]);
 int ntherm=atoi(argv[6]), nmeas=atoi(argv[7]); rs^=(uint64_t)atoi(argv[8])*2654435761ULL; for(int i=0;i<20;i++)xr();
 V=D[0]*D[1]*D[2]*D[3]; U=malloc(sizeof(Q)*V*4); Us=malloc(sizeof(Q)*V*4); nb=malloc(sizeof(int)*V*8); co=malloc(sizeof(int)*V*4);
 for(int s=0;s<V;s++){int x[4],r=s; for(int d=3;d>=0;d--){x[d]=r%D[d];r/=D[d];} for(int d=0;d<4;d++)co[s*4+d]=x[d];
  for(int d=0;d<4;d++){int y[4]={x[0],x[1],x[2],x[3]}; y[d]=(x[d]+1)%D[d]; int t=((y[0]*D[1]+y[1])*D[2]+y[2])*D[3]+y[3]; nb[s*8+d]=t;
   y[d]=(x[d]-1+D[d])%D[d]; t=((y[0]*D[1]+y[1])*D[2]+y[2])*D[3]+y[3]; nb[s*8+4+d]=t;}}
 for(int i=0;i<V*4;i++){Q one={1,0,0,0}; U[i]=one;}
 int T=D[0]; double *E=malloc(sizeof(double)*T);
 for(int it=0;it<ntherm+nmeas;it++){
  for(int s=0;s<V;s++)for(int mu=0;mu<4;mu++)hb(s,mu);
  for(int k=0;k<3;k++)for(int s=0;s<V;s++)for(int mu=0;mu<4;mu++)ovr(s,mu);
  if(it<ntherm)continue;
  int lev[3]={0,4,8}; double al=0.5;
  for(int l=0;l<3;l++){ ape(lev[l],al);
   for(int t=0;t<T;t++)E[t]=0;
   for(int s=0;s<V;s++){ int t=co[s*4]; E[t]+=splaq(s,1,2)+splaq(s,1,3)+splaq(s,2,3);}
   for(int t=0;t<T;t++)printf("%.10f ",E[t]);}
  printf("\n");}
 return 0;}
