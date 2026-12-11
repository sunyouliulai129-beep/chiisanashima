CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':5,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'ノックされても\nぜったいに\n開けるな','boardFrom':0,
'hook':['ふりかえった。','だれも、いない。'],'clock':'金 19:06','dark':1,'rules':['① ドアが開かない','② 先生はもう家にいる','③ 返事をしてはいけない'],'board':['',''],
'kw':[['ふりかえ','#FF5A5A'],['いない','#FFD54A'],['送ってない','#FF5A5A'],['見たね','#FF5A5A'],['影','#FF5A5A']],
'sfx':[{'line':0,'at':0.6,'type':'creak'},{'line':4,'at':0.3,'type':'buzz'},{'line':6,'at':0.2,'type':'step'},{'line':6,'at':0.5,'type':'step'},{'line':9,'at':0.3,'type':'hit'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','カイは、ゆっくり、ふりかえった。','3d',{'hook':1,'cam':'behindK','hide':1,'backOpenFull':1}],
['N','だれも、いない。うしろのドアも、半分あいたまま。','3d',{'cam':'backdoor','hide':1,'backOpenFull':1,'timer':1}],
['H','……気のせい、か。','3d',{'cam':'kaiH','hide':1,'backOpenFull':1,'timer':1}],
['Y','カイ。さっきのメッセージ、わたし、送ってない。','3d',{'cam':'mikuH','hide':1,'backOpenFull':1,'shockM':1,'timer':1}],
['N','教室の前で、ミクのスマホが、また光った。','3d',{'cam':'hideW','hide':1,'backOpenFull':1,'timer':1}],
['N','カツ、カツ。黒板に、チョークの音。','3d',{'cam':'board','hide':1,'backOpenFull':1,'write':'カイ\nみたね','timer':1}],
['T','カイ。見たね。','3d',{'cam':'board','hide':1,'backOpenFull':1,'write':'カイ\nみたね','timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ 見たら、気づかれる']}],
['H','ミク、走るぞ。前のドアまで。','3d',{'cam':'kaiH','hide':1,'backOpenFull':1,'shockK':1,'timer':1}],
['N','でも、前のドアのすりガラスに、あの大きな影が、もどってきた。','3d',{'cam':'glass','hide':1,'backOpenFull':1,'shadow2':1,'timer':1}],
['Y','うしろのドアなら、まだ、あいてる……！','3d',{'cam':'mikuH','hide':1,'backOpenFull':1,'shockM':1,'timer':1}],
['C','あなたなら、どっち？','choice',{'a':['前のドアへ走る','影がいても、行く'],'b':['うしろのドアへ逃げる','さっき、だれかがいた所…'],'foot':'いちばん♡の多いコメントで、PART 6 が決まる','next':'PART 6 は、あした。'}],
]
