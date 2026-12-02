import s from'node:fs';const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output'
const M=Math,q=v=>typeof v
const[V,G,H,J,K,L,N]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}))
const Z=v=>v&&v.e,f=x=>isFinite(x)?x:L
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const Y=(v,m)=>{if(v==null)return m===1?0:m===2?'':false;const t=q(v);if(t==='object')return Array.isArray(v)?V:v;if(t==='string'){if(m===1){const x=X.exec(v);return x?x[2]?x[1]/100:+x[1]:V}return m===2?v:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V}if(t==='number')return m===2?''+ +v.toPrecision(15):m===3?v!==0:v;return m===1?v?1:0:m===2?v?'TRUE':'FALSE':v}
const R=v=>q(v)==='number'?0:q(v)==='string'?1:2
const nul=v=>q(v)==='number'?0:q(v)==='string'?'':false
const D=(a,b)=>{if(a===null)a=nul(b);else if(b===null)b=nul(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const w=v=>Z(v)?v:M.trunc(v)
const N2={'+':(a,b)=>f(a+b),'-':(a,b)=>f(a-b),'*':(a,b)=>f(a*b),'/':(a,b)=>b===0?G:f(a/b),'^':(a,b)=>{if(a===0)return b>0?0:b?G:L;const r=M.pow(a,b);return isNaN(r)?L:f(r)}}
const $=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
let RF=[]
const P=src=>{const t=[];let m;$.lastIndex=0;while(m=$.exec(src))t.push(m);return t}
const C=s=>[s.charCodeAt()-64,+s.slice(1)]
let m,u
const Rg=(A,B)=>{const o=[];for(let r=A[1];r<=B[1];r++)for(let c=A[0];c<=B[0];c++)o.push(u(c,r));o.w=B[0]-A[0]+1;o.h=B[1]-A[1]+1;return o}
const k=(v,l,t)=>{let f=-1,j=0;for(const x of l){if(x===null||v===null||Z(x)||Z(v)||R(x)!==R(v)){j++;continue}const o=D(x,v);if(t===0){if(o===0)return j}else if(o*t<=0)f=j;else break;j++}return f}
const E=(ts,ev)=>{
let i=0
const op=v=>ts[i]?.[5]===v
const Th=s=>()=>{const o=i;i=s;const v=cmp(1);i=o;return v}
const Ap=(w,a)=>{const g=FN[w];return g?g(a.map(Th)):J}
const F=(a,o,b)=>{if(Z(a))return a;if(Z(b))return b;if(o==='&')return Y(a,2)+Y(b,2);if('<=>'.includes(o[0])){const d=D(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}const x=Y(a,1),y=Y(b,1);if(Z(x))return x;if(Z(y))return y;return N2[o](x,y)}
const b=(nx,ops)=>e=>{let a=nx(e);while(ts[i]&&ops.includes(ts[i][5])){const o=ts[i++][5],r=nx(e);if(e)a=F(a,o,r)}return a}
const prim=e=>{const t=ts[i++]
if(t[1])return +t[1]
if(t[2])return t[2].slice(1,-1).replaceAll('""','"')
if(t[3]){const[a,c]=t[3].replaceAll('$','').split(':'),A=C(a),B=c?C(c):A;RF.push([A[0],A[1],B[0],B[1]]);return e?(c?Rg(A,B):u(A[0],A[1])):0}
if(t[4]){const w=t[4].toUpperCase()
if(op('(')){i++;const a=[];if(!op(')'))for(;;){const s=i;cmp(0);a.push(s);if(!op(','))break;i++}i++;return e?Ap(w,a):0}
return w==='TRUE'?true:w==='FALSE'?false:J}
const v=cmp(e);i++;return v}
const un=e=>{if(op('-')||op('+')){const o=ts[i++][5],v=un(e);if(!e)return 0;if(o==='+')return v;const x=Y(v,1);return Z(x)?x:-x}return prim(e)}
const pct=e=>{let a=un(e);while(op('%')){i++;if(e){const x=Y(a,1);a=Z(x)?x:x/100}}return a}
const cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(b,pct)
return cmp(ev)}
const Q=a=>a.map(t=>t())
const Ag=(a,mode)=>{let s=0,n=0,mn=1/0,mx=-1/0
for(const x of a){if(Array.isArray(x)){for(const v of x){if(mode===4){if(q(v)==='number')n++}else if(q(v)==='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}else if(Z(v))return v}}else if(mode===4){const t=q(x);if(t==='number')n++;else if(t==='boolean'||(t==='string'&&X.test(x)))n++}else{const c=Y(x,1);if(Z(c))return c;s+=c;n++;if(c<mn)mn=c;if(c>mx)mx=c}}
return mode===0?f(s):mode===1?n?f(s/n):G:mode===2?n?mn:0:mode===3?n?mx:0:n}
const Lr=(a,left)=>{const t=Y(a[0](),2);if(Z(t))return t;const n=a.length>1?w(Y(a[1](),1)):1;if(Z(n))return n;if(n<0)return V;return left?t.slice(0,n):n===0?'':t.slice(-n)}
const Dt=(a,mode)=>{if(mode===0){const v=a.map(t=>w(Y(t(),1)));for(const x of v)if(Z(x))return x;const[y,mo,d]=v;if(y<1900||y>9999)return L;const s=Date.UTC(y,mo-1,d)/864e5+25569;if(s<61||s>2958465)return L;return s}let n=Y(a[0](),1);if(Z(n))return n;n=M.floor(n);if(n<61||n>2958465)return L;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][mode-1]}
const FN={SUM:a=>Ag(Q(a),0),AVERAGE:a=>Ag(Q(a),1),MIN:a=>Ag(Q(a),2),MAX:a=>Ag(Q(a),3),COUNT:a=>Ag(Q(a),4),
IF:a=>{const c=a[0]();if(Z(c))return c;const t=Y(c,3);if(Z(t))return t;return t?a[1]():a.length>2?a[2]():false},
VLOOKUP:a=>{const v=a[0]();if(Z(v))return v;if(v===null)return K;const r=a[1]();if(!Array.isArray(r))return V;const c=w(Y(a[2](),1));if(Z(c))return c;const p=a.length>3?Y(a[3](),3):true;if(Z(p))return p;if(c<1||c>r.w)return c<1?V:H;const i=k(v,r.filter((_,j)=>j%r.w===0),p?1:0);if(i<0)return K;return r[i*r.w+c-1]},
INDEX:a=>{const r=a[0]();if(!Array.isArray(r))return V;let rw=w(Y(a[1](),1));if(Z(rw))return rw;let c=1;if(a.length>2){c=w(Y(a[2](),1));if(Z(c))return c}else if(r.h===1&&r.w>1){c=rw;rw=1}if(rw<1||c<1)return V;if(rw>r.h||c>r.w)return H;return r[(rw-1)*r.w+c-1]},
MATCH:a=>{const v=a[0]();if(Z(v))return v;if(v===null)return K;const r=a[1]();if(!Array.isArray(r))return V;let t=a.length>2?w(Y(a[2](),1)):1;if(Z(t))return t;t=M.sign(t);if(r.h!==1&&r.w!==1)return K;const i=k(v,r,t);return i<0?K:i+1},
CONCAT:a=>{let s='';for(const x of Q(a)){if(Array.isArray(x)){for(const v of x){const b=Y(v,2);if(Z(b))return b;s+=b}}else{const b=Y(x,2);if(Z(b))return b;s+=b}}return s},
LEFT:a=>Lr(a,1),RIGHT:a=>Lr(a,0),
LEN:a=>{const t=Y(a[0](),2);return Z(t)?t:t.length},
DATE:a=>Dt(a,0),YEAR:a=>Dt(a,1),MONTH:a=>Dt(a,2),DAY:a=>Dt(a,3)}
function _(text){m=new Map();RF=[];const o=[]
for(const line of text.trim().split('\n')){
const[ref,s]=line.split('\t'),c=ref.charCodeAt()-64,r=+ref.slice(1),F=s[0]==='='
F&&o.push(ref)
let v,ts=null,rf=[]
if(F){ts=P(s.slice(1));E(ts,0);rf=RF;RF=[]}
if(!F)v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
m.set(r*32+c,{c,r,f:F,t:ts,rf,v})}
const Fm=[...m.values()].filter(x=>x.f)
for(const x of Fm){x.d=[];for(const y of x.rf)for(const g of Fm)if(g.c>=y[0]&&g.c<=y[2]&&g.r>=y[1]&&g.r<=y[3])x.d.push(g)}
const st=[];let ix=0
const visit=v=>{v.i=v.l=ix++;st.push(v);v.o=1;for(const w of v.d)v.l=M.min(v.l,w.i===undefined?(visit(w),w.l):w.o?w.i:1e9);if(v.l===v.i){let w,n=0;do{w=st.pop();w.o=0;w.y=1;n++}while(w!==v);if(n<2&&!v.d.includes(v))v.y=0}}
for(const x of Fm)if(x.i===undefined)visit(x)
u=(c,r)=>{const x=m.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.y)return N;return x.v??(x.v=E(x.t,1))}
const y=v=>{const t=q(v);return Z(v)?v.e:t==='boolean'?(v?'TRUE':'FALSE'):t==='string'?JSON.stringify(v):v??0}
return o.map(r=>{const a=C(r);return r+'\t'+y(u(a[0],a[1]))}).join('\n')+'\n'}
for(const id of s.readdirSync(I).sort()){const d=O+'/'+id;s.mkdirSync(d,{recursive:true});s.writeFileSync(d+'/values.txt',_(s.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
