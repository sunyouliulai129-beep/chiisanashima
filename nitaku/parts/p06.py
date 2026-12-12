CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':6,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'カイ\nみたね','boardFrom':0,
'hook':['うしろのドアへ。','あと、すこし。'],'clock':'金 19:08','dark':1,'rules':['① ドアが開かない','② 先生はもう家にいる','③ 見たら、気づかれる'],'board':['',''],
'kw':[['うしろのドア','#FFD54A'],['閉まった','#FF5A5A'],['あかない','#FF5A5A'],['だれか','#FF5A5A'],['はさまれた','#FF5A5A']],
'sfx':[{'line':0,'at':0.2,'type':'step'},{'line':0,'at':0.45,'type':'step'},{'line':0,'at':0.7,'type':'step'},{'line':3,'at':0.12,'type':'hit'},{'line':7,'at':0.2,'type':'click'},{'line':7,'at':0.45,'type':'click'},{'line':7,'at':0.7,'type':'click'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','ふたりは、しゃがんだまま、うしろのドアへ走った。','3d',{'hook':1,'cam':'runC','run':1,'backOpenFull':1}],
['N','ドアの外は、まっくらなろうか。だれも、いない。','3d',{'cam':'backdoorW','atBack':1,'backOpenFull':1,'timer':1}],
['H','今だ。出るぞ。','3d',{'cam':'backK','atBack':1,'backOpenFull':1,'timer':1}],
['N','ピシャン！うしろのドアが、ひとりでに閉まった。','3d',{'cam':'backdoorW','atBack':1,'backClose':1,'timer':1}],
['Y','あかない……！カギなんて、ないのに。','3d',{'cam':'mikuB','atBack':1,'backClosed':1,'shockM':1,'timer':1}],
['N','すりガラスのむこうに、だれかが立っている。','3d',{'cam':'backdoorW','atBack':1,'backClosed':1,'backShadow':1,'timer':1}],
['T','ミク。カイ。どこへ、行くの？','3d',{'cam':'backdoorW','atBack':1,'backClosed':1,'backShadow':1,'timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ うしろにも、だれかいる']}],
['N','ガチャ、ガチャ。前のドアのノブも、はげしく動きだした。','3d',{'cam':'knob','atBack':1,'backClosed':1,'knobShake':1,'timer':1}],
['H','はさまれた……。','3d',{'cam':'backK','atBack':1,'backClosed':1,'shockK':1,'timer':1}],
['Y','カイ、あそこ。窓と、うしろのロッカー。','3d',{'cam':'escape','atBack':1,'backClosed':1,'timer':1}],
['C','あなたなら、どっち？','choice',{'a':['窓から外へ出る','ここ、何階だっけ…？'],'b':['ロッカーにかくれる','せまくて、まっくら'],'foot':'いちばん♡の多いコメントで、PART 7 が決まる','next':'PART 7 は、あした。'}],
]
