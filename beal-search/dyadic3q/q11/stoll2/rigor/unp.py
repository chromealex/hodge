import pickle
class U(pickle.Unpickler):
    def find_class(self, mod, name):
        if mod.startswith('sage'):
            def mk(*a):
                if len(a)==1 and isinstance(a[0],(bytes,str)):
                    s=a[0]; s=s.decode() if isinstance(s,bytes) else s
                    return int(s,32)
                return int(*a)
            return mk
        return super().find_class(mod,name)
def load(p): return U(open(p,'rb')).load()
