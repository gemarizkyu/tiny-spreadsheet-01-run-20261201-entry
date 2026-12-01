import fs from'node:fs';
const E=c=>({e:c}),e=v=>v&&v.e;
const[D0,V0,R0,N0,A0,U0,C0]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
let PF;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const parse=s=>{const t=[];let m;PF=[];for(TOK.lastIndex=0;m=TOK.exec(s);)t.push(m);let i=0;
const op=v=>t[i]?.[5]==v;
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const q=x[3].replaceAll('$','').split(':'),a=at(q[0]),b=at(q[1]||q[0]);a[0]>b[0]&&([a[0],b[0]]=[b[0],a[0]]),a[1]>b[1]&&([a[1],b[1]]=[b[1],a[1]]);for(let r=a[1];r<=b[1];r++)for(let c=a[0];c<=b[0];c++)PF.push(['r',c,r]);return q[1]?['g',a[0],a[1],b[0],b[1]]:['r',a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w];for(i++;!op(')');op(',')&&i++)a.push(pr(1));i++;return['f',w,a]}
const z=pr(1);return i++,z};
const un=()=>(op('-')||op('+'))?['n',t[i++][5],un()]:prim();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const pr=m=>{let a=pc();while(PR[t[i]?.[5]]>=m){const o=t[i++][5];a=['b',o,a,pr(PR[o]+1)]}return a};
return pr(1)};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const G=x=>isFinite(x)?x:U0;
const N=v=>{if(v===+v)return v;if(v===null)return 0;if(e(v))return v;if(v===!!v)return+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):V0};
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(e(v))return v;if(v===!!v)return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))};
const B=v=>{if(v===!!v)return v;if(e(v))return v;if(v===null)return false;if(v===+v)return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V0};
const K=v=>v===+v?0:typeof v=='string'?1:2;
const J=v=>v===+v?0:typeof v=='string'?'':false;
const O=(a,b)=>{a=a??J(b);b=b??J(a);const x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const Q=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const ac=(a,l,h)=>a.length<l||a.length>h;
const wb=t=>{const C={},fr=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),p=at(r),x={};
if(s[0]=='='){x.a=parse(s.slice(1));x.d=PF;fr.push(r)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(+s==s?+s:s);
C[p[1]*32+p[0]]=x}
for(const k in C){const f=C[k];if(!f.a)continue;const d=new Set();for(const n of f.d){const g=C[n[2]*32+n[1]];g&&g.a&&d.add(g)}f.dp=[...d]}
for(const k in C){const f=C[k];if(!f.a)continue;const sn=new Set([f]),sk=[f];for(let j=0;j<sk.length;j++)for(const d of sk[j].dp){if(d===f){f.circ=1;j=1e9;break}if(!sn.has(d))sn.add(d),sk.push(d)}}
const V=(c,r)=>{const x=C[r*32+c];if(!x||!x.a)return x?x.v:null;if(x.circ)return C0;return x.v==null?x.v=ev(x.a)??0:x.v};
const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?A(q):[ev(n)]){const y=q?v:N(v);if(e(y))return y;y===+y&&o.push(y)}}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||K(x)!=K(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const Z=a=>{const v=N(ev(a));return e(v)?v:Math.trunc(v)};
const ag=(a,d)=>{const x=U(a);if(e(x))return x;const s=x.reduce((p,y)=>p+y,0);return d?x.length?G(s/x.length):D0:G(s)};
const ex=(a,h)=>{const x=U(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const sd=(a,l)=>{if(ac(a,1,2))return V0;const t=T(ev(a[0]));if(e(t))return t;const n=a[1]?Z(a[1]):1;if(e(n))return n;if(n<0)return V0;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(ac(a,1,1))return V0;let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U0;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))v===+v&&n++}else{const v=ev(x);n+=v===+v||v===!!v||v!=null&&!e(N(v))?1:0}}return n},
IF:a=>{if(ac(a,2,3))return V0;const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(ac(a,3,4))return V0;const v=ev(a[0]);if(e(v))return v;if(v===null)return A0;const q=Q(a[1]);if(!q)return V0;const c=Z(a[2]);if(e(c))return c;const p=a[3]?B(ev(a[3])):true;if(e(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?V0:R0;const k=L(v,A(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A0:V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ac(a,2,3))return V0;const q=Q(a[0]);if(!q)return V0;let r=Z(a[1]),c=1;if(e(r))return r;if(a[2]){c=Z(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?V0:R0;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ac(a,2,3))return V0;const v=ev(a[0]);if(e(v))return v;if(v===null)return A0;const q=Q(a[1]);if(!q)return V0;let t=a[2]?Z(a[2]):1;if(e(t))return t;if(q[2]!=q[4]&&q[1]!=q[3])return A0;const k=L(v,A(q),Math.sign(t));return k<0?A0:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))return V0;const t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ac(a,3,3))return V0;const[y,m,d]=a.map(Z);for(const v of[y,m,d])if(e(v))return v;if(y<1900||y>9999)return U0;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>60&&s<2958466?s:U0},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='r')return V(n[1],n[2]);
if(k=='g')return V0;
if(k=='w')return N0;
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0}
if(k=='p'){const x=N(ev(n[1]));return e(x)?x:x/100}
if(k=='f'){const f=F[n[1]];return f?f(n[2]):N0}
return bi(n[1],ev(n[2]),ev(n[3]))};
const bi=(o,a,b)=>{if(o=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const d=O(a,b);return o=='='?!d:o=='<>'?!!d:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o=='+')return G(x+y);if(o=='-')return G(x-y);if(o=='*')return G(x*y);if(o=='/')return y?G(x/y):D0;
if(!x)return y==0?U0:y<0?D0:0;const p=x**y;return p!=p?U0:G(p)};
const fm=v=>e(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return fr.map(r=>r+'\t'+fm(V(...at(r)))+'\n').join('')};
for(const id of fs.readdirSync('/input')){fs.mkdirSync('/output/'+id,{recursive:true});fs.writeFileSync('/output/'+id+'/values.txt',wb(''+fs.readFileSync('/input/'+id+'/workbook.txt')))}