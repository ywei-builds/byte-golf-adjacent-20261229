import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'fs';
mkdirSync('/output',{recursive:true});
for(const f of readdirSync('/input'))if(f.endsWith('.in')){
 writeFileSync(`/output/${f.slice(0,-3)}.out`,readFileSync(`/input/${f}`,'utf8').replace(/(.)(.)/gu,'$2$1').replace(/[^\n]$/,'$&\n'))
}
