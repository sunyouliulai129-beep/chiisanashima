from script import L,CHARS
try:
    from script import META
except ImportError:
    META={}
def build():
    clockOf=[];timerOf=[];rulesOf=[];boardOf=[];c=META.get('clock','月 8:12');rules=META.get('rules',[]);board=META.get('board',['']);dk=META.get('dark',0);darkOf=[]
    for i,l in enumerate(L):
        v=l[3]
        if 'clock' in v:c=v['clock']
        if v.get('r')==1:rules=['① 目を合わせない'];board=['ルール1','今日、だれとも目を','合わせてはいけない']
        if v.get('r')==2:rules=['① 目を合わせない','② だれかと目を合わせる'];board=['ルール1　目を合わせない','ルール2　だれかと','目を合わせること']
        if v.get('r')==3:rules=rules[:2]+['③ 名前を口にしない'];board=['ルール1　目を合わせない','ルール2　だれかと目を合わせる','ルール3　消えた人の名前を','口にしてはいけない']
        if v.get('r')==4:rules=rules[:3]+['④ 呼ばれた人はもどれる'];board=['ルール3　消えた人の名前を','口にしてはいけない','ルール4　名前を呼ばれた人は','もどってこられる']
        if v.get('r')==41:rules=rules[:3]+['④ うそだった'];board=['ルール3　消えた人の名前を','口にしてはいけない','ルール4　うそ']
        if v.get('r')==5:rules=rules[:4]+['⑤ 放課後のこらない'];board=['ルール4　うそ','ルール5　放課後、ひとりで','教室に残ってはいけない']
        if v.get('r')==6:rules=['③ 名前を口にしない','④ うそだった','⑤ 放課後のこらない','⑥ 残った人が消える'];board=['ルール5　放課後、ひとりで','教室に残ってはいけない','ルール6　ひとりで残った人は','つぎの「消える人」になる']
        if 'panel' in v:rules=v['panel']
        if 'boardset' in v:board=v['boardset']
        if v.get('light'):dk=0
        darkOf.append(dk)
        if v.get('r3'):rules=rules+['③ ？？？']
        clockOf.append(c);timerOf.append(v.get('timer'));rulesOf.append(rules);boardOf.append(board)
    ti=None
    for i,l in enumerate(L):
        if l[3].get('timer'): ti=i
        timerOf[i]=ti if (ti is not None and l[0]!='C') else None
    ci=[i for i,l in enumerate(L) if l[0] in 'CX'][0]
    return {'part':META.get('part',1),'hook':META.get('hook'),'darkOf':darkOf,'ci':ci,'lines':L,'names':{k:v[0] for k,v in CHARS.items()},'clockOf':clockOf,'timerOf':timerOf,'rulesOf':rulesOf,'boardOf':boardOf,**{k:META[k] for k in ('series','channel','panel','room','kw','look','nogone','timerLabel','board3d','boardFrom') if k in META}}
