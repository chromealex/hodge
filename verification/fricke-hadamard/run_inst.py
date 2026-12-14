import sys
from instanton import instantons
for X in sys.argv[1:]:
    print(X, list(instantons(X,6).values()))
