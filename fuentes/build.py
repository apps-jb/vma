import base64,subprocess
def mk(src,name,dst):
    t=open(src,encoding='utf8').read(); t=''.join(c if ord(c)<128 else ('\\u%04x'%ord(c) if ord(c)<65536 else '\\u%04x\\u%04x'%(0xd800+((ord(c)-0x10000)>>10),0xdc00+((ord(c)-0x10000)&0x3ff))) for c in t)
    b=base64.b64encode(t.encode('ascii')).decode()
    L=[b[i:i+100] for i in range(0,len(b),100)]
    open(dst,'w').write("<script>\nwindow.__b=window.__b||{};\nwindow.__b.%s=[\n"%name+",\n".join('"%s"'%l for l in L)+"\n].join('');\n</script>\n")
S='/mnt/user-data/outputs/sheets/'
subprocess.check_call(['python3','pack.py'])
mk('new8/Q3.js','Pa3',S+'Pa3.html'); mk('Q5f.js','Pa5',S+'Pa5.html')
mk('Q4n.js','Pa4','out/Pa4.html'); mk('Q2n.js','Pa2','out/Pa2.html')
import shutil
for n in ['Pa2','Pa4','Pa6']: shutil.copy('out/%s.html'%n,S+n+'.html')
shutil.copy('dl/Index.html','out/Index.html'); shutil.copy('dl/Index.html',S+'Index.html')
print('built')
