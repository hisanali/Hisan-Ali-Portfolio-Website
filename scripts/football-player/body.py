# Shapes the original athlete: CC0 MakeHuman base mesh + our own mix of CC0 targets.
import mh,numpy as np
def make():
    b=mh.base();P=b['P'];t=lambda n,w:mh.target(P,n,w)
    def lr(n,w,w2=None): t(n.replace('*','l'),w); t(n.replace('*','r'),w if w2 is None else w2)
    m='macrodetails/'
    t(m+'caucasian-male-young',.58);t(m+'african-male-young',.24);t(m+'asian-male-young',.18)
    # lean, muscular build
    t(m+'universal-male-young-maxmuscle-averageweight',.42);t(m+'universal-male-young-maxmuscle-minweight',.18)
    t(m+'universal-male-young-averagemuscle-averageweight',.25);t(m+'universal-male-young-averagemuscle-minweight',.15)
    t(m+'proportions/male-young-maxmuscle-averageweight-idealproportions',.45)
    # face
    F=[('head/head-rectangular',.28),('head/head-oval',.2),('head/head-fat-decr',.42),('head/head-age-incr',.22),
       ('forehead/forehead-trans-backward',.12),('forehead/forehead-scale-vert-decr',.12),
       ('eyebrows/eyebrows-trans-forward',.38),('eyebrows/eyebrows-trans-down',.22),('eyebrows/eyebrows-angle-down',.12),
       ('nose/nose-scale-depth-incr',.22),('nose/nose-width1-decr',.15),('nose/nose-hump-incr',.3),('nose/nose-scale-horiz-incr',.12),('nose/nose-point-width-incr',.15),
       ('mouth/mouth-scale-horiz-incr',.18),('mouth/mouth-lowerlip-volume-incr',.12),('mouth/mouth-laugh-lines-in',.15),
       ('chin/chin-bones-incr',.3),('chin/chin-width-incr',.22),('chin/chin-prominent-incr',.22),('chin/chin-cleft-incr',.2),
       ('neck/neck-scale-horiz-incr',.25),('neck/neck-scale-depth-incr',.15)]
    for n,w in F:t(n,w)
    lr('cheek/*-cheek-bones-incr',.35,.3);lr('cheek/*-cheek-volume-decr',.38);lr('cheek/*-cheek-inner-decr',.2)
    lr('eyes/*-eye-height2-decr',.22,.27);lr('eyes/*-eye-scale-decr',.12);lr('eyes/*-eye-eyefold-down',.25);lr('eyes/*-eye-bag-incr',.12);lr('ears/*-ear-wing-incr',.2)
    b['P']=P;b['W']=mh.dense(b)
    r=b['rig'];C=r['cubes']
    def pt(d): 
        i=d.get('mean') or C[d['cube']]
        if isinstance(i[0],list) if isinstance(i,list) else False: i=i[0]
        if isinstance(i,list) and len(i)==2 and 'mean' not in d: i=range(i[0],i[1]+1)
        return P[list(i)].mean(0)
    b['head']=np.array([pt(x['head']) for x in r['bones']]);b['tail']=np.array([pt(x['tail']) for x in r['bones']])
    b['names']=[x['name'] for x in r['bones']];b['parent']=[x['parent'] for x in r['bones']]
    return b
if __name__=='__main__':
    b=make();r=b['rig'];print(list(r['cubes'].items())[:2],[x for x in r['bones'] if 'mean' in x['head']][:1])
    used=np.unique(b['src']);Q=b['P'][used];print('height dm',Q.min(0),Q.max(0))
    for n,h,t in zip(b['names'],b['head'],b['tail']):
        if n[-2:]!='_r' and '_0' not in n or 'spine' in n: print(n,h.round(2),t.round(2))
