f=require('fs'),p='/input/',n=f.readdirSync(p)[0],f.writeFileSync('/output/'+n.replace(/in$/,'out'),f.readFileSync(p+n,'utf8').replace(/\d+\s|(.)\1*/g,(r,c)=>c?r.length+c:''))
