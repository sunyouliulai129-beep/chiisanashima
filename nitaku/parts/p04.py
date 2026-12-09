CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':4,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'ノックされても\nぜったいに\n開けるな','boardFrom':0,
'hook':['スマホを、','投げた。'],'clock':'金 19:04','dark':1,'rules':['① ドアが開かない','② 先生はもう家にいる','③ 先生の声が、中にいる'],'board':['',''],
'kw':[['投げた','#FF5A5A'],['返事','#FF5A5A'],['ミクから','#FFD54A'],['うしろ','#FF5A5A'],['息','#FF5A5A']],
'sfx':[{'line':1,'at':0.55,'type':'hit'},{'line':2,'at':0.15,'type':'step'},{'line':2,'at':0.45,'type':'step'},{'line':2,'at':0.75,'type':'step'},{'line':4,'at':0.3,'type':'step'},{'line':7,'at':0.1,'type':'buzz'},{'line':9,'at':0.2,'type':'creak'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','鳴りつづけるスマホ。ミクは、ひとつ考えた。','3d',{'hook':1,'cam':'phoneH','hide':1,'backOpenFull':1,'walk':[1,1],'phone':1,'buzz':1}],
['N','99_laboさんのアイデアで、スマホを、教室の前へ投げた！','3d',{'cam':'hideW','hide':1,'backOpenFull':1,'walk':[1,1],'timer':1}],
['N','ガタン。足音が、音のほうへ遠ざかっていく。','3d',{'cam':'floor','hide':1,'backOpenFull':1,'walk':[1,0.6],'timer':1}],
['H','今だ……。','3d',{'cam':'kaiH','hide':1,'backOpenFull':1,'walk':[0.6,0.6],'timer':1}],
['N','でも、足音は、スマホの前で止まった。','3d',{'cam':'under','hide':1,'backOpenFull':1,'walk':[0.6,0.58],'timer':1}],
['T','ミク。スマホ、落としたよ。','3d',{'cam':'floor','hide':1,'backOpenFull':1,'walk':[0.58,0.58],'timer':1}],
['Y','……返事したら、だめ。','3d',{'cam':'mikuH','hide':1,'backOpenFull':1,'walk':[0.58,0.58],'shockM':1,'timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ 返事をしてはいけない']}],
['N','そのとき、カイのスマホに、新しいメッセージ。','3d',{'cam':'phoneH','hide':1,'backOpenFull':1,'walk':[0.58,0.58],'phone':1,'buzz':1,'from':'ミク','timer':1}],
['N','うしろ、見ないで。','3d',{'cam':'phoneH','hide':1,'backOpenFull':1,'walk':[0.58,0.58],'phone':1,'from':'ミク','msg':'うしろ、見ないで。','timer':1}],
['H','ミクから……？ミクのスマホは、あそこにあるのに。','3d',{'cam':'kaiH','hide':1,'backOpenFull':1,'walk':[0.58,0.58],'shockK':1,'timer':1}],
['N','カイのすぐうしろで、だれかが、息をした。','3d',{'cam':'kaiH','hide':1,'backOpenFull':1,'walk':[0.58,0.58],'shockK':1,'timer':1}],
['C','あなたなら、どっち？','choice',{'a':['ふりかえる','正体をたしかめる'],'b':['ぜったい見ない','メッセージを信じる…？'],'foot':'いちばん♡の多いコメントで、PART 5 が決まる','next':'PART 5 は、あした。'}],
]
