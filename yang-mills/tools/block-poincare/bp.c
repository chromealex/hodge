// Block heat-bath dynamics for 4D SU(2) / U(1) Wilson lattice gauge theory.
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

static Q *Ws, *Wt;
static Q link_s(Q*A,int s,int mu){return A[s*4+mu];}
static void ape(Q*A,Q*B,double al){ // B = proj(A + al*sum staples)
 for(int s=0;s<V;s++)for(int mu=0;mu<4;mu++){ Q S={0,0,0,0};
  for(int nu=0;nu<4;nu++){ if(nu==mu)continue; int sp=nb[s*8+mu], sn=nb[s*8+nu], sb=nb[s*8+4+nu], spb=nb[sp*8+4+nu];
   S=qa(S,qm(qm(A[s*4+nu],A[sn*4+mu]),qd(A[sp*4+nu])));
   S=qa(S,qm(qm(qd(A[sb*4+nu]),A[sb*4+mu]),A[spb*4+nu])); }
  Q X={A[s*4+mu].a0+al*S.a0,A[s*4+mu].a1+al*S.a1,A[s*4+mu].a2+al*S.a2,A[s*4+mu].a3+al*S.a3};
  double n=sqrt(X.a0*X.a0+X.a1*X.a1+X.a2*X.a2+X.a3*X.a3); Q Y={X.a0/n,X.a1/n,X.a2/n,X.a3/n}; B[s*4+mu]=Y; } }
static Q pl(Q*A,int s,int mu,int nu){int sp=nb[s*8+mu], sn=nb[s*8+nu]; return qm(qm(qm(A[s*4+mu],A[sp*4+nu]),qd(A[sn*4+mu])),qd(A[s*4+nu]));}
static void clov(Q*A,int s,int mu,int nu,double*b){ // imaginary part of clover average
 int sm=nb[s*8+4+mu], sn=nb[s*8+4+nu], smn=nb[sm*8+4+nu];
 Q c1=pl(A,s,mu,nu); Q c2=qm(qm(qm(A[s*4+nu],qd(A[nb[sm*8+nu]*4+mu])),qd(A[sm*4+nu])),A[sm*4+mu]);
 Q c3=qm(qm(qm(qd(A[sm*4+mu]),qd(A[smn*4+nu])),A[smn*4+mu]),A[sn*4+nu]);
 Q c4=qm(qm(qm(qd(A[sn*4+nu]),A[sn*4+mu]),A[nb[sn*8+mu]*4+nu]),qd(A[s*4+mu]));
 b[0]=(c1.a1+c2.a1+c3.a1+c4.a1)/4; b[1]=(c1.a2+c2.a2+c3.a2+c4.a2)/4; b[2]=(c1.a3+c2.a3+c3.a3+c4.a3)/4;}
static double topq(int nape){ if(!Ws){Ws=malloc(sizeof(Q)*V*4);Wt=malloc(sizeof(Q)*V*4);} memcpy(Ws,U,sizeof(Q)*V*4);
 for(int i=0;i<nape;i++){ape(Ws,Wt,0.45); Q*t=Ws;Ws=Wt;Wt=t;}
 double q=0; for(int s=0;s<V;s++){ double b01[3],b23[3],b02[3],b13[3],b03[3],b12[3];
  clov(Ws,s,0,1,b01);clov(Ws,s,2,3,b23);clov(Ws,s,0,2,b02);clov(Ws,s,1,3,b13);clov(Ws,s,0,3,b03);clov(Ws,s,1,2,b12);
  q+= (b01[0]*b23[0]+b01[1]*b23[1]+b01[2]*b23[2]) - (b02[0]*b13[0]+b02[1]*b13[1]+b02[2]*b13[2]) + (b03[0]*b12[0]+b03[1]*b12[1]+b03[2]*b12[2]); }
 return q/(2*M_PI*M_PI)*4;}
static double poly(){ double P=0; int n=0; for(int s=0;s<V;s++){ int t=s; int x0=t/(L*L*L); if(x0!=0)continue; Q R={1,0,0,0}; int y=s; for(int k=0;k<L;k++){R=qm(R,U[y*4+0]); y=nb[y*8+0];} P+=R.a0; n++;} return P/n;}
static int LL; static int QON=0;
static double wloop(int l){ double W=0; int cnt=0; for(int s=0;s<V;s+=5) for(int mu=0;mu<4;mu++)for(int nu=mu+1;nu<4;nu++){
  if(G==2){Q P={1,0,0,0}; int y=s; for(int k=0;k<l;k++){P=qm(P,U[y*4+mu]);y=nb[y*8+mu];} for(int k=0;k<l;k++){P=qm(P,U[y*4+nu]);y=nb[y*8+nu];}
   for(int k=0;k<l;k++){y=nb[y*8+4+mu];P=qm(P,qd(U[y*4+mu]));} for(int k=0;k<l;k++){y=nb[y*8+4+nu];P=qm(P,qd(U[y*4+nu]));} W+=P.a0;}
  else {double a=0; int y=s; for(int k=0;k<l;k++){a+=T[y*4+mu];y=nb[y*8+mu];} for(int k=0;k<l;k++){a+=T[y*4+nu];y=nb[y*8+nu];}
   for(int k=0;k<l;k++){y=nb[y*8+4+mu];a-=T[y*4+mu];} for(int k=0;k<l;k++){y=nb[y*8+4+nu];a-=T[y*4+nu];} W+=cos(a);} cnt++;} return W/cnt;}
