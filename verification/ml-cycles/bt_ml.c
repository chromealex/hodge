// Block-torus rational-curve scanner (generalises missing-lemma/cycle/fp/rc_full.c to all hypergeometric
// families with a 4-dim block-torus model  Z_c = { sum_{i in B} y_i = 1 (each block B),  prod y_i^{m_i} = c }).
// A rational curve: y_i = c_i P_i(t) / (cQ_B Q_B(t)), P_i, Q_B monic products of (t - t_j) over a support of k points
// (0, 1, inf, tau_1, ...), all of block degree D_B; identity sum_{i in B} c_i P_i = cQ_B Q_B; product condition
// sum_i m_i (b_i - q_B) = 0 as divisors.  Type = (q_B, b_i). Free parameters f = (k-3) + sum_B (kerdim_B - 1).
// For each type with 1 <= f <= 2 scan all support configs and kernel points over F_p, histogram c = prod (c_i/cQ)^m.
// Surfaces existing only at one c show as a spike (f=1: all mass at c0; f=2: level curve splits, N(c0) ~ 2p).
// usage: bt_scan "m-spec" "degrees" k p shard nshard "targets z (a/b, comma)" [maxconfigs]
//   m-spec e.g. "1,1,1|1,1,1,1"  degrees e.g. "4,4"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <math.h>
typedef int64_t ll;
static char **onlyl=NULL; static int nonly=0;
#define MAXB 6
#define MAXN 7
#define MAXK 6
#define MAXV 512
static ll p; static int K, NB, nsz[MAXB], mm[MAXB][MAXN], DB[MAXB];
static int nvec[11]; static signed char vec[11][1100][MAXK];
static ll md(ll a){a%=p;return a<0?a+p:a;}
static ll pw(ll a,ll e){ll r=1;a=md(a);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
static ll inv(ll a){return pw(a,p-2);}
static int PAIR=0; static ll pS,pN;
static int wt(int j){ return (PAIR&&j==3)?2:1; }
static void gen(int D,int j,int rem,signed char*cur){ if(j==K-1){ if(rem%wt(j)) return; cur[j]=rem/wt(j); memcpy(vec[D][nvec[D]++],cur,K); return;} for(int a=0;a*wt(j)<=rem;a++){cur[j]=a; gen(D,j+1,rem-a*wt(j),cur);} }
// polynomial of exponent vector e (point 2 = infinity)
static void poly_of(const signed char*e,int D,const ll*pts,ll*out){ for(int i=0;i<=D;i++) out[i]=0; out[0]=1; int deg=0;
  for(int j=0;j<K;j++){ if(j==2) continue; if(PAIR&&j==3){ for(int r=0;r<e[j];r++){ for(int i=deg+2;i>=0;i--){ ll v=(i>1?out[i-2]:0)-pS*(i>0?out[i-1]:0)+pN*out[i]; out[i]=md(v);} deg+=2; } continue; } for(int r=0;r<e[j];r++){ for(int i=deg+1;i>=0;i--){ ll v=(i>0?out[i-1]:0)-pts[j]*out[i]; out[i]=md(v);} deg++; } } }
// kernel of (D+1) x (n+1) matrix: columns P_0..P_{n-1}, -Q.  returns dim, basis in kb[dim][n+1]
static int kernel(int B,const signed char q[],const signed char b[][MAXK],const ll*pts,ll kb[][MAXN+1]){
  int n=nsz[B],D=DB[B],cols=n+1,rows=D+1; ll M[16][MAXN+1], col[16];
  for(int c=0;c<cols;c++){ poly_of(c<n?b[c]:q,D,pts,col); for(int r=0;r<rows;r++) M[r][c]=(c<n)?col[r]:md(-col[r]); }
  int pc[MAXN+1],np=0; for(int c=0;c<cols;c++) pc[c]=-1;
  for(int c=0;c<cols&&np<rows;c++){ int pr=-1; for(int r=np;r<rows;r++) if(M[r][c]){pr=r;break;} if(pr<0) continue;
    for(int q2=0;q2<cols;q2++){ll t=M[np][q2];M[np][q2]=M[pr][q2];M[pr][q2]=t;} ll iv=inv(M[np][c]); for(int q2=0;q2<cols;q2++) M[np][q2]=M[np][q2]*iv%p;
    for(int r=0;r<rows;r++) if(r!=np&&M[r][c]){ ll f=M[r][c]; for(int q2=0;q2<cols;q2++) M[r][q2]=md(M[r][q2]-f*M[np][q2]); }
    pc[c]=np++; }
  int nf=0; for(int c=0;c<cols;c++) if(pc[c]<0){ for(int c2=0;c2<cols;c2++) kb[nf][c2]=0; kb[nf][c]=1;
      for(int c2=0;c2<cols;c2++) if(pc[c2]>=0) kb[nf][c2]=md(-M[pc[c2]][c]); nf++; }
  return nf; }
// ---------- block configs ----------
typedef struct { short q; short b[MAXN]; signed char kd; int delta[MAXK]; } cfg_t;
static cfg_t *cf[MAXB]; static long ncf[MAXB], capcf[MAXB];
static ll tpts[MAXK]; // random support for the generic test
static int FMX;
static void push_cfg(int B,cfg_t*c){ if(ncf[B]==capcf[B]){capcf[B]=capcf[B]?capcf[B]*2:1024; cf[B]=realloc(cf[B],capcf[B]*sizeof(cfg_t));} cf[B][ncf[B]++]=*c; }
static int test_cfg(int B,cfg_t*c){ // generic kernel: dim and full support. returns kd or -1
  signed char q[MAXK], b[MAXN][MAXK]; int D=DB[B]; memcpy(q,vec[D][c->q],K); for(int i=0;i<nsz[B];i++) memcpy(b[i],vec[D][c->b[i]],K);
  ll kb[MAXN+1][MAXN+1]; int kd=kernel(B,q,b,tpts,kb); if(kd==0) return -1;
  for(int j=0;j<=nsz[B];j++){ int nz=0; for(int r=0;r<kd;r++) if(kb[r][j]) nz=1; if(!nz) return -1; }
  return kd; }
static void enum_block(int B,int i,cfg_t*c,int start){
  int n=nsz[B],D=DB[B];
  if(i==n){ int allc=1; for(int j=0;j<n;j++) if(c->b[j]!=c->q) allc=0; if(allc) return;
    int kd=test_cfg(B,c); if(kd<0) return; if(kd-1>FMX) return; c->kd=kd;
    for(int j=0;j<K;j++){ int s=0; for(int t=0;t<n;t++) s+=mm[B][t]*(vec[D][c->b[t]][j]-vec[D][c->q][j]); c->delta[j]=s; }
    push_cfg(B,c); return; }
  int st=(i>0&&mm[B][i]==mm[B][i-1])?start:0;
  static int part[MAXK];
  int w=0; for(int t=0;t<n;t++) w+=mm[B][t];
  for(int v=st;v<nvec[D];v++){ c->b[i]=v;
    if(NB==1){ int ok=1; for(int j=0;j<K;j++){ int s=part[j]+mm[B][i]*vec[D][v][j]; int rem=0; for(int t=i+1;t<n;t++) rem+=0; if(s>w*vec[D][c->q][j]) ok=0; }
      if(!ok) continue; if(i==n-1){ for(int j=0;j<K;j++) if(part[j]+mm[B][i]*vec[D][v][j]!=w*vec[D][c->q][j]) ok=0; if(!ok) continue; }
      for(int j=0;j<K;j++) part[j]+=mm[B][i]*vec[D][v][j]; enum_block(B,i+1,c,v); for(int j=0;j<K;j++) part[j]-=mm[B][i]*vec[D][v][j]; }
    else enum_block(B,i+1,c,v); }
}
// ---------- types ----------
static int curcfg[MAXB]; static long ntypes=0,nscan=0; static int shard,nshard; static ll maxconf;
static ll targ[16]; static int ntarg; static char *targs[16];
static ll *H;
// canonical key
typedef struct { unsigned char v[64]; } key_t2;
static int perm[130][MAXK], nperm;
static long hcap=0, hn=0; static key_t2 *hset; static char *hused;
static uint64_t hk(key_t2*k){ uint64_t h=1469598103934665603ULL; for(int i=0;i<64;i++){h^=k->v[i]; h*=1099511628211ULL;} return h; }
static int hinsert(key_t2*k){ if(hn*2>=hcap){ long oc=hcap; key_t2*os=hset; char*ou=hused; hcap=hcap?hcap*2:1<<20; hset=calloc(hcap,sizeof(key_t2)); hused=calloc(hcap,1); hn=0;
    for(long i=0;i<oc;i++) if(ou[i]) hinsert(&os[i]); free(os); free(ou);} uint64_t h=hk(k)%hcap; while(hused[h]){ if(!memcmp(&hset[h],k,sizeof(key_t2))) return 0; h=(h+1)%hcap;} hused[h]=1; hset[h]=*k; hn++; return 1; }
static int cmpb(const void*a,const void*b){ return memcmp(a,b,MAXK); }
static void make_key(key_t2*key,int pi){
  // per block: q then sorted b's grouped by m (m groups contiguous by spec assumption)
  memset(key,0,sizeof(*key)); int pos=0;
  unsigned char blk[MAXB][MAXN+1][MAXK];
  for(int B=0;B<NB;B++){ int D=DB[B]; cfg_t*c=&cf[B][curcfg[B]]; memset(blk[B],0,sizeof(blk[B]));
    for(int j=0;j<K;j++) blk[B][0][j]=vec[D][c->q][perm[pi][j]];
    for(int i=0;i<nsz[B];i++) for(int j=0;j<K;j++) blk[B][1+i][j]=vec[D][c->b[i]][perm[pi][j]];
    int s=0; while(s<nsz[B]){ int e=s; while(e+1<nsz[B]&&mm[B][e+1]==mm[B][s]) e++; qsort(blk[B][1+s],e-s+1,MAXK,cmpb); s=e+1; } }
  // identical blocks: sort blocks with same spec (spec identical & degree identical)
  for(int B=0;B<NB;B++) for(int B2=B+1;B2<NB;B2++){ int same=nsz[B]==nsz[B2]&&DB[B]==DB[B2]&&!memcmp(mm[B],mm[B2],sizeof(int)*nsz[B]);
      if(same && memcmp(blk[B2],blk[B],(nsz[B]+1)*MAXK)<0){ unsigned char t[MAXN+1][MAXK]; memcpy(t,blk[B],sizeof(t)); memcpy(blk[B],blk[B2],sizeof(t)); memcpy(blk[B2],t,sizeof(t)); } }
  for(int B=0;B<NB;B++) for(int i=0;i<=nsz[B];i++) for(int j=0;j<K;j++) if(pos<64) key->v[pos++]=blk[B][i][j];
}
static char lastcanon[80];
static int canonical_new(){ key_t2 best,k; make_key(&best,0); for(int t=1;t<nperm;t++){ if(PAIR&&perm[t][3]!=3) continue; make_key(&k,t); if(memcmp(&k,&best,sizeof(k))<0) best=k; }
  int L=K*(nsz[0]+1); for(int i=0;i<L&&i<64;i++) lastcanon[i]='0'+best.v[i]; lastcanon[L<64?L:64]=0; return hinsert(&best); }
// scan one type
static ll vals[MAXB][70000]; static int nvals[MAXB];
static void combine(int B,ll acc){ if(B==NB){ H[acc]++; return; } for(int i=0;i<nvals[B];i++) combine(B+1,acc*vals[B][i]%p); }
static void print_type(FILE*o){ fprintf(o,"k=%d",K); for(int B=0;B<NB;B++){ cfg_t*c=&cf[B][curcfg[B]]; int D=DB[B]; fprintf(o," |q="); for(int j=0;j<K;j++) fprintf(o,"%d",vec[D][c->q][j]); fprintf(o," b=");
    for(int i=0;i<nsz[B];i++){ for(int j=0;j<K;j++) fprintf(o,"%d",vec[D][c->b[i]][j]); if(i<nsz[B]-1) fprintf(o,","); } } }
static void scan_type(){
  memset(H,0,p*sizeof(ll)); ll tot=0; int nfree=K-3; ll ncfg=1; for(int q=0;q<nfree;q++) ncfg*=p;
  signed char q[MAXB][MAXK], b[MAXB][MAXN][MAXK];
  int kdg[MAXB]; for(int B=0;B<NB;B++){ cfg_t*c=&cf[B][curcfg[B]]; int D=DB[B]; memcpy(q[B],vec[D][c->q],K); for(int i=0;i<nsz[B];i++) memcpy(b[B][i],vec[D][c->b[i]],K); kdg[B]=c->kd; }
  if(PAIR) ncfg=ncfg*p;
  for(ll ci=0;ci<ncfg;ci++){
    ll pts[MAXK]; pts[0]=0; pts[1]=1; pts[2]=-1; ll r=ci; int bad=0;
    if(PAIR){ pS=r%p; r/=p; pN=r%p; r/=p; ll d=md(pS*pS-4*pN); if(d==0||pw(d,(p-1)/2)==1) continue; pts[3]=-5;
      for(int z=4;z<K;z++){ pts[z]=r%p; r/=p; if(pts[z]<2) bad=1; for(int z2=4;z2<z;z2++) if(pts[z2]==pts[z]) bad=1; } }
    else for(int z=0;z<nfree;z++){ pts[3+z]=r%p; r/=p; if(pts[3+z]<2) bad=1; for(int z2=0;z2<z;z2++) if(pts[3+z2]==pts[3+z]) bad=1; }
    if(bad) continue;
    for(int B=0;B<NB;B++){ ll kb[MAXN+1][MAXN+1]; int kd=kernel(B,q[B],b[B],pts,kb); nvals[B]=0; if(kd!=kdg[B]) break;
      int n=nsz[B]; ll cnt=1; for(int z=1;z<kd;z++) cnt*=p;
      // projective points: leading coefficient 1 at position of first free basis vector + all lower-dim strata
      for(int lead=0;lead<kd;lead++){ ll c2=1; for(int z=lead+1;z<kd;z++) c2*=p;
        for(ll idx=0;idx<c2;idx++){ ll fv[MAXN+1]; for(int z=0;z<kd;z++) fv[z]=0; fv[lead]=1; ll rr=idx; for(int z=lead+1;z<kd;z++){ fv[z]=rr%p; rr/=p; }
          ll cc[MAXN+1]; int zero=0; for(int j=0;j<=n;j++){ ll v=0; for(int z=0;z<kd;z++) v+=kb[z][j]*fv[z]; cc[j]=md(v); if(!cc[j]) zero=1; }
          if(zero) continue; ll iq=inv(cc[n]); ll val=1; for(int j=0;j<n;j++) val=val*pw(cc[j]*iq%p,mm[B][j])%p; vals[B][nvals[B]++]=val; } }
      if(!nvals[B]) break; }
    int ok=1; for(int B=0;B<NB;B++) if(!nvals[B]) ok=0; if(!ok) continue;
    ll before=0; for(int B=0,t=1;B<NB;B++) t*=nvals[B];
    combine(0,1);
  }
  for(ll c=1;c<p;c++) tot+=H[c];
  nscan++; if(!tot) return;
  double mean=(double)tot/(p-1), var=0; for(ll c=1;c<p;c++){ double d=H[c]-mean; var+=d*d; } double sd=sqrt(var/(p-1)); if(sd<1e-9) sd=1e-9;
  ll nsup=0; for(ll c=1;c<p;c++) if(H[c]) nsup++; double msup=(double)tot/nsup;
  ll best=1; for(ll c=1;c<p;c++) if(H[c]>H[best]) best=c; double zb=(H[best]-mean)/sd;
  int interesting = zb>6.0; double zt[16]; for(int t=0;t<ntarg;t++){ zt[t]=(H[targ[t]]-mean)/sd; if(zt[t]>3.5 && H[targ[t]]>1.5*mean) interesting=1; if(mean>=50 && H[targ[t]]<0.35*mean) interesting=1; }
  if(!interesting && !nonly && !getenv("ALL")) return;
  printf("T "); print_type(stdout); int ff=K-3+PAIR; for(int B=0;B<NB;B++) ff+=cf[B][curcfg[B]].kd-1; printf(" f=%d tot=%ld mean=%.1f sd=%.1f nsup=%ld msup=%.2f max=%ld:%ld:%.1f targ=",ff,(long)tot,mean,sd,(long)nsup,msup,(long)best,(long)H[best],zb);
  for(int t=0;t<ntarg;t++) printf("%s:%ld:%.1f ",targs[t],(long)H[targ[t]],zt[t]); printf("\n"); fflush(stdout);
}

static void found_type(){
  int f=K-3+PAIR; for(int B=0;B<NB;B++) f+=cf[B][curcfg[B]].kd-1; if(f<1||f>FMX) return;
  if(!canonical_new()) return;
  if(nonly){ int ok=0; for(int i=0;i<nonly;i++) if(!strcmp(lastcanon,onlyl[i])) ok=1; if(!ok) return; }
  ntypes++; if(getenv("LIST")){ print_type(stdout); printf(" f=%d\n",f); return; } if(ntypes%nshard!=shard) return; if(maxconf==0) return;
  scan_type();
}
// combination of blocks: brute force over blocks 0..NB-2 with delta accumulation, last block via hash on delta
typedef struct { int d[MAXK]; long idx; } dent;
static dent *dh; static long dhn, dhcap; static long *dhead; static long *dnext; static long dbuck;
static uint64_t dhash(const int*d){ uint64_t h=7; for(int j=0;j<K;j++) h=h*1000003ULL+(uint64_t)(d[j]+100000); return h; }
static int accd[MAXK];
static void rec_blocks(int B,int facc){
  if(B==NB-1){ int need[MAXK]; for(int j=0;j<K;j++) need[j]=-accd[j]; uint64_t h=dhash(need)%dbuck;
    for(long e=dhead[h];e>=0;e=dnext[e]) if(!memcmp(dh[e].d,need,sizeof(int)*K)){ curcfg[B]=dh[e].idx; if(facc+cf[B][curcfg[B]].kd-1<=FMX) found_type(); }
    return; }
  for(long i=0;i<ncf[B];i++){ int f2=facc+cf[B][i].kd-1; if(f2>FMX) continue; curcfg[B]=i; for(int j=0;j<K;j++) accd[j]+=cf[B][i].delta[j]; rec_blocks(B+1,f2); for(int j=0;j<K;j++) accd[j]-=cf[B][i].delta[j]; }
}
int main(int argc,char**argv){
  // parse spec
  char spec[256]; strcpy(spec,argv[1]); NB=0; char*sv; char*blk=strtok_r(spec,"|",&sv);
  while(blk){ nsz[NB]=0; char*s2; char*tk=strtok_r(blk,",",&s2); while(tk){ mm[NB][nsz[NB]++]=atoi(tk); tk=strtok_r(NULL,",",&s2);} NB++; blk=strtok_r(NULL,"|",&sv); }
  char dg[64]; strcpy(dg,argv[2]); { char*s3; char*tk=strtok_r(dg,",",&s3); for(int B=0;B<NB;B++){ DB[B]=atoi(tk); char*t2=strtok_r(NULL,",",&s3); if(t2) tk=t2; } }
  if(getenv("PAIR")) PAIR=1;
  if(getenv("ONLY")){ FILE*f=fopen(getenv("ONLY"),"r"); char ln[512]; onlyl=malloc(100000*sizeof(char*)); while(fgets(ln,512,f)){ ln[strcspn(ln,"\n")]=0; if(ln[0]) onlyl[nonly++]=strdup(ln);} fclose(f); }
  K=atoi(argv[3]); p=atoll(argv[4]); shard=atoi(argv[5]); nshard=atoi(argv[6]); maxconf=argc>8?atoll(argv[8]):1; FMX=2;
  if(getenv("FMAX")) FMX=atoi(getenv("FMAX"));
  // C = prod_B N_B^N_B / prod m^m ; targets c = z / C mod p
  ll Cn=1,Cd=1; for(int B=0;B<NB;B++){ int N=0; for(int i=0;i<nsz[B];i++) N+=mm[B][i]; Cn=Cn*pw(N,N)%p; for(int i=0;i<nsz[B];i++) Cd=Cd*pw(mm[B][i],mm[B][i])%p; }
  ll Cinv=Cd*inv(Cn)%p;
  char tg[512]; strcpy(tg,argv[7]); char*s4; char*tk=strtok_r(tg,",",&s4); ntarg=0;
  while(tk){ targs[ntarg]=strdup(tk); ll a,bb; if(strchr(tk,'/')) sscanf(tk,"%ld/%ld",&a,&bb); else {sscanf(tk,"%ld",&a); bb=1;} targ[ntarg]=md(a)*inv(md(bb))%p*Cinv%p; ntarg++; tk=strtok_r(NULL,",",&s4); }
  for(int D=0;D<11;D++){ signed char cur[MAXK]; nvec[D]=0; gen(D,0,D,cur); }
  // perms of K
  { int a[MAXK]; for(int i=0;i<K;i++) a[i]=i; nperm=0; // generate all perms lexicographically
    int idx[MAXK]={0}; memcpy(perm[nperm++],a,sizeof(a)); int i=0; while(i<K){ if(idx[i]<i){ int s=(i%2==0)?0:idx[i]; int t=a[s];a[s]=a[i];a[i]=t; memcpy(perm[nperm++],a,sizeof(a)); idx[i]++; i=0;} else {idx[i]=0;i++;} } }
  // random generic support for tests (mod p itself; use p for consistency, large p recommended for count mode)
  srand(12345); for(int j=0;j<K;j++) tpts[j]=j==0?0:(j==1?1:(j==2?-1:2+rand()%(p-3))); if(PAIR){ do{ pS=rand()%p; pN=rand()%p; }while(pw(md(pS*pS-4*pN),(p-1)/2)!=p-1); }
  for(int B=0;B<NB;B++){ cfg_t c; memset(&c,0,sizeof(c)); for(int qv=0;qv<nvec[DB[B]];qv++){ c.q=qv; enum_block(B,0,&c,0);} fprintf(stderr,"block %d: %ld configs\n",B,ncf[B]); }
  // hash last block by delta
  int L=NB-1; dbuck=ncf[L]*2+1; dhead=malloc(dbuck*sizeof(long)); dnext=malloc((ncf[L]+1)*sizeof(long)); dh=malloc((ncf[L]+1)*sizeof(dent));
  for(long i=0;i<dbuck;i++) dhead[i]=-1; for(long i=0;i<ncf[L];i++){ memcpy(dh[i].d,cf[L][i].delta,sizeof(int)*K); dh[i].idx=i; uint64_t h=dhash(dh[i].d)%dbuck; dnext[i]=dhead[h]; dhead[h]=i; }
  H=calloc(p,sizeof(ll)); memset(accd,0,sizeof(accd));
  rec_blocks(0,0);
  fprintf(stderr,"types=%ld scanned=%ld\n",ntypes,nscan); printf("DONE types=%ld scanned=%ld\n",ntypes,nscan);
  return 0; }
