f=require('fs')
n=f.globSync('/input/*')[0]
s=`${f.readFileSync(n)}`
s=s.replace(/.*\n/,'')
o=s.replace(/(.)\1*/g,(m,c)=>m.length+c)
f.writeFileSync(n.replace('/input/','/output/').replace(/\.in$/,'.out'),o)
