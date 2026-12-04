import base64,re
L=open('Q6n.js',encoding='utf8').read().split('\n')
q7=open('m/Q7.js',encoding='utf8').read().replace("window.__p=(window.__p||[]).concat('Pa7');\n","")
i=[k for k,l in enumerate(L) if l.startswith('(async()=>')][0]
q8=open('m/Q8.js',encoding='utf8').read()
q9=open('m/Q9.js',encoding='utf8').read()+'\n'+open('m/Q10.js',encoding='utf8').read()
src='\n'.join(L[:i])+'\n'+q7+'\n'+q8+'\n'+q9+'\n'+'\n'.join(L[i:])
asc=re.sub(r'[^\x00-\x7f]',lambda m:'\\u%04x'%ord(m.group()),src)
open('Q6all.js','w').write(asc)
b=base64.b64encode(asc.encode('latin1')).decode()
lines=[b[i:i+100] for i in range(0,len(b),100)]
open('out/Pa6.html','w').write("<script>\nwindow.__b=window.__b||{};\nwindow.__b.Pa6=[\n"+",\n".join('"%s"'%l for l in lines)+"\n].join('');\n</script>\n")
