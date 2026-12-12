f=require('fs'),{MAKEFUN_INPUT_DIR:d='/input',
MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,
[n]=f.readdirSync(d),
f.writeFileSync(o+'/'+n.replace(/in$/,'out'),(f.readFileSync(d+'/'+n)+'').replace(/\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))