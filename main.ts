f=require('fs')
try{f.mkdirSync('/output')}catch{}
f.readdirSync('/input').map(n=>f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync('/input/'+n)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:'')))