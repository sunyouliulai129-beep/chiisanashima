CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':2,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'ノックされても\nぜったいに\n開けるな','boardFrom':0,
'hook':['開けなかった。','でも、終わらない。'],'clock':'金 19:00','dark':1,'rules':['① ドアが開かない','② ノックされても開けるな','③ 先生はもう帰った'],'board':['',''],
'kw':[['開けるな','#FF5A5A'],['先生','#FFD54A'],['家','#FFD54A'],['うしろのドア','#FF5A5A'],['のぞいて','#FF5A5A']],
'sfx':[{'line':0,'at':0.05,'type':'rattle'},{'line':3,'at':0.2,'type':'step'},{'line':3,'at':0.45,'type':'step'},{'line':5,'at':0.05,'type':'buzz'},{'line':8,'at':0.35,'type':'creak'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','開けなかった。ドアノブが、ガチャガチャと鳴る。','3d',{'hook':1,'cam':'knob','knobShake':1,'lookDoor':1}],
['H','開けるな、ミク！ぜったいに！','3d',{'cam':'hold','kaiAtDoor':1,'knobShake':1,'shockK':1}],
['T','どうして……開けてくれないの？','3d',{'cam':'glass','shadow':1,'lookDoor':1,'timer':1}],
['N','足音が、ろうかを遠ざかっていった。','3d',{'cam':'door','shadow':1,'shadowOut':1,'lookDoor':1,'timer':1}],
['Y','いなく……なった？','3d',{'cam':'mikuC','timer':1}],
['N','ブーッ。ミクのスマホが鳴った。','3d',{'cam':'phone','phone':1,'buzz':1,'timer':1}],
['Y','先生から……。もう家に着いたよ。二人とも、まだ学校？','3d',{'cam':'phone','phone':1,'msg':'もう家に着いたよ。\n二人とも、まだ学校？','timer':1,'panel':['① ドアが開かない','② ノックされても開けるな','③ 先生はもう家にいる']}],
['H','じゃあ、さっきのは……やっぱり先生じゃない。','3d',{'cam':'kaiC','shockK':1,'timer':1}],
['N','そのとき。うしろのドアが、すーっと開きはじめた。','3d',{'cam':'backdoor','backOpen':1,'timer':1}],
['N','すきまから、だれかが、のぞいている。','3d',{'cam':'backdoorC','backOpenFull':1,'backShadow':1,'timer':1}],
['C','あなたなら、どっち？','choice',{'a':['うしろのドアを閉める','走れば、まだ間にあう'],'b':['息を止めて、かくれる','見つからなければ、大丈夫…？'],'foot':'いちばん♡の多いコメントで、PART 3 が決まる','next':'PART 3 は、あした。'}],
]
