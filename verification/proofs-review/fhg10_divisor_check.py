# FHG-10 step 1: the finite singular points of W on the s-line, D_f = {0, +-1/4, t*/y1, t*/y2}, t*=1/(12 sqrt3),
# y_i roots of 27r^2-9r+1: all pairwise differences and all points (and their inverses, for collisions with oo) have norm 2^a 3^b.
import cypari2; pari=cypari2.Pari()
pari('K=nfinit(y^4-y^2+1); s3=Mod(2*y-y^3,K.pol); m3=Mod(2*y^2-1,K.pol); ts=1/(12*s3)')
pari('y1=(9+3*m3)/54; y2=(9-3*m3)/54')   # sqrt(-27)=3*sqrt(-3)
print('check roots:', pari('[27*y1^2-9*y1+1, 27*y2^2-9*y2+1]'))
pari('Pts=[1/4,-1/4,ts/y1,ts/y2]')
pari('Ds=concat(Pts, concat(vector(4,i,1/Pts[i]), [Pts[i]-Pts[j] | i<-[1..4]; j<-[1..4], i<j]))')
print([str(pari(f'factor(abs(norm(Ds[{k}])))')) for k in range(1,int(pari('#Ds'))+1)])
