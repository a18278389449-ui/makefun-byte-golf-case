import{existsSync as e,mkdirSync as m,readdirSync as r,readFileSync as f,writeFileSync as w}from'fs'
let s=(t:string)=>t.replace(/[a-z]/gi,c=>c<'a'?c.toLowerCase():c.toUpperCase()),n=e('/input')?r('/input').filter(x=>x.endsWith('.in')):[]
if(n.length){m('/output',{recursive:true});for(let x of n)w('/output/'+x.slice(0,-2)+'out',s(f('/input/'+x)+''))}else w(1,s(f(0)+''))
