f=require('fs'),i=f.readdirSync('/input')[0],
s=(''+f.readFileSync('/input/'+i)).split(/\s+/),f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.splice(1,s[0]).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join`\n`)
