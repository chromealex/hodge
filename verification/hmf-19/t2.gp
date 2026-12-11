read("quat.gp"); read("classes.gp");
z = lfun(lfuncreate(y^2-19), -1); print("zeta_K(-1) = ", z, "  ", bestappr(z));
mass = abs(bestappr(z))/2; print("mass O = ", mass);
C = classset(E8, mass, 30); print("h(O) = ", #C);
