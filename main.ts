import F from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,f=F.readdirSync(i)[0]
F.writeFileSync(o+'/'+f.slice(0,-2)+'out',(F.readFileSync(i+'/'+f)+'').match(/.+/g).map((s,j)=>[s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))+'\t',j+1e5,s]).sort().map(x=>x[2]+'\n').join``)
