q=require('fs');({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env);n=q.globSync(i+'/*')[0];r=(q.readFileSync(n)+'').split`
`;r.pop();k=x=>x.split`	`[1].replace(/\d+/g,m=>m.padStart(99,0));q.writeFileSync(o+n.slice(i.length,-2)+'out',r.sort((a,b)=>(a=k(a),b=k(b),(a>b)-(a<b))).join`
`+`
`)