// QM-T2: LOCAL block heat-bath dynamics in a cube of n^4 blocks (side l) with FROZEN exterior links.
// Derived from bp.c (block-Poincare MC). Estimates the local gap gamma_n of HAMILTONIAN-QM-PROOFS.md QM-3/QM-7.
// Measures integrated autocorrelation times of slow gauge-invariant observables
// under random-translate block resampling (approximated by n_in inner HB+OR sweeps).
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <stdint.h>
typedef struct {double a0,a1,a2,a3;} Q; // SU(2) = a0 + i a.sigma
static int L, V, G; // G=2 su2, G=1 u1
static double beta; static Q *U; static double *T; // U for su2, T angles for u1
static uint64_t rs=88172645463325252ULL;
static inline uint64_t xr(){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return rs;}
static inline double ur(){return (xr()>>11)*(1.0/9007199254740992.0);}
static inline int idx(int *x){return ((x[0]*L+x[1])*L+x[2])*L+x[3];}
static int *nb; // nb[site*8+mu] forward, +4 backward
static inline Q qm(Q a,Q b){Q c; c.a0=a.a0*b.a0-a.a1*b.a1-a.a2*b.a2-a.a3*b.a3;
 c.a1=a.a0*b.a1+a.a1*b.a0-a.a2*b.a3+a.a3*b.a2; c.a2=a.a0*b.a2+a.a2*b.a0-a.a3*b.a1+a.a1*b.a3;
 c.a3=a.a0*b.a3+a.a3*b.a0-a.a1*b.a2+a.a2*b.a1; return c;}
static inline Q qd(Q a){Q c={a.a0,-a.a1,-a.a2,-a.a3};return c;}
static inline Q qa(Q a,Q b){Q c={a.a0+b.a0,a.a1+b.a1,a.a2+b.a2,a.a3+b.a3};return c;}
// staple sum for link (s,mu): sum over nu of U_nu(s+mu) U_mu(s+nu)^+ U_nu(s)^+ + backward
static Q staple(int s,int mu){Q S={0,0,0,0};
 for(int nu=0;nu<4;nu++){ if(nu==mu)continue; int sp=nb[s*8+mu], sn=nb[s*8+nu], sb=nb[s*8+4+nu], spb=nb[sp*8+4+nu];
  Q t=qm(qm(U[sp*4+nu],qd(U[sn*4+mu])),qd(U[s*4+nu])); S=qa(S,t);
  Q u=qm(qm(qd(U[spb*4+nu]),qd(U[sb*4+mu])),U[sb*4+nu]); S=qa(S,u);} return S;}
static double ustaple(int s,int mu,double *ph){double re=0,im=0;
 for(int nu=0;nu<4;nu++){ if(nu==mu)continue; int sp=nb[s*8+mu], sn=nb[s*8+nu], sb=nb[s*8+4+nu], spb=nb[sp*8+4+nu];
  double a=T[sp*4+nu]-T[sn*4+mu]-T[s*4+nu]; re+=cos(a); im+=sin(a);
  double b=-T[spb*4+nu]-T[sb*4+mu]+T[sb*4+nu]; re+=cos(b); im+=sin(b);}
 // action term beta*cos(theta + a): sum gives R cos(theta - phi) with phi=-atan2(im,re)
 *ph=-atan2(im,re); return sqrt(re*re+im*im);}
// SU(2) heatbath (Kennedy-Pendleton), weight exp(beta/2 Re tr(U S)) with S staple sum
static void hb_su2(int s,int mu){Q S=staple(s,mu); double k=sqrt(S.a0*S.a0+S.a1*S.a1+S.a2*S.a2+S.a3*S.a3);
 if(k<1e-12){return;} Q V={S.a0/k,S.a1/k,S.a2/k,S.a3/k}; // U S = X  -> U = X V^+ ; weight exp(beta k x0)
 double bk=beta*k, x0; // Re tr(US)/2 = k * x0 ; action beta*(1/2)ReTr -> exp(bk x0)
 for(;;){ double r1=1-ur(), r2=1-ur(), r3=ur(); double c=cos(2*M_PI*r3);
  double d=-(log(r1)+c*c*log(r2))/bk; double r4=ur(); if(r4*r4<=1-0.5*d){x0=1-d;break;} }
 double r=sqrt(fmax(0,1-x0*x0)); double ct=2*ur()-1, st=sqrt(1-ct*ct), phi=2*M_PI*ur();
 Q X={x0,r*st*cos(phi),r*st*sin(phi),r*ct}; Q Vd=qd(V); U[s*4+mu]=qm(X,Vd);}
