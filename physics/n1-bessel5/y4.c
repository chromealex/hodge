#include <stdio.h>
#include <stdlib.h>
int main(int argc,char**argv){int p=atoi(argv[1]); int *inv=malloc(p*sizeof(int)), *leg=malloc(p*sizeof(int));
for(int a=1;a<p;a++){for(int b=1;b<p;b++) if((long)a*b%p==1){inv[a]=b;break;}}
for(int a=0;a<p;a++) leg[a]=-1; leg[0]=0; for(int a=1;a<p;a++) leg[(long)a*a%p]=1;
long long s=0; // x5=1 (scaling), sum over x1..x4 in F*
for(int a=1;a<p;a++)for(int b=1;b<p;b++)for(int c=1;c<p;c++)for(int d=1;d<p;d++){
 int S=(a+b+c+d+1)%p; int T=(inv[a]+inv[b]+inv[c]+inv[d]+1)%p; s+=leg[(long)S*T%p];}
printf("%d %lld\n",p,s); return 0;}
