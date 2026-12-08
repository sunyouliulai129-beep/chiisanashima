CHARS={'H':('カイ',52),'Y':('ミク',8),'T':('先生の声',53),'N':('',13)}
META={'part':3,'channel':'にたく学園','series':'あけちゃダメ','room':'1年2組の教室','panel':'⚠ わかっていること','nogone':1,'timerLabel':'のこり','board3d':'ノックされても\nぜったいに\n開けるな','boardFrom':0,
'hook':['息を止めた。','ばれたら、終わり。'],'clock':'金 19:02','dark':1,'rules':['① ドアが開かない','② 先生はもう家にいる','③ だれかが入ってきた'],'board':['',''],
'kw':[['息を止めて','#FF5A5A'],['先生','#FFD54A'],['家','#FFD54A'],['止まった','#FF5A5A'],['スマホ','#FF5A5A']],
'sfx':[{'line':1,'at':0.2,'type':'creak'},{'line':2,'at':0.15,'type':'step'},{'line':2,'at':0.45,'type':'step'},{'line':2,'at':0.75,'type':'step'},{'line':4,'at':0.2,'type':'step'},{'line':4,'at':0.55,'type':'step'},{'line':7,'at':0.3,'type':'step'},{'line':8,'at':0.15,'type':'buzz'},{'line':9,'at':0.1,'type':'buzz'}],
'look':{'H':{'hair':'#2A2420','style':'messy'},'Y':{'hair':'#3A2A4A','style':'long'},'T':{'hair':'#555','style':'short','glasses':1,'suit':'#3A3F4A'}}}
L=[
['N','息を止めて、二人は机のかげにしゃがんだ。','3d',{'hook':1,'cam':'hideW','hide':1}],
['N','うしろのドアが、ゆっくり開ききった。','3d',{'cam':'backdoor','hide':1,'backOpenFull':1,'backShadow':1,'timer':1}],
['N','ペタ、ペタ。だれかが、教室に入ってくる。','3d',{'cam':'floor','hide':1,'backOpenFull':1,'walk':[0,0.35],'timer':1}],
['Y','カイ……動かないで。','3d',{'cam':'mikuH','hide':1,'backOpenFull':1,'walk':[0.35,0.4],'shockM':1,'timer':1}],
['N','足音が、机のあいだを、ひとつずつ回っていく。','3d',{'cam':'under','hide':1,'backOpenFull':1,'walk':[0.4,0.75],'timer':1}],
['T','カイ？ミク？……いるんでしょう？','3d',{'cam':'floor','hide':1,'backOpenFull':1,'walk':[0.75,0.82],'timer':1}],
['H','先生の声……でも、先生は、家にいるはずだ。','3d',{'cam':'kaiH','hide':1,'backOpenFull':1,'walk':[0.82,0.85],'shockK':1,'timer':1,'panel':['① ドアが開かない','② 先生はもう家にいる','③ 先生の声が、中にいる']}],
['N','足音が、ミクのすぐ前で、止まった。','3d',{'cam':'under','hide':1,'backOpenFull':1,'walk':[0.85,1],'timer':1}],
['N','ブーッ。ミクのスマホが、ふるえはじめた。','3d',{'cam':'phoneH','hide':1,'backOpenFull':1,'walk':[1,1],'phone':1,'buzz':1,'timer':1}],
['Y','止めなきゃ……でも、動いたら……。','3d',{'cam':'mikuH','hide':1,'backOpenFull':1,'walk':[1,1],'phone':1,'buzz':1,'shockM':1,'timer':1}],
['C','あなたなら、どっち？','choice',{'a':['スマホを止める','手をのばせば、音は止まる'],'b':['ぜったい動かない','鳴りつづけても、がまん…？'],'foot':'いちばん♡の多いコメントで、PART 4 が決まる','next':'PART 4 は、あした。'}],
]