static void or_su2(int s,int mu){Q S=staple(s,mu); double k=sqrt(S.a0*S.a0+S.a1*S.a1+S.a2*S.a2+S.a3*S.a3);
 if(k<1e-12)return; Q W={S.a0/k,-S.a1/k,-S.a2/k,-S.a3/k}; // W = S^+/k, reflect: U' = W U^+ W
 U[s*4+mu]=qm(qm(W,qd(U[s*4+mu])),W);}
// U(1): weight exp(beta*R cos(theta-phi)); von Mises sampler (Best-Fisher)
static double vonmises(double k){ if(k<1e-8) return 2*M_PI*ur()-M_PI;
 double tau=1+sqrt(1+4*k*k), rho=(tau-sqrt(2*tau))/(2*k), r=(1+rho*rho)/(2*rho), f;
 for(;;){ double u1=ur(),u2=ur(),z=cos(M_PI*u1); f=(1+r*z)/(r+z); double c=k*(r-f);
  if(c*(2-c)-u2>0 || log(c/u2)+1-c>=0) break; }
 double th=acos(fmax(-1,fmin(1,f))); return ur()<0.5?th:-th;}
static void hb_u1(int s,int mu){double ph; double R=ustaple(s,mu,&ph); T[s*4+mu]=ph+vonmises(beta*R);}
static void or_u1(int s,int mu){double ph; ustaple(s,mu,&ph); T[s*4+mu]=2*ph-T[s*4+mu];}
static void upd(int s,int mu,int hb){ if(G==2){ if(hb)hb_su2(s,mu); else or_su2(s,mu);} else { if(hb)hb_u1(s,mu); else or_u1(s,mu);} }
static void sweep(int hb){for(int s=0;s<V;s++)for(int mu=0;mu<4;mu++)upd(s,mu,hb);}
// block update: cube side l at origin o, internal links (both ends inside)
static void block(int *o,int l,int nin){ int x[4];
 for(int it=0;it<nin;it++) for(int pass=0;pass<3;pass++){
  for(int i0=0;i0<l;i0++)for(int i1=0;i1<l;i1++)for(int i2=0;i2<l;i2++)for(int i3=0;i3<l;i3++){
   int c[4]={i0,i1,i2,i3}; for(int d=0;d<4;d++) x[d]=(o[d]+c[d])%L; int s=idx(x);
   for(int mu=0;mu<4;mu++){ if(c[mu]==l-1) continue; upd(s,mu,pass==0);} } } }
static double plaq(int s,int mu,int nu){ int sp=nb[s*8+mu], sn=nb[s*8+nu];
 if(G==2){Q P=qm(qm(qm(U[s*4+mu],U[sp*4+nu]),qd(U[sn*4+mu])),qd(U[s*4+nu])); return 1-P.a0;}
 else return 1-cos(T[s*4+mu]+T[sp*4+nu]-T[sn*4+mu]-T[s*4+nu]);}
static double plaqsin(int s,int mu,int nu){ int sp=nb[s*8+mu], sn=nb[s*8+nu];
 return sin(T[s*4+mu]+T[sp*4+nu]-T[sn*4+mu]-T[s*4+nu]);}


static int N,l,O0; // region = closed cube [O0, O0+N*l]^4 (site coords), blocks = closed cubes side l, stride l
static inline int inreg(int *c){for(int d=0;d<4;d++){ if(c[d]<O0||c[d]>O0+N*l) return 0;} return 1;}
// link (x,mu) belongs to closed block with origin o iff both endpoints in [o,o+l]^4
static void block_local(int *o,int nin){ int x[4];
 for(int it=0;it<nin;it++) for(int pass=0;pass<3;pass++)
  for(int i0=0;i0<=l;i0++)for(int i1=0;i1<=l;i1++)for(int i2=0;i2<=l;i2++)for(int i3=0;i3<=l;i3++){
   int c[4]={i0,i1,i2,i3}; for(int d=0;d<4;d++) x[d]=o[d]+c[d]; int s=idx(x);
   for(int mu=0;mu<4;mu++){ if(c[mu]==l) continue; upd(s,mu,pass==0);} } }