#define NOBS 7
static void measure(double *o){ double E=0,Ek=0,Fk=0; int x[4];
 for(int s=0;s<V;s++){ int t=s; x[3]=t%L;t/=L;x[2]=t%L;t/=L;x[1]=t%L;t/=L;x[0]=t;
  double ck=cos(2*M_PI*x[0]/L);
  for(int mu=0;mu<4;mu++)for(int nu=mu+1;nu<4;nu++){ double e=plaq(s,mu,nu); E+=e; Ek+=ck*e; }
  if(G==1) Fk+=ck*plaqsin(s,0,1); }
 o[0]=E/(6.0*V); o[1]=Ek/sqrt(V); o[2]=Fk/sqrt(V);
 // spatial-ish Wilson loop 2x2 in (1,2) plane averaged: cheap proxy for scale l loops
 double W=0; int cnt=0;
 for(int s=0;s<V;s+=7){ // subsample
  if(G==2){ Q P={1,0,0,0}; int y=s; int path[8]={1,1,2,2,5,5,6,6};
   for(int k=0;k<8;k++){int d=path[k]; if(d<4){P=qm(P,U[y*4+d]); y=nb[y*8+d];} else {int dd=d-4; y=nb[y*8+4+dd]; P=qm(P,qd(U[y*4+dd]));}} W+=P.a0; }
  else { double a=0; int y=s; int path[8]={1,1,2,2,5,5,6,6};
   for(int k=0;k<8;k++){int d=path[k]; if(d<4){a+=T[y*4+d]; y=nb[y*8+d];} else {int dd=d-4; y=nb[y*8+4+dd]; a-=T[y*4+dd];}} W+=cos(a);} cnt++; }
 o[3]=W/cnt; o[4]=wloop(LL); o[5]=(G==2)?poly():0; o[6]=(G==2 && QON)?topq(QON):0; }
static double tauint(double *a,int n){ double m=0; for(int i=0;i<n;i++)m+=a[i]; m/=n; double c0=0; for(int i=0;i<n;i++)c0+=(a[i]-m)*(a[i]-m); c0/=n;
 if(c0<=0) return 0; double tau=0.5; for(int t=1;t<n/4;t++){ double c=0; for(int i=0;i+t<n;i++)c+=(a[i]-m)*(a[i+t]-m); c/=(n-t); tau+=c/c0; if(t>=6*tau) break;} return tau;}
int main(int argc,char**argv){ if(argc<9){fprintf(stderr,"usage: G L beta l nin ntherm nunits seed [mode]\n");return 1;}
 G=atoi(argv[1]); L=atoi(argv[2]); beta=atof(argv[3]); int l=atoi(argv[4]), nin=atoi(argv[5]), nth=atoi(argv[6]), nu=atoi(argv[7]); rs^=strtoull(argv[8],0,10)*2654435761ULL; for(int i=0;i<20;i++)xr();
 int mode=argc>9?atoi(argv[9]):0; QON=argc>10?atoi(argv[10]):0; LL=l; // 0 block dynamics, 1 local sweeps (control: 1 unit = 1 HB sweep)
 V=L*L*L*L; nb=malloc(sizeof(int)*V*8); int x[4];
 for(int s=0;s<V;s++){int t=s; x[3]=t%L;t/=L;x[2]=t%L;t/=L;x[1]=t%L;t/=L;x[0]=t;
  for(int mu=0;mu<4;mu++){int y[4]; memcpy(y,x,sizeof y); y[mu]=(y[mu]+1)%L; nb[s*8+mu]=idx(y); memcpy(y,x,sizeof y); y[mu]=(y[mu]+L-1)%L; nb[s*8+4+mu]=idx(y);} }
 if(G==2){U=malloc(sizeof(Q)*V*4); for(int i=0;i<V*4;i++){Q q={1,0,0,0};U[i]=q;}} else {T=calloc(V*4,sizeof(double));}
 for(int i=0;i<nth;i++){sweep(1);sweep(0);sweep(0);}
 double *ob=malloc(sizeof(double)*NOBS*nu); int nblk=(V+ (l*l*l*l)-1)/(l*l*l*l);
 for(int u=0;u<nu;u++){
  if(mode==0){ for(int b=0;b<nblk;b++){int o[4]; for(int d=0;d<4;d++)o[d]=xr()%L; block(o,l,nin);} }
  else { sweep(1); }
  double o[NOBS]; measure(o); for(int k=0;k<NOBS;k++) ob[k*nu+u]=o[k]; }
 printf("G=%d L=%d beta=%.3f l=%d nin=%d mode=%d units=%d  <E>=%.5f",G,L,beta,l,nin,mode,nu, ob[0]);
 const char* nm[NOBS]={"E","Ek","Fk","W22","Wll","P","Q"};
 for(int k=0;k<NOBS;k++){ if(k==2&&G==2) continue; if(k>=5&&G==1) continue; if(k==6&&!QON) continue; printf("  tau[%s]=%.2f",nm[k],tauint(ob+k*nu,nu)); } if(getenv("TS")){ char fn[256]; snprintf(fn,sizeof fn,"ts_G%d_L%d_b%.2f_l%d_n%d_s%s.txt",G,L,beta,l,nin,argv[8]); FILE*f=fopen(fn,"w"); for(int u=0;u<nu;u++){for(int k=0;k<NOBS;k++)fprintf(f,"%.8g ",ob[k*nu+u]); fprintf(f,"\n");} fclose(f);} if(QON){double q2=0; for(int u=0;u<nu;u++) q2+=ob[6*nu+u]*ob[6*nu+u]; printf("  <Q^2>=%.3f",q2/nu);} printf("\n"); if(getenv("DUMPQ")) for(int u=0;u<nu;u++) fprintf(stderr,"%.3f\n",ob[6*nu+u]); return 0;}
