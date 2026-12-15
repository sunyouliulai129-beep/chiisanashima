CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':8,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'ノックされても、\nぜったいに開けるな','boardFrom':7,
'hook':['穴のおくへ。','その先は……。'],'clock':'金 18:58','dark':1,'rules':['① ドアが開かない','② 先生はもう家にいる','③ ロッカーのおくに、穴'],'board':['',''],
'kw':[['穴','#FFD54A'],['トンネル','#FFD54A'],['みつけた','#FF5A5A'],['光','#FFD54A'],['18時58分','#FF5A5A'],['同じ','#FF5A5A'],['開けるな','#FF5A5A']],
'sfx':[{'line':0,'at':0.7,'type':'hit'},{'line':2,'at':0.15,'type':'creak'},{'line':5,'at':0.2,'type':'step'},{'line':5,'at':0.45,'type':'step'},{'line':5,'at':0.7,'type':'step'},{'line':6,'at':0.3,'type':'hit'},{'line':9,'at':0.15,'type':'knock'},{'line':9,'at':0.5,'type':'knock'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','ミクが、穴のおくへ、もぐりこんだ。カイも、つづく。','3d',{'hook':1,'cam':'lockerIn','inLocker':1,'shockM':1}],
['N','せまくて、まっくらなトンネル。スマホのあかりだけがたより。','3d',{'cam':'tunF','tunnel':1,'endGlow':0.15,'timer':1}],
['N','ギイ……。うしろで、ロッカーの開く音がした。','3d',{'cam':'tunB','tunnel':1,'backOpen8':1,'timer':1}],
['T','みーつけた。','3d',{'cam':'tunB','tunnel':1,'tunShadow':1,'timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ 穴に、入ってきた']}],
['Y','カイ、急いで！前に、光がある！','3d',{'cam':'tunF','tunnel':1,'endGlow':0.35,'endGrow':1,'timer':1}],
['N','ふたりは、光のほうへ、むちゅうではいだした。','3d',{'cam':'tunRun','tunnel':1,'endGlow':0.5,'endGrow':1,'timer':1}],
['N','そこは……夕方の、1年2組の教室だった。','3d',{'cam':'open','timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ 穴の先は、教室？']}],
['Y','時計は、18時58分。さっきと、同じ……。','3d',{'cam':'mikuC','shockM':1,'timer':1}],
['N','黒板には、ノックされても、ぜったいに開けるな。','3d',{'cam':'boardW','timer':1}],
['N','コン、コン。','3d',{'cam':'door','knock':1,'shadow':1,'timer':1}],
['T','カイ？ミク？先生だよ。開けてくれる？','3d',{'cam':'glass','shadow':1,'timer':1,'panel':['① 時間が、もどった','② 先生はもう家にいる','③ また、ノック']}],
['C','あなたなら、どっち？','choice',{'a':['ドアを開ける','こんどは、ちがうかも…？'],'b':['もう一度、穴へもどる','うしろには、あいつ'],'foot':'いちばん♡の多いコメントで、PART 9 が決まる','next':'PART 9 は、あした。'}],
]
