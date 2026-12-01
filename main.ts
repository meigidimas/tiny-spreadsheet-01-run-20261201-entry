import{readdirSync as ls,readFileSync as rd,writeFileSync as wr,mkdirSync as md}from'node:fs';
const M=Math,e0={e:'#VALUE!'},e1={e:'#DIV/0!'},e2={e:'#REF!'},e3={e:'#NAME?'},e4={e:'#N/A'},e5={e:'#NUM!'},e6={e:'#CIRC!'},I=v=>v&&v.e;
const N=v=>{if(v===null)return 0;if(I(v))return v;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;const m=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/.exec(v.trim());return m?(m[2]?+m[1]/100:+m[1]):e0;};
const T=v=>v===null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):I(v)?v:''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:I(v)?v:{true:true,false:false}[v.toLowerCase()]??e0;
const q=v=>{if(I(v))throw v;return v;};
const TA=(a,x,y)=>{if(a.length<x||y!==undefined&&a.length>y)throw e0;};
function P(s){let p=0;
function ex(mn){let l,m;const c=s[p];
if(c=='-'||c==='+'){p++;l=ex(6);if(c=='-')l=['u',l];}else l=prim();
while(s[p]==='%'){p++;l=['p',l];}
while(m=/^(<=|>=|<>|[=<>&*\/+^-])/.exec(s.slice(p))){const o=m[0],lv=o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:1;if(lv<mn)break;p+=o.length;l=['o',o,l,ex(lv+1)];}return l;}
function prim(){const ch=s[p];
if(ch>='0'&&ch<='9'||ch==='.'){const m=/^(?:\d+(?:\.\d+)?|\.\d+)/.exec(s.slice(p));p+=m[0].length;return['n',+m[0]];}
if(ch==='"'){const m=/^"((?:[^"]|"")*)"/.exec(s.slice(p));p+=m[0].length;return['s',m[1].replace(/""/g,'"')];}
if(ch==='('){p++;const x=ex(0);if(s[p]===')')p++;return x;}
const m=/^\$?([A-Za-z]+)\$?(\d*)(?::\$?([A-Za-z])\$?(\d+))?/.exec(s.slice(p));if(!m)return['c',[],''];p+=m[0].length;const w=m[1].toUpperCase(),d=m[2];
if(d&&w.length===1){const r=+d;if(r>=1&&r<=999){if(m[3]){const c=w.charCodeAt(0)-65,e=m[3].toUpperCase().charCodeAt(0)-65,a=+m[4];return['R',r<a?r:a,c<e?c:e,r<a?a:r,c<e?e:c];}return['r',r,w.charCodeAt(0)-65];}}
if(s[p]==='('){p++;const a=[];for(;s[p]!==')'&&s[p];a.push(ex(0)))if(s[p]===',')p++;if(s[p]===')')p++;return['c',a,w];}
if(!d&&(w=='TRUE'||w=='FALSE'))return['b',w=='TRUE'];
return['c',[],w];}
return ex(0);}
function R(n,o){if(n[0]=='r'||n[0]=='R')o.push(...J(n));else if(n[0]=='c')for(const x of n[1])R(x,o);else if(n[0]=='o'){R(n[2],o);R(n[3],o);}else if(n[0]=='u'||n[0]=='p')R(n[1],o);}
function C(a,b){if(I(a)||I(b))return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const t=v=>typeof v=='number'?0:typeof v=='string'?1:2,ra=t(a),rb=t(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}return a<b?-1:a>b?1:0;}
function O(x,a,b){if(x=='&')return T(a)+T(b);
if('<>=<=>='.includes(x)){const k=C(a,b);return x=='='?k===0:x=='<>'?k!==0:x=='<'?k<0:x=='>'?k>0:x=='<='?k<=0:k>=0;}
const u=q(N(a)),y=q(N(b));let r;
if(x==='/'){if(y===0)return e1;r=u/y;}
else if(x==='^'){if(u===0&&y<=0)return y?e1:e5;r=M.pow(u,y);if(r!==r)return e5;}
else r={'+':u+y,'-':u-y,'*':u*y}[x];
if(!isFinite(r))return e5;return r||0;}
const D=t=>t[0]=='r'?[t[1],t[1],t[2],t[2]]:[t[1],t[3],t[2],t[4]];
function J(n){if(n[0]=='r')return[n[1]*26+n[2]];if(n[0]=='R'){const o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)o.push(r*26+c);return o;}return null;}
let S,Y;
function V(k){const g=S.get(k);if(!g||!g.f)return g?g.v:null;if(Y.has(k))return e6;if(g.done)return g.m;let v;try{v=Z(g.f);}catch(x){v=x&&x.e?x:e5;}return g.done=true,g.m=v;}
function Z(n){switch(n[0]){
case 'n':case 's':case 'b':return n[1];
case 'r':return V(n[1]*26+n[2]);
case 'R':return e0;
case 'p':case 'u':{const v=q(N(Z(n[1])));return n[0]=='p'?v/100:-v||0;}
case 'o':{const l=q(Z(n[2])),r=q(Z(n[3]));return O(n[1],l,r);}
case 'c':return F(n[2],n[1]);}}
function it(a,f,g){for(const x of a){const c=J(x);if(c)for(const k of c)f(V(k));else g(Z(x));}}
function G(m,a){TA(a,1);const ns=[];let n=0;it(a,v=>{if(m=='COUNT'){if(typeof v=='number')n++;}else{if(I(v))throw v;if(typeof v=='number')ns.push(v);}},v=>{if(m=='COUNT'){if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!I(N(v)))n++;}else ns.push(q(N(v)));});
if(m=='COUNT')return n;
if(m=='SUM'||m=='AVERAGE'){const s=ns.reduce((x,y)=>x+y,0);if(!isFinite(s))return e5;return m=='SUM'?s:ns.length?s/ns.length:e1;}
return ns.length?M[m=='MIN'?'min':'max'](...ns):0;}
const U=Date.UTC(1899,11,30);
function L(v,cs,ty){let f=-1;for(let i=0;i<cs.length;i++){const cv=V(cs[i]);if(cv===null||I(cv)||typeof cv!==typeof v)continue;const k=C(cv,v);if(ty===0){if(k===0)return i+1;}else if(ty*k<=0)f=i+1;else break;}return f;}
function F(m,a){switch(m){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':case 'COUNT':return G(m,a);
case 'IF':{TA(a,2,3);return q(B(Z(a[0])))?Z(a[1]):a.length>2?Z(a[2]):false;}
case 'VLOOKUP':case 'MATCH':{const w=m=='VLOOKUP';TA(a,w?3:2,w?4:3);const v=q(Z(a[0]));if(v===null)return e4;const cs=J(a[1]);if(!cs)return e0;const[r1,r2,c1,c2]=D(a[1]);let ty=1;
if(w){const ci=M.trunc(q(N(Z(a[2]))));if(a.length>3)ty=q(B(Z(a[3])))?1:0;if(ci<1)return e0;if(ci>c2-c1+1)return e2;const f=L(v,cs.filter(k=>k%26==c1),ty);if(f<0)return e4;return V((r1+f-1)*26+c1+ci-1);}
if(a.length>2)ty=M.sign(M.trunc(q(N(Z(a[2])))));
if(r2-r1+1>1&&c2-c1+1>1)return e4;const f=L(v,cs,ty);if(f<0)return e4;return f;}
case 'INDEX':{TA(a,2,3);if(!J(a[0]))return e0;const[r1,r2,c1,c2]=D(a[0]);
const x=M.trunc(q(N(Z(a[1]))));let row=x,col=1;
if(a.length===2){if(r2-r1+1===1&&c2-c1+1>1){row=1;col=x;}}
else col=M.trunc(q(N(Z(a[2]))));
if(row<1||col<1)return e0;if(row>r2-r1+1||col>c2-c1+1)return e2;return V((r1+row-1)*26+c1+col-1);}
case 'CONCAT':{TA(a,1);let s='';const f=v=>{s+=T(q(v));};it(a,f,f);return s;}
case 'LEFT':case 'RIGHT':{TA(a,1,2);const t=q(T(Z(a[0])));const n=a.length>1?M.trunc(q(N(Z(a[1])))):1;if(n<0)return e0;return m=='LEFT'?t.slice(0,n):t.slice(-n||t.length);}
case 'LEN':{TA(a,1);return q(T(Z(a[0]))).length;}
case 'DATE':{TA(a,3);const v=a.map(x=>M.trunc(q(N(Z(x)))));if(v[0]<1900||v[0]>9999)return e5;const t=Date.UTC(v[0],v[1]-1,v[2]);if(t!==t)return e5;const s=M.round((t-U)/864e5);return s<61||s>2958465?e5:s;}
case 'YEAR':case 'MONTH':case 'DAY':{TA(a,1);const f=M.floor(q(N(Z(a[0]))));if(f<61||f>2958465)return e5;const d=new Date(U+f*864e5);return m=='YEAR'?d.getUTCFullYear():m=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
default:return e3;}}
function W(v){return v===null?'0':I(v)?v.e:typeof v=='number'?v+'':typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v);}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const id of ls(IN)){
const L=rd(IN+'/'+id+'/workbook.txt','utf8').split('\n');
S=new Map();const fm=[];
for(const ln of L){if(!ln)continue;const[rf,ct]=ln.split('\t');const k=(+rf.slice(1))*26+rf.charCodeAt(0)-65;
if(ct[0]==='='){const f=P(ct.slice(1));S.set(k,{f});fm.push([k,rf]);}
else S.set(k,{v:ct[0]==="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)});}
const dc=(k,v,sn)=>{const o=[];R(S.get(v).f,o);return o.some(w=>w===k||S.get(w)?.f&&!sn.has(w)&&(sn.add(w),dc(k,w,sn)));};
Y=new Set();for(const[k]of fm)dc(k,k,new Set([k]))&&Y.add(k);
md(OU+'/'+id,{recursive:true});wr(OU+'/'+id+'/values.txt',fm.map(([k,rf])=>rf+'\t'+W(V(k))).join('\n')+(fm.length?'\n':''));}
