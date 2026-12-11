read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp"); read("eichler.gp"); read("classes2.gp");
r = eichler8(); Eo = r[1];
t0 = getabstime(); CK = classset2(Eo, 152, 6); print("h(E) = ", #CK[1], " time ", (getabstime()-t0)/1000., " s");
write("classesE8.txt", CK);
