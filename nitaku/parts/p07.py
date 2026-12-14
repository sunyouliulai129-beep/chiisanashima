CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':7,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'カイ\nみたね','boardFrom':0,
'hook':['ロッカーの中。','声を出したら、終わり。'],'clock':'金 19:11','dark':1,'rules':['① ドアが開かない','② 先生はもう家にいる','③ 見たら、気づかれる'],'board':['',''],
'kw':[['ロッカー','#FFD54A'],['開いた','#FF5A5A'],['近づいて','#FF5A5A'],['かくれんぼ','#FF5A5A'],['穴','#FF5A5A']],
'sfx':[{'line':0,'at':0.75,'type':'hit'},{'line':3,'at':0.1,'type':'hit'},{'line':4,'at':0.2,'type':'step'},{'line':4,'at':0.45,'type':'step'},{'line':4,'at':0.7,'type':'step'},{'line':6,'at':0.35,'type':'click'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','ふたりは、うしろのロッカーに、とびこんだ。','3d',{'hook':1,'cam':'lockerW','lkRun':1}],
['N','せまくて、まっくら。すきまから、教室が少しだけ見える。','3d',{'cam':'lockerPOV','inLocker':1,'slit':1,'timer':1}],
['Y','カイ……息の音、きこえちゃう。','3d',{'cam':'lockerIn','inLocker':1,'shockM':1,'timer':1}],
['N','ガラッ。前のドアが、開いた。','3d',{'cam':'lockerPOV','inLocker':1,'slit':1,'frontOpen':1,'timer':1}],
['N','足音が、ひとつずつ、ロッカーに近づいてくる。','3d',{'cam':'lockerPOV','inLocker':1,'slit':1,'frontOpen':1,'stalk':[0,0.55],'timer':1}],
['T','ミク。カイ。かくれんぼ、好きだったよね。','3d',{'cam':'lockerPOV','inLocker':1,'slit':1,'frontOpen':1,'stalk':[0.55,0.8],'timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ ロッカーを、さがしている']}],
['N','ギイ……。となりのロッカーが、開けられた。','3d',{'cam':'lockerW2','inLocker':1,'frontOpen':1,'stalk':[0.85,0.85],'nbOpen':1,'timer':1}],
['H','つぎは……ここだ。','3d',{'cam':'lockerIn','inLocker':1,'shockK':1,'timer':1}],
['N','そのとき、ミクの足もとで、つめたい風がふいた。','3d',{'cam':'lockerIn','inLocker':1,'timer':1}],
['Y','カイ。このロッカー、おくに、穴があいてる。','3d',{'cam':'lockerIn','inLocker':1,'shockM':1,'timer':1}],
['C','あなたなら、どっち？','choice',{'a':['穴のおくへ進む','どこにつながってる…？'],'b':['このまま動かない','つぎに開くのは、ここ'],'foot':'いちばん♡の多いコメントで、PART 8 が決まる','next':'PART 8 は、あした。'}],
]