#define NO 5
static void meas(double *o){ int x[4]; double E=0,S=0,F=0,W=0; int ne=0,nw=0; double R=N*l;
 for(int s=0;s<V;s++){ int t=s; x[3]=t%L;t/=L;x[2]=t%L;t/=L;x[1]=t%L;t/=L;x[0]=t;
  int ok=1; for(int d=0;d<4;d++) if(x[d]<O0||x[d]>=O0+N*l) ok=0; if(!ok) continue;
  // lowest Dirichlet-type profile in direction 0 and 1
  double pr=sin(M_PI*(x[0]-O0+0.5)/R)*sin(M_PI*(x[1]-O0+0.5)/R);
  for(int mu=0;mu<4;mu++)for(int nu=mu+1;nu<4;nu++){ double e=plaq(s,mu,nu); E+=e; S+=pr*e; ne++;}
  if(G==1){ double p4=sin(M_PI*(x[0]-O0+0.5)/R)*sin(M_PI*(x[1]-O0+0.5)/R)*sin(M_PI*(x[2]-O0+0.5)/R)*sin(M_PI*(x[3]-O0+0.5)/R); F+=p4*plaqsin(s,0,1);}
 }
 o[0]=E/ne; o[1]=S/sqrt(ne); o[2]=F/sqrt(ne/6.0);
 // 2x2 Wilson loops in (2,3) plane inside region
 for(int s=0;s<V;s++){ int t=s; x[3]=t%L;t/=L;x[2]=t%L;t/=L;x[1]=t%L;t/=L;x[0]=t; int ok=1;
  for(int d=0;d<4;d++){ int hi=(d>=2)?O0+N*l-2:O0+N*l; if(x[d]<O0||x[d]>hi) ok=0;} if(!ok) continue;
  int path[8]={2,2,3,3,6,6,7,7};
  if(G==2){ Q P={1,0,0,0}; int y=s; for(int k=0;k<8;k++){int d=path[k]; if(d<4){P=qm(P,U[y*4+d]); y=nb[y*8+d];} else {int dd=d-4; y=nb[y*8+4+dd]; P=qm(P,qd(U[y*4+dd]));}} W+=P.a0; }
  else { double a=0; int y=s; for(int k=0;k<8;k++){int d=path[k]; if(d<4){a+=T[y*4+d]; y=nb[y*8+d];} else {int dd=d-4; y=nb[y*8+4+dd]; a-=T[y*4+dd];}} W+=cos(a);} nw++; }
 o[3]=W/nw;
 { int h=(N*l)/2; if(h<1)h=1; int c0[4]; for(int d=0;d<4;d++) c0[d]=O0+(N*l-h)/2; int y=idx(c0);
   if(G==2){ Q P={1,0,0,0}; for(int k=0;k<h;k++){P=qm(P,U[y*4+0]);y=nb[y*8+0];} for(int k=0;k<h;k++){P=qm(P,U[y*4+1]);y=nb[y*8+1];}
     for(int k=0;k<h;k++){y=nb[y*8+4+0];P=qm(P,qd(U[y*4+0]));} for(int k=0;k<h;k++){y=nb[y*8+4+1];P=qm(P,qd(U[y*4+1]));} o[4]=P.a0; }
   else { double a=0; for(int k=0;k<h;k++){a+=T[y*4+0];y=nb[y*8+0];} for(int k=0;k<h;k++){a+=T[y*4+1];y=nb[y*8+1];}
     for(int k=0;k<h;k++){y=nb[y*8+4+0];a-=T[y*4+0];} for(int k=0;k<h;k++){y=nb[y*8+4+1];a-=T[y*4+1];} o[4]=cos(a); } } }
