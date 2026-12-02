import s from"node:fs"
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',P=p.MAKEFUN_OUTPUT_DIR||'/output'
const q=v=>typeof v,M=Math
const[V,D,H,J,N,L,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(x=>({e:x}))
const Z=v=>v?v.e:0
let RF=[],m=new Map()
const X2=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/
const A=v=>{if(Z(v))throw v;if(q(v)==='number')return v;if(v===null)return 0;if(q(v)==='boolean')return v?1:0;const t=X2.exec(v);if(t)return t[4]?+t[1]/100:+t[1];throw V}
const B=v=>{if(Z(v))throw v;return q(v)==='string'?v:v===null?'':q(v)==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)}
const T=v=>{if(Z(v))throw v;if(q(v)==='boolean')return v;if(v===null)return false;if(q(v)==='number')return v!==0;v=v.toUpperCase();if(v==='TRUE')return true;if(v==='FALSE')return false;throw V}
const rk=v=>q(v)==='number'?0:q(v)==='string'?1:2
const nu=v=>q(v)==='number'?0:q(v)==='string'?'':false
const O=(a,b)=>{if(Z(a))throw a;if(Z(b))throw b;if(a===null)a=nu(b);if(b===null)b=nu(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const F=(o,a,b)=>{a=A(a);b=A(b);let y;if(o==='+')y=a+b;else if(o==='-')y=a-b;else if(o==='*')y=a*b;else if(o==='/'){if(b===0)throw D;y=a/b}else{if(a===0&&b===0)throw L;if(a===0&&b<0)throw D;y=a**b;if(isNaN(y))throw L}if(!isFinite(y))throw L;return y}
const W2=v=>M.trunc(v)
const Y=g=>{const o=[];for(let j=g.b;j<=g.d;j++)for(let i=g.a;i<=g.c;i++)o.push(U(i,j));return o}
const n=a=>{const r=[];for(const e of a)if(e&&e.a!==undefined)for(const w of Y(e)){if(Z(w))throw w;if(q(w)==='number')r.push(w)}else r.push(A(e));return r}
const k=(v,l,w)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||v===null||Z(x)||Z(v)||rk(x)!==rk(v))continue;const o=O(x,v);if(w===0){if(o===0)return i}else if(w===1?o<=0:o>=0)f=i;else break}return f}
const h=(a,l)=>{const t2=B(a[0]);const x=a.length===2?W2(A(a[1])):1;if(x<0)throw V;return l?t2.slice(0,x):x?t2.slice(-x):''}
const d2=(a,i)=>{const x=M.floor(A(a[0]));if(x<61||x>2958465)throw L;const t=new Date((x-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][i]}
const FN={SUM:a=>{const x=n(a);let s=0;for(const v of x)s+=v;if(!isFinite(s))throw L;return s},AVERAGE:a=>{const x=n(a);if(!x.length)throw D;const s=x.reduce((p,v)=>p+v,0);if(!isFinite(s/x.length))throw L;return s/x.length},MIN:a=>{const x=n(a);return x.length?M.min(...x):0},MAX:a=>{const x=n(a);return x.length?M.max(...x):0},COUNT:a=>{let c=0;for(const x of a){if(x&&x.a!==undefined){for(const v of Y(x))if(q(v)==='number')c++}else if(x!==null)try{A(x);c++}catch{}}return c},VLOOKUP:a=>{const v=a[0];if(Z(v))throw v;if(v===null)throw N;const t=a[1];if(!t||t.a===undefined)throw V;const c=W2(A(a[2]));const pp=T(a[3]??true);if(c<1)throw V;if(c>t.c-t.a+1)throw H;const i=k(v,Y({a:t.a,b:t.b,c:t.a,d:t.d}),pp?1:0);if(i<0)throw N;return U(t.a+c-1,t.b+i)},INDEX:a=>{const t=a[0];if(!t||t.a===undefined)throw V;let y=W2(A(a[1])),c=a.length===3?W2(A(a[2])):1;if(a.length<3&&t.b===t.d&&t.c>t.a){c=y;y=1}if(y<1||c<1||y>t.d-t.b+1||c>t.c-t.a+1)throw y<1||c<1?V:H;return U(t.a+c-1,t.b+y-1)},MATCH:a=>{const v=a[0];if(Z(v))throw v;if(v===null)throw N;const t=a[1];if(!t||t.a===undefined)throw V;const y=a.length===3?M.sign(W2(A(a[2]))):1;if(t.b!==t.d&&t.a!==t.c)throw N;const i=k(v,Y(t),y);if(i<0)throw N;return i+1},CONCAT:a=>{let s2='';for(const x of a)for(const v of x&&x.a!==undefined?Y(x):[x])s2+=B(v);return s2},LEFT:a=>h(a,1),RIGHT:a=>h(a,0),LEN:a=>B(a[0]).length,DATE:a=>{const p=a.map(x=>W2(A(x)));if(p[0]<1900||p[0]>9999)throw L;const s2=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s2<61||s2>2958465)throw L;return s2},YEAR:a=>d2(a,0),MONTH:a=>d2(a,1),DAY:a=>d2(a,2)}
const K=(s,a)=>{const f=FN[s];if(!f)throw J;return f(a)}
const R=(w,x,y,z)=>({a:w,b:x,c:y,d:z})
const S={F,O,B,T,K,R,J,V}
const W=new Proxy(S,{get:(o,k)=>typeof k!=='string'?o[k]:k in o?o[k]:U(k.charCodeAt(0)-64,+k.slice(1)),has:(o,k)=>typeof k==='string'&&(k in o||/^[A-Z]\d+$/.test(k))})
const U=(c,r)=>{const x=m.get(r*32+c);if(!x)return null;if(x.f===null)return x.v;if(x.i)return C;if(x.v===undefined){try{x.v=new Function('p','with(p){return '+x.f+'}')(W)}catch(e){x.v=Z(e)?e:V}}return x.v}
const $=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function E(src){const tk=[];let mm;$.lastIndex=0;while(mm=$.exec(src))tk.push(mm);let j=0;RF=[]
const at=v=>tk[j]&&tk[j][5]===v
const ref=s2=>[s2.charCodeAt(0)-64,+s2.slice(1)]
const lv=(sub,ops,em)=>()=>{let a=sub(),k;while(tk[j]&&(k=ops.indexOf(tk[j][5]))>=0){j++;a=em(k,a,sub())}return a}
const pr=()=>{const t=tk[j++]
if(t[1]!==undefined)return t[1]
if(t[2]!==undefined)return'"'+t[2].slice(1,-1).replace(/""/g,'\\"')+'"'
if(t[3]!==undefined){const u=t[3].replace(/\$/g,'');const pp=u.split(':');const a=ref(pp[0]),b=pp[1]?ref(pp[1]):a;RF.push([a[0],a[1],b[0],b[1]]);return pp[1]?`R(${a[0]},${a[1]},${b[0]},${b[1]})`:u}
if(t[4]!==undefined){const w=t[4];if(at('(')){j++;const a=[];if(!at(')')){a.push(cm());while(at(',')){j++;a.push(cm())}}j++;if(w==='IF')return a.length<2||a.length>3?'V':`(T(${a[0]})?${a[1]}${a.length===3?':'+a[2]:':false'})`;return`K('${w}',[${a.join(',')}])`}if(w==='TRUE')return'true';if(w==='FALSE')return'false';return'J'}
if(t[5]==='('){const e=cm();j++;return e}return'J'}
const un=()=>at('-')?(j++,`F('-',0,${un()})`):at('+')?(j++,un()):pr()
const pc=()=>{let a=un();while(at('%')){j++;a=`F('/',${a},100)`}return a}
const pw=lv(pc,['^'],(o,a,b)=>`F('^',${a},${b})`)
const ml=lv(pw,['*','/'],(o,a,b)=>`F('${'*/'[o]}',${a},${b})`)
const ad=lv(ml,['+','-'],(o,a,b)=>`F('${'+-'[o]}',${a},${b})`)
const cc=lv(ad,['&'],(o,a,b)=>`B(${a})+B(${b})`)
const cm=lv(cc,['=','<>','<','>','<=','>='],(o,a,b)=>`O(${a},${b})${['===0','!==0','<0','>0','<=0','>=0'][o]}`)
return cm()}
const y=v=>Z(v)?v.e:q(v)==='boolean'?v?'TRUE':'FALSE':q(v)==='string'?JSON.stringify(v):''+(v||0)
const cyc=x=>{const s=new Set([x]),t=[x];while(t.length){const y2=t.pop();for(const g of y2.d)for(let j=g[1];j<=g[3];j++)for(let i=g[0];i<=g[2];i++){const z=m.get(j*32+i);if(!z||!z.f)continue;if(z===x)return true;if(!s.has(z)){s.add(z);t.push(z)}}}return false}
for(const d of s.readdirSync(I)){
m.clear()
const w=s.readFileSync(I+'/'+d+'/workbook.txt','utf8')
const cs=[]
for(const L of w.trim().split('\n')){
const[re,co]=L.split('\t')
const c=re.charCodeAt(0)-64,r=+re.slice(1)
let v,f=null
if(co[0]==='=')f=E(co.slice(1));else v=co[0]==="'"?co.slice(1):co==='TRUE'?true:co==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(co)?+co:co
const x={c,r,v,f,d:RF,i:false}
m.set(r*32+c,x);cs.push(x)}
const fs=cs.filter(x=>x.f)
for(const x of fs)x.i=cyc(x)
const out=fs.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+y(U(x.c,x.r))).join('\n')+'\n'
s.mkdirSync(P+'/'+d,{recursive:true})
s.writeFileSync(P+'/'+d+'/values.txt',out)}
