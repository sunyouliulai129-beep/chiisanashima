import json,sys,re,glob,os
# collect all chunk files: text with '#k#...#END#'
out={}
for f in glob.glob('/tmp/claude-tool-results/*/mcp-remote-devices-Claude_Browser__javascript_tool-*.txt'):
    try: t=json.load(open(f))[0]['text']
    except Exception: continue
    m=re.search(r'#(\d+)#([A-Za-z0-9+/=]*)#END#',t)
    if m: out[int(m.group(1))]=m.group(2)
print(sorted(out), [len(out[k]) for k in sorted(out)])
json.dump(out,open('/tmp/chunks.json','w'))