static double tauint(double *a,int n){ double m=0; for(int i=0;i<n;i++)m+=a[i]; m/=n; double c0=0; for(int i=0;i<n;i++)c0+=(a[i]-m)*(a[i]-m); c0/=n;
 if(c0<=0) return 0; double tau=0.5; for(int t=1;t<n/4;t++){ double c=0; for(int i=0;i+t<n;i++)c+=(a[i]-m)*(a[i+t]-m); c/=(n-t); tau+=c/c0; if(t>=6*tau) break;} return tau;}
int main(int argc,char**argv){ if(argc<10){fprintf(stderr,"usage: G beta l N nin ntherm nunits seed bc(0 typical,1 cold,2 hot) [margin]\n");return 1;}
 G=atoi(argv[1]); beta=atof(argv[2]); l=atoi(argv[3]); N=atoi(argv[4]); int nin=atoi(argv[5]), nth=atoi(argv[6]), nu=atoi(argv[7]);
 rs^=strtoull(argv[8],0,10)*2654435761ULL; for(int i=0;i<20;i++)xr(); int bc=atoi(argv[9]); int mg=argc>10?atoi(argv[10]):2;
 O0=mg; L=N*l+2*mg; V=L*L*L*L; nb=malloc(sizeof(int)*V*8); int x[4];
 for(int s=0;s<V;s++){int t=s; x[3]=t%L;t/=L;x[2]=t%L;t/=L;x[1]=t%L;t/=L;x[0]=t;
  for(int mu=0;mu<4;mu++){int y[4]; memcpy(y,x,sizeof y); y[mu]=(y[mu]+1)%L; nb[s*8+mu]=idx(y); memcpy(y,x,sizeof y); y[mu]=(y[mu]+L-1)%L; nb[s*8+4+mu]=idx(y);} }
 if(G==2){U=malloc(sizeof(Q)*V*4); for(int i=0;i<V*4;i++){Q q={1,0,0,0};U[i]=q;}} else {T=calloc(V*4,sizeof(double));}
 // boundary conditions: typical = equilibrate whole periodic torus; hot = random exterior; cold = identity exterior
 if(bc==0) for(int i=0;i<nth;i++){sweep(1);sweep(0);sweep(0);}
 if(bc==2){ for(int i=0;i<V*4;i++){ if(G==2){double a[4],n2=0; for(int k=0;k<4;k++){double u1=ur(),u2=ur(); a[k]=sqrt(-2*log(1-u1))*cos(2*M_PI*u2); n2+=a[k]*a[k];} n2=sqrt(n2); Q q={a[0]/n2,a[1]/n2,a[2]/n2,a[3]/n2}; U[i]=q;} else T[i]=2*M_PI*ur()-M_PI; } }
 int nbk=N*N*N*N; int (*bo)[4]=malloc(sizeof(int[4])*nbk); for(int b=0;b<nbk;b++){int t=b; for(int d=3;d>=0;d--){bo[b][d]=O0+(t%N)*l; t/=N;}}
 // thermalize interior with local dynamics
 for(int i=0;i<nth;i++) for(int b=0;b<nbk;b++){ block_local(bo[xr()%nbk],1);} 
 double *ob=malloc(sizeof(double)*NO*nu);
 for(int u=0;u<nu;u++){ for(int b=0;b<nbk;b++) block_local(bo[xr()%nbk],nin); double o[NO]; meas(o); for(int k=0;k<NO;k++) ob[k*nu+u]=o[k]; }
 printf("G=%d beta=%.3f l=%d N=%d nin=%d bc=%d units=%d <E>=%.5f",G,beta,l,N,nin,bc,nu,ob[0]);
 const char* nm[NO]={"E","Sk","Fk4","W22","Wbig"}; for(int k=0;k<5;k++){ if(k==2&&G==2) continue; printf("  tau[%s]=%.2f",nm[k],tauint(ob+k*nu,nu)); } printf("\n");
 if(getenv("TS")){ char fn[256]; snprintf(fn,sizeof fn,"lts_G%d_b%.2f_l%d_N%d_bc%d_s%s.txt",G,beta,l,N,bc,argv[8]); FILE*f=fopen(fn,"w"); for(int u=0;u<nu;u++){for(int k=0;k<5;k++)fprintf(f,"%.8g ",ob[k*nu+u]); fprintf(f,"\n");} fclose(f);} return 0;}
