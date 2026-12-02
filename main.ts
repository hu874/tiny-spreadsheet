import s from'node:fs'
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output'
const M=Math,q=v=>typeof v
const[V,G,H,J,K,L,N]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}))
const Z=v=>v&&v.e,f=x=>isFinite(x)?x:L,T=s=>[s.charCodeAt()-64,+s.slice(1)]
const $=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
let RF=[]
function P(src){
const ts=[];let m;$.lastIndex=0
while(m=$.exec(src))ts.push(m)
let i=0
const op=v=>ts[i]?.[5]===v
const b=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a}
const prim=()=>{const t=ts[i++]
if(t[1])return['l',+t[1]]
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')]
if(t[3]){const[a,c]=t[3].replaceAll('$','').split(':'),A=T(a),B=c?T(c):A,nd=c?['g',A[0],A[1],B[0],B[1]]:['r',A[0],A[1]];RF.push(c?[A[0],A[1],B[0],B[1]]:[A[0],A[1],A[0],A[1]]);return nd}
if(t[4]){const w=t[4].toUpperCase()
if(op('(')){i++;const a=[];if(!op(')'))for(;a.push(cmp()),op(',');i++);i++;return['f',w,a]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}
const e=cmp();i++;return e}
const un=()=>(op('-')||op('+')?['u',ts[i++][5],un()]:prim())
const pct=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a}
const cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(b,pct)
return cmp()}
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
function _(text){
const m=new Map(),o=[]
for(const line of text.trim().split('\n')){
const[ref,s]=line.split('\t'),c=ref.charCodeAt()-64,r=+ref.slice(1),F=s[0]==='='
F&&o.push(ref)
let v,ast=null,rf=[]
if(F){ast=P(s.slice(1));rf=RF;RF=[]}
if(!F)v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
m.set(r*32+c,{c,r,f:F,a:ast,rf,v})}
const F=[...m.values()].filter(x=>x.f)
const gr=new Map()
for(const x of F){const d=new Set()
for(const y of x.rf)for(const g of F)if(g.c>=y[0]&&g.c<=y[2]&&g.r>=y[1]&&g.r<=y[3])d.add(g)
gr.set(x,d)}
const circ=new Set();let ix=0;const st=[]
const visit=v=>{v.i=v.l=ix++;st.push(v);v.o=1
for(const w of gr.get(v))v.l=M.min(v.l,w.i===undefined?(visit(w),w.l):w.o?w.i:1e9)
if(v.l===v.i){const comp=[];let w
do{w=st.pop();w.o=0;comp.push(w)}while(w!==v)
if(comp.length>1||gr.get(v).has(v))for(const x of comp)circ.add(x)}}
for(const x of F)if(x.i===undefined)visit(x)
const u=(c,r)=>{const x=m.get(r*32+c)
if(!x)return null
if(!x.f)return x.v
if(circ.has(x))return N
return x.v??(x.v=e(x.a))}
const A=v=>{if(q(v)!=='string')return v===null?0:q(v)==='number'?v:q(v)==='boolean'?(v?1:0):v
const m=X.exec(v);return m?m[2]?m[1]/100:+m[1]:V}
const B=v=>{if(q(v)!=='number')return v===null?'':q(v)==='string'?v:q(v)==='boolean'?(v?'TRUE':'FALSE'):v
return''+ +v.toPrecision(15)}
const C=v=>{if(q(v)!=='string')return v===null?false:q(v)==='number'?v!==0:v
v=v.toUpperCase();return v==='TRUE'?true:v==='FALSE'?false:V}
const R=v=>q(v)==='number'?0:q(v)==='string'?1:2
const nul=v=>q(v)==='number'?0:q(v)==='string'?'':false
const D=(a,b)=>{if(a===null)a=nul(b);else if(b===null)b=nul(a)
const ra=R(a),rb=R(b);if(ra!==rb)return ra<rb?-1:1
if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0}
const g=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null
const h=qq=>{const o=[];let r=qq[2],c
for(;r<=qq[4];r++)for(c=qq[1];c<=qq[3];c++)o.push(u(c,r))
return o}
const j=args=>{const o=[]
for(const a of args){const qq=g(a)
if(qq){for(const v of h(qq)){if(q(v)==='number')o.push(v);else if(Z(v))return v}}
else{const v=A(e(a));if(Z(v))return v;o.push(v)}}
return o}
const k=(v,list,t)=>{let fn=-1,kk=0
for(const x of list){if(x===null||v===null||Z(x)||Z(v)||R(x)!==R(v)){kk++;continue}
const o=D(x,v)
if(t===0){if(o===0)return kk}else if(o*t<=0)fn=kk;else break
kk++}
return fn}
const w=v=>Z(v)?v:M.trunc(v)
const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1],LEFT:[1,2],RIGHT:[1,2]}
const n2=(a,fn)=>{const x=j(a);return Z(x)?x:fn(x)}
const FN={SUM:a=>n2(a,x=>f(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>n2(a,x=>x.length?f(x.reduce((s,v)=>s+v,0)/x.length):G),
MIN:a=>n2(a,x=>x.length?M.min(...x):0),
MAX:a=>n2(a,x=>x.length?M.max(...x):0),
COUNT:a=>{let n=0
for(const x of a){const qq=g(x)
if(qq){for(const v of h(qq))q(v)==='number'&&n++}
else{const v=e(x),t=q(v);if(t==='number')n++;else if(t==='boolean'||(t==='string'&&X.test(v)))n++}}
return n},
IF:a=>{const c=C(e(a[0]));if(Z(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{const v=e(a[0]);if(Z(v))return v;if(v===null)return K
const r=g(a[1]);if(!r)return V;const c=w(A(e(a[2])));if(Z(c))return c
const p=a.length===4?C(e(a[3])):true;if(Z(p))return p
if(c<1||c>r[3]-r[1]+1)return c<1?V:H
const i=k(v,h(['g',r[1],r[2],r[1],r[4]]),p?1:0);if(i<0)return K
return u(r[1]+c-1,r[2]+i)},
INDEX:a=>{const r=g(a[0]);if(!r)return V
let rw=w(A(e(a[1])));if(Z(rw))return rw;let c=1
if(a.length===3){c=w(A(e(a[2])));if(Z(c))return c}
else if(r[2]===r[4]&&r[3]>r[1])c=rw,rw=1
if(rw<1||c<1)return V;if(rw>r[4]-r[2]+1||c>r[3]-r[1]+1)return H
return u(r[1]+c-1,r[2]+rw-1)},
MATCH:a=>{const v=e(a[0]);if(Z(v))return v;if(v===null)return K
const r=g(a[1]);if(!r)return V;let t=a.length===3?w(A(e(a[2]))):1;if(Z(t))return t
t=M.sign(t);if(r[2]!==r[4]&&r[1]!==r[3])return K
const i=k(v,h(r),t);return i<0?K:i+1},
CONCAT:a=>{let s2=''
for(const x of a){const qq=g(x)
for(const v of qq?h(qq):[e(x)]){const t=B(v);if(Z(t))return t;s2+=t}}
return s2},
LEFT:a=>l(a,1),RIGHT:a=>l(a,0),
LEN:a=>{const t=B(e(a[0]));return Z(t)?t:t.length},
DATE:a=>{const v=a.map(x=>w(A(e(x))))
for(const x of v)if(Z(x))return x
const[y,mo,d]=v;if(y<1900||y>9999)return L
const s2=Date.UTC(y,mo-1,d)/864e5+25569;if(s2<61||s2>2958465)return L;return s2},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)}
function l(a,left){const t=B(e(a[0]));if(Z(t))return t
const n=a.length===2?w(A(e(a[1]))):1;if(Z(n))return n;if(n<0)return V
return left?t.slice(0,n):n===0?'':t.slice(-n)}
function Y(a,kk){let n=A(e(a[0]));if(Z(n))return n
n=M.floor(n);if(n<61||n>2958465)return L
const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][kk]}
const N2={'+':(a,b)=>f(a+b),'-':(a,b)=>f(a-b),'*':(a,b)=>f(a*b),'/':(a,b)=>b===0?G:f(a/b),'^':(a,b)=>{if(a===0)return b>0?0:b?G:L;const p=M.pow(a,b);return isNaN(p)?L:f(p)}}
function e(n){switch(n[0]){
case'l':return n[1]
case'r':return u(n[1],n[2])
case'g':return V
case'n':return J
case'u':{const v=e(n[2]);if(n[1]==='+')return v;const x=A(v);return Z(x)?x:-x}
case'p':{const x=A(e(n[1]));return Z(x)?x:x/100}
case'f':{const fn=FN[n[1]];if(fn===undefined)return J;const ar=AR[n[1]];if(ar&&(n[2].length<ar[0]||n[2].length>ar[1]))return V;return fn(n[2])}
case'b':{const op=n[1],x=e(n[2]),y=e(n[3])
if(Z(x))return x;if(Z(y))return y
if(op==='&')return B(x)+B(y)
if('<=>'.includes(op[0])){const o=D(x,y);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const a=A(x),b2=A(y);if(Z(a))return a;if(Z(b2))return b2;return N2[op](a,b2)}}}
const y=v=>{const t=q(v);return Z(v)?v.e:t==='boolean'?(v?'TRUE':'FALSE'):t==='string'?JSON.stringify(v):v??0}
return o.map(r=>{const a=T(r);return r+'\t'+y(u(a[0],a[1]))}).join('\n')+'\n'}
for(const id of s.readdirSync(I).sort()){const d=O+'/'+id;s.mkdirSync(d,{recursive:true});s.writeFileSync(d+'/values.txt',_(s.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
