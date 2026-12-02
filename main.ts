import s from'node:fs';const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output'
const M=Math,q=v=>typeof v;const[V,G,H,J,K,L,N]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}))
const Z=v=>v&&v.e,f=x=>isFinite(x)?x:L,T=s=>[s.charCodeAt()-64,+s.slice(1)];let z
const X=/^\s*([+-]?\d+(?:\.\d+)?)\s*(%?)\s*$/
const A=v=>{if(q(v)!=='string')return v===null?0:q(v)==='number'?v:q(v)==='boolean'?(v?1:0):v;const m=X.exec(v);return m?m[2]?m[1]/100:+m[1]:V}
const B=v=>{if(q(v)!=='number')return v===null?'':q(v)==='string'?v:q(v)==='boolean'?(v?'TRUE':'FALSE'):v;return''+ +v.toPrecision(15)}
const C=v=>{if(q(v)!=='string')return v===null?false:q(v)==='number'?v!==0:v;v=v.toUpperCase();return v==='TRUE'?true:v==='FALSE'?false:V}
const R=v=>q(v)==='number'?0:q(v)==='string'?1:2
const nul=v=>q(v)==='number'?0:q(v)==='string'?'':false
const D=(a,b)=>{if(a===null)a=nul(b);else if(b===null)b=nul(a);const ra=R(a),rb=R(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const w=v=>Z(v)?v:M.trunc(v)
const N2={'+':(a,b)=>f(a+b),'-':(a,b)=>f(a-b),'*':(a,b)=>f(a*b),'/':(a,b)=>b===0?G:f(a/b),'^':(a,b)=>{if(a===0)return b>0?0:b?G:L;const p=M.pow(a,b);return isNaN(p)?L:f(p)}}
const S=(o,a,b)=>{a=A(a);b=A(b);return Z(a)?a:Z(b)?b:N2[o](a,b)}
const E=(a,b)=>{a=B(a);b=B(b);return Z(a)?a:Z(b)?b:a+b}
const Q=(o,a,b)=>{if(Z(a))return a;if(Z(b))return b;const t=D(a,b);return o==='='?t===0:o==='<>'?t!==0:o==='<'?t<0:o==='>'?t>0:o==='<='?t<=0:t>=0}
const U=a=>{a=A(a);return Z(a)?a:-a}
const P=a=>{a=A(a);return Z(a)?a:a/100}
const j=a=>{const o=[];for(const x of a){if(x&&x.w){for(const v of x){if(q(v)==='number')o.push(v);else if(Z(v))return v}}else{const v=A(x);if(Z(v))return v;o.push(v)}}return o}
const k=(v,list,t)=>{let f=-1,n=0;for(const x of list){if(x===null||v===null||Z(x)||Z(v)||R(x)!==R(v)){n++;continue}const o=D(x,v);if(t===0){if(o===0)return n}else if(o*t<=0)f=n;else break;n++}return f}
const n2=(a,fn)=>{const x=j(a);return Z(x)?x:fn(x)}
const FN={SUM:a=>n2(a,x=>f(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>n2(a,x=>x.length?f(x.reduce((s,v)=>s+v,0)/x.length):G),MIN:a=>n2(a,x=>x.length?M.min(...x):0),MAX:a=>n2(a,x=>x.length?M.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x&&x.w){for(const v of x)q(v)==='number'&&n++}else{const t=q(x);if(t==='number')n++;else if(t==='boolean'||(t==='string'&&X.test(x)))n++}}return n},
VLOOKUP:a=>{const v=a[0];if(Z(v))return v;if(v===null)return K;const r=a[1]&&a[1].w?a[1]:0;if(!r)return V;const c=w(A(a[2]));if(Z(c))return c;const p=a.length===4?C(a[3]):true;if(Z(p))return p;if(c<1||c>r.w)return c<1?V:H;const i=k(v,r.filter((_,j)=>j%r.w===0),p?1:0);if(i<0)return K;return r[i*r.w+c-1]},
INDEX:a=>{const r=a[0]&&a[0].w?a[0]:0;if(!r)return V;let rw=w(A(a[1]));if(Z(rw))return rw;let c=1;if(a.length===3){c=w(A(a[2]));if(Z(c))return c}else if(r.h===1&&r.w>1)c=rw,rw=1;if(rw<1||c<1)return V;if(rw>r.h||c>r.w)return H;return r[(rw-1)*r.w+c-1]},
MATCH:a=>{const v=a[0];if(Z(v))return v;if(v===null)return K;const r=a[1]&&a[1].w?a[1]:0;if(!r)return V;let t=a.length===3?w(A(a[2])):1;if(Z(t))return t;t=M.sign(t);if(r.h!==1&&r.w!==1)return K;const i=k(v,r,t);return i<0?K:i+1},
CONCAT:a=>{let s='';for(const x of a){for(const v of x&&x.w?x:[x]){const t=B(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>l(a,1),RIGHT:a=>l(a,0),
LEN:a=>{const t=B(a[0]);return Z(t)?t:t.length},
DATE:a=>{const v=a.map(x=>w(A(x)));for(const x of v)if(Z(x))return x;const[y,mo,d]=v;if(y<1900||y>9999)return L;const s=Date.UTC(y,mo-1,d)/864e5+25569;if(s<61||s>2958465)return L;return s},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)}
const l=(a,left)=>{const t=B(a[0]);if(Z(t))return t;const m=a.length===2?w(A(a[1])):1;if(Z(m))return m;if(m<0)return V;return left?t.slice(0,m):m===0?'':t.slice(-m)}
const Y=(a,kk)=>{let n=A(a[0]);if(Z(n))return n;n=M.floor(n);if(n<61||n>2958465)return L;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][kk]}
const $=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;let RF=[]
function Ps(src){const ts=[];let m;$.lastIndex=0
while(m=$.exec(src))ts.push(m)
let i=0;const op=v=>ts[i]?.[5]===v
const b=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5])){const o=ts[i++][5];a=o==='&'?`E(${a},${nx()})`:'<=>'.includes(o[0])?`Q('${o}',${a},${nx()})`:`S('${o}',${a},${nx()})`}return a}
const prim=()=>{const t=ts[i++]
if(t[1])return'+'+t[1]
if(t[2])return JSON.stringify(t[2].slice(1,-1).replaceAll('""','"'))
if(t[3]){const[a,c]=t[3].replaceAll('$','').split(':'),A=T(a),B=c?T(c):A;RF.push(c?[A[0],A[1],B[0],B[1]]:[A[0],A[1],A[0],A[1]]);return c?`W(${A[0]},${A[1]},${B[0]},${B[1]})`:`u(${A[0]},${A[1]})`}
if(t[4]){const w=t[4].toUpperCase()
if(op('(')){i++;const a=[];if(!op(')'))for(;a.push(cmp()),op(',');i++);i++
if(w==='IF'){if(a.length<2||a.length>3)return'V';return`(z=C(${a[0]}),Z(z)?z:z?${a[1]}:${a.length===3?a[2]:'false'})`}
if(!FN[w])return'J'
return`FN.${w}([${a.join(',')}])`}
return w==='TRUE'?'true':w==='FALSE'?'false':'J'}
const e=cmp();i++;return`(${e})`}
const un=()=>{if(op('-')){i++;return`U(${un()})`}if(op('+')){i++;return un()}return prim()}
const pct=()=>{let a=un();while(op('%')){i++;a=`P(${a})`}return a}
const cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(b,pct);return cmp()}
function _(text){const m=new Map(),o=[]
for(const line of text.trim().split('\n')){
const[ref,s]=line.split('\t'),c=ref.charCodeAt()-64,r=+ref.slice(1),F=s[0]==='='
F&&o.push(ref)
let v,code=null,rf=[]
if(F){code=Ps(s.slice(1));rf=RF;RF=[]}
if(!F)v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
m.set(r*32+c,{c,r,f:F,code,rf,v})}
const F=[...m.values()].filter(x=>x.f);const gr=new Map()
for(const x of F){const d=new Set()
for(const y of x.rf)for(const g of F)if(g.c>=y[0]&&g.c<=y[2]&&g.r>=y[1]&&g.r<=y[3])d.add(g)
gr.set(x,d)}
const circ=new Set()
for(const x of F){const seen=new Set([x]),st=[...gr.get(x)];while(st.length){const w=st.pop();if(w===x){circ.add(x);break}if(!seen.has(w)){seen.add(w);for(const y of gr.get(w))st.push(y)}}}
const W=(a,b,c,d)=>{const o=[];for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)o.push(u(q,r));o.w=c-a+1;o.h=d-b+1;return o}
const u=(c,r)=>{const x=m.get(r*32+c)
if(!x)return null
if(!x.f)return x.v
if(circ.has(x))return N
return x.v??(x.v=eval(x.code))}
const y=v=>{const t=q(v);return Z(v)?v.e:t==='boolean'?(v?'TRUE':'FALSE'):t==='string'?JSON.stringify(v):v??0};return o.map(r=>{const a=T(r);return r+'\t'+y(u(a[0],a[1]))}).join('\n')+'\n'}
for(const id of s.readdirSync(I).sort()){const d=O+'/'+id;s.mkdirSync(d,{recursive:true});s.writeFileSync(d+'/values.txt',_(s.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
