import s from'node:fs'
const p=process.env,j=p.MAKEFUN_INPUT_DIR||'/input',o=p.MAKEFUN_OUTPUT_DIR||'/output'
const M=Math,q=v=>typeof v
const[V,D,H,J,N,L,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}))
const Z=v=>v&&v.e
const R=(a,b,c,d)=>({a,b,c,d})
let m=new Map(),RF=[]
const G=(c,r)=>{const x=m.get(r*32+c);if(!x)return null;if(x.f===null)return x.v;if(x.i)return C;if(x.v===undefined){try{x.v=eval(x.f)}catch(e){x.v=Z(e)?e:V}if(x.v&&x.v.a!==undefined)x.v=x.v.a===x.v.c&&x.v.b===x.v.d?G(x.v.a,x.v.b):V}return x.v}
const X=x=>{if(x&&x.a!==undefined)x=x.a===x.c&&x.b===x.d?G(x.a,x.b):V;if(Z(x))throw x;return x}
let t
const A=v=>{v=X(v);if(q(v)==='number')return v;if(v===null)return 0;if(q(v)==='boolean')return v?1:0;if((t=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v)))return t[4]?+t[1]/100:+t[1];throw V}
const B=v=>{v=X(v);return q(v)==='string'?v:v===null?'':q(v)==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)}
const T=v=>{v=X(v);if(q(v)==='boolean')return v;if(v===null)return false;if(q(v)==='number')return v!==0;v=v.toUpperCase();if(v==='TRUE')return true;if(v==='FALSE')return false;throw V}
const r=v=>q(v)==='number'?0:q(v)==='string'?1:2
const O=(a,b)=>{a=X(a);b=X(b);if(a===null)a=q(b)==='number'?0:q(b)==='string'?'':false;if(b===null)b=q(a)==='number'?0:q(a)==='string'?'':false;const x=r(a),y=r(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const F=(o,a,b)=>{a=A(a);b=A(b);let y;if(o==='+')y=a+b;else if(o==='-')y=a-b;else if(o==='*')y=a*b;else if(o==='/'){if(b===0)throw D;y=a/b}else{if(a===0&&b===0)throw L;if(a===0&&b<0)throw D;y=M.pow(a,b);if(isNaN(y))throw L}if(!isFinite(y))throw L;return y}
const W=v=>M.trunc(v)
const Y=g=>{const o=[];for(let j=g.b;j<=g.d;j++)for(let i=g.a;i<=g.c;i++)o.push(G(i,j));return o}
const n=a=>{const o=[];for(const x of a)if(x&&x.a!==undefined)for(const v of Y(x)){if(Z(v))throw v;if(q(v)==='number')o.push(v)}else o.push(A(x));return o}
const k=(v,l,w)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||v===null||Z(x)||Z(v)||r(x)!==r(v))continue;const o=O(x,v);if(w===0){if(o===0)return i}else if(w===1?o<=0:o>=0)f=i;else break}return f}
const h=(a,l)=>{const t2=B(a[0]);const x=a.length===2?W(A(a[1])):1;if(x<0)throw V;return l?t2.slice(0,x):x?t2.slice(-x):''}
const d2=(a,i)=>{const x=M.floor(A(a[0]));if(x<61||x>2958465)throw L;const d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][i]}
const FN={SUM:a=>{const x=n(a);let s=0;for(const v of x)s+=v;if(!isFinite(s))throw L;return s},AVERAGE:a=>{const x=n(a);if(!x.length)throw D;const s=x.reduce((p,v)=>p+v,0);if(!isFinite(s/x.length))throw L;return s/x.length},MIN:a=>{const x=n(a);return x.length?M.min(...x):0},MAX:a=>{const x=n(a);return x.length?M.max(...x):0},COUNT:a=>{let c=0;for(const x of a){if(x&&x.a!==undefined){for(const v of Y(x))if(q(v)==='number')c++}else if(x!==null)try{A(x);c++}catch(e){}}return c},VLOOKUP:a=>{const v=X(a[0]);if(v===null)throw N;const t=a[1];if(!t||t.a===undefined)throw V;const c=W(A(a[2]));const pp=T(a[3]??true);if(c<1)throw V;if(c>t.c-t.a+1)throw H;const i=k(v,Y({...t,c:t.a}),pp?1:0);if(i<0)throw N;return G(t.a+c-1,t.b+i)},INDEX:a=>{const t=a[0];if(!t||t.a===undefined)throw V;let y=W(A(a[1])),c=a.length===3?W(A(a[2])):1;if(a.length<3&&t.b===t.d&&t.c>t.a){c=y;y=1}if(y<1||c<1||y>t.d-t.b+1||c>t.c-t.a+1)throw y<1||c<1?V:H;return G(t.a+c-1,t.b+y-1)},MATCH:a=>{const v=X(a[0]);if(v===null)throw N;const t=a[1];if(!t||t.a===undefined)throw V;const y=a.length===3?M.sign(W(A(a[2]))):1;if(t.b!==t.d&&t.a!==t.c)throw N;const i=k(v,Y(t),y);if(i<0)throw N;return i+1},CONCAT:a=>{let s2='';for(const x of a)for(const v of x&&x.a!==undefined?Y(x):[x])s2+=B(v);return s2},LEFT:a=>h(a,1),RIGHT:a=>h(a,0),LEN:a=>B(a[0]).length,DATE:a=>{const p=a.map(x=>W(A(x)));if(p[0]<1900||p[0]>9999)throw L;const s2=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s2<61||s2>2958465)throw L;return s2},YEAR:a=>d2(a,0),MONTH:a=>d2(a,1),DAY:a=>d2(a,2)}
const AR={VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1],LEFT:[1,2],RIGHT:[1,2]}
const K=(s2,a)=>{const fn=Object.hasOwn(FN,s2)?FN[s2]:0;if(!fn)throw J;const rr=AR[s2];if(rr&&(a.length<rr[0]||a.length>rr[1]))throw V;return fn(a)}
const $=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function E(src){const ts=[];let mm;$.lastIndex=0;while(mm=$.exec(src))ts.push(mm);let i=0;RF=[]
const op=v=>ts[i]&&ts[i][5]===v
const T2=s2=>[s2.charCodeAt(0)-64,+s2.slice(1)]
const bin=(n,o,f2)=>()=>{let a=n(),pp;while(ts[i]&&(pp=o.indexOf(ts[i][5]))>=0){i++;a=f2(pp,a,n())}return a}
const prim=()=>{const t=ts[i++];if(t[1]!==undefined)return t[1];if(t[2]!==undefined)return t[2].replace(/""/g,'\\"');if(t[3]!==undefined){const u=t[3].replace(/\$/g,'');const pp=u.split(':');const a=T2(pp[0]),b=pp[1]?T2(pp[1]):a;RF.push([a[0],a[1],b[0],b[1]]);return"R("+a[0]+","+a[1]+","+b[0]+","+b[1]+")"}if(t[4]!==undefined){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}i++;if(w==='IF')return a.length<2||a.length>3?"V":"(T("+a[0]+")?"+a[1]+(a.length===3?":"+a[2]:":false")+")";return"K('"+w+"',["+a.join(',')+"])"}if(w==='TRUE')return'true';if(w==='FALSE')return'false';return'J'}if(t[5]==='('){const e=cmp();i++;return e}return'J'}
const un=()=>op('-')?(i++,"F('-',0,"+un()+")"):op('+')?(i++,un()):prim()
const pct=()=>{let a=un();while(op('%')){i++;a="F('/',"+a+",100)"}return a}
const pow=bin(pct,['^'],(o,a,b)=>"F('^',"+a+","+b+")")
const pro=bin(pow,['*','/'],(o,a,b)=>"F('"+'*/'[o]+"',"+a+","+b+")")
const sum=bin(pro,['+','-'],(o,a,b)=>"F('"+'+-'[o]+"',"+a+","+b+")")
const cat=bin(sum,['&'],(o,a,b)=>"B("+a+")+B("+b+")")
const cmp=bin(cat,['=','<>','<','>','<=','>='],(o,a,b)=>"O("+a+","+b+")"+['===0','!==0','<0','>0','<=0','>=0'][o])
return cmp()}
const y=v=>Z(v)?v.e:q(v)==='boolean'?(v?'TRUE':'FALSE'):q(v)==='string'?JSON.stringify(v):''+(v||0)
for(const d of s.readdirSync(j)){
m=new Map()
const w=s.readFileSync(j+'/'+d+'/workbook.txt','utf8')
const cells=[]
for(const line of w.trim().split('\n')){
const[ref,ct]=line.split('\t')
const c=ref.charCodeAt(0)-64,r=+ref.slice(1)
let f=null,v
if(ct[0]==='=')f=E(ct.slice(1));else v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct
const x={c,r,f,v,d:RF,i:false}
m.set(r*32+c,x);cells.push(x)}
const fs=cells.filter(x=>x.f)
for(const x of fs){const st=[x],s2=[x];let bad=false;while(st.length&&!bad){const y2=st.pop();for(const g2 of y2.d)for(let j=g2[1];j<=g2[3];j++)for(let i=g2[0];i<=g2[2];i++){const z=m.get(j*32+i);if(!z||z.f===null)continue;if(z===x){bad=true;break}if(!s2.includes(z)){s2.push(z);st.push(z)}}}x.i=bad}
let out=fs.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+y(G(x.c,x.r))).join('\n')+'\n'
s.mkdirSync(o+'/'+d,{recursive:true})
s.writeFileSync(o+'/'+d+'/values.txt',out)}
