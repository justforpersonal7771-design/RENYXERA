import sys
sys.stdout.reconfigure(encoding="utf-8")
def sim(R, F, pol, init=None):
    mem = list(init or []); load = {p: -1 - k for k, p in enumerate(mem)}; last = dict(load); faults = []; stack = list(mem)
    for i, p in enumerate(R):
        if p in mem:
            last[p] = i; continue
        faults.append(i)
        if len(mem) < F:
            mem.append(p)
        else:
            if pol == "FIFO": v = min(mem, key=lambda q: load[q])
            elif pol == "LRU": v = min(mem, key=lambda q: last[q])
            elif pol == "MRU": v = max(mem, key=lambda q: last[q])
            elif pol == "LIFO": v = max(mem, key=lambda q: load[q])
            else:
                def nx(q):
                    for j in range(i + 1, len(R)):
                        if R[j] == q: return j
                    return 10**9
                v = max(mem, key=nx)
            mem[mem.index(v)] = p
        load[p] = i; last[p] = i
    return faults, mem
r93 = [1,2,3,4,1,3,5,2,1,5,4,3,2,3]
for pol in ("LRU","FIFO"): f,m=sim(r93,4,pol); print("1993-21",pol,len(f),[r93[i] for i in f],"final",sorted(m))
r=[1,2,1,3,7,4,5,6,3,1]; o=len(sim(r,3,"OPT")[0]); l=len(sim(r,3,"LRU")[0]); print("2007-82 OPT",o,"LRU",l,"diff",l-o,sim(r,3,"OPT")[0])
r=list(range(1,101))+list(range(100,0,-1)); print("2010-24 FIFO4",len(sim(r,4,"FIFO")[0]))
r=[1,2,3,2,4,1,3,2,4,1]; print("2012-42",{p:len(sim(r,3,p)[0]) for p in ("LRU","FIFO","OPT")})
r=[1,2,3,4,2,1,5,3,2,4,6]; print("2014-33s1 OPT",len(sim(r,3,"OPT")[0]))
r=list(range(1,101))*3; init=list(range(101,121)); print("2014-33s2",{p:len(sim(r,20,p,init)[0]) for p in ("OPT","LRU","FIFO","LIFO","MRU")})
r=[4,7,6,1,7,6,1,2,7,2]; print("2014-20s3 LRU3",len(sim(r,3,"LRU")[0]))
r=[3,8,2,3,9,1,6,3,8,9,3,6,2,1,3]; print("2015-47",{p:len(sim(r,5,p)[0]) for p in ("FIFO","LRU")})
r=list(range(1,21))*2; print("2016-49",{p:len(sim(r,10,p)[0]) for p in ("LIFO","OPT")})
ad=[100,200,430,499,510,530,560,120,220,240,260,320,410]; mem=None; fl=0; lo=None
for a in ad:
    if mem is None or not(mem<=a<=mem+99): mem=a; fl+=1
print("2007IT-12",fl)
for p in [x/1000 for x in range(1,1000)]:
    t=(1-p)*1+p*((1-p)*100+p*(100+300))
    if abs(t-3)<0.0035: print("2007IT-58 p~",p,t)
ad=[0,4,8,20,24,36,44,12,68,72,80,84,28,32,88,92]; pgs=[a//16 for a in ad]; f,m=sim(pgs,4,"LRU"); print("2008IT-41",pgs,len(f),sorted(m))
print("2021-48 KB", (1024+2+1)*4)
