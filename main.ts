const f=require('node:fs');
I=process.env.MAKEFUN_INPUT_DIR||'/input';O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
[DV,VL,RF,NM,NA,NU,CC]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
iE=v=>typeof v=='string'&&v[0]=='#';fin=x=>Number.isFinite(x)?x:NU;fl=Math.floor;iA=Array.isArray;
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-P]\$?\d{1,2}(?::\$?[A-P]\$?\d{1,2})?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
cp=(s,sc,sr)=>{
const t=[];let i=0,sf=0;TK.lastIndex=0;
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v,cl=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const prim=()=>{
const e=t[i++];
if(e[1])return e[1];
if(e[2])return e[2].replaceAll('""','\\"');
if(e[3]){const p=e[3].replaceAll('$','').split(':'),a=cl(p[0]);if(p[1]==null)return'V('+a+')';const b=cl(p[1]),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);if(c1<=sc&&sc<=c2&&r1<=sr&&sr<=r2)sf=1;return'G('+[c1,r1,c2,r2]+')'}
if(e[4]){const w=e[4];if(op('(')){i++;const a=[];if(!op(')'))do a.push(expr(1));while(op(',')&&++i);i++;return w=='IF'?w+'('+a.map(x=>'()=>'+x)+')':w+'('+a+')'}return w=='TRUE'?'true':w=='FALSE'?'false':'"#NAME?"'}
const x=expr(1);i++;return'('+x+')'};
const un=()=>op('-')?(i++,'U('+un()+',1)'):prim();
const pct=()=>{let a=un();while(op('%'))i++,a='U('+a+')';return a};
const expr=z=>{let a=pct();while(t[i]&&P[t[i][5]]>=z){const o=t[i++][5];a='B('+a+',"'+o+'",'+expr(P[o]+1)+')'}return a};
return[expr(1),sf]};
N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(typeof v=='boolean')return v?1:0;if(v[0]=='#')return v;m=/^\s*(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v);return m?m[2]?+m[1]/100:+m[1]:VL};
T=v=>v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='number'?''+Number(v.toPrecision(15)):v;
Bo=v=>{if(typeof v=='boolean')return v;if(v==null)return false;if(typeof v=='number')return v!=0;if(v[0]=='#')return v;return v=='TRUE'?true:v=='FALSE'?false:VL};
rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
ord=(a,b)=>{x=rk(a);y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
nb=(v,o)=>v==null?o==null?0:typeof o=='number'?0:typeof o=='string'?'':false:v;
lk=(v,l,t)=>{F=-1;for(k=0;k<l.length;k++){x=l[k];if(x==null||iE(x)||rk(x)!=rk(v))continue;o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)F=k;else break}return F};
W=v=>iE(v)?v:Math.trunc(v);
ns=a=>{o=[];for(g of a){if(iA(g)){for(v of g){if(iE(v))return v;if(typeof v=='number')o.push(v)}}else{v=N(g);if(iE(v))return v;o.push(v)}}return o};
ag=(a,f)=>{x=ns(a);return iE(x)?x:f(x)};
sm=x=>x.reduce((s,y)=>s+y,0);
sd=(s,r,l)=>{t=T(s);if(iE(t))return t;n=r.length?W(N(r[0])):1;if(iE(n))return n;return n<0?VL:l?t.slice(0,n):n==0?'':t.slice(-n)};
pt=(v,k)=>{n=N(v);if(iE(n))return n;d=new Date((fl(n)-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
SUM=(...a)=>ag(a,x=>fin(sm(x)));AVERAGE=(...a)=>ag(a,x=>x.length?fin(sm(x)/x.length):DV);
MIN=(...a)=>ag(a,x=>x.length?Math.min(...x):0);MAX=(...a)=>ag(a,x=>x.length?Math.max(...x):0);
COUNT=(...a)=>{n=0;for(g of a){if(iA(g)){for(v of g)if(typeof v=='number')n++}else{t=typeof g;if(t=='number'||t=='boolean'||(t=='string'&&!iE(N(g))))n++}}return n};
IF=(c,a,b)=>{x=Bo(c());return iE(x)?x:x?a():(b?b():false)};
VLOOKUP=(v,t,c,...r)=>{if(iE(v))return v;if(v==null)return NA;if(!iA(t))return VL;c=W(N(c));if(iE(c))return c;p=r.length?Bo(r[0]):true;if(iE(p))return p;if(c<1)return VL;if(c>t.w)return RF;k=lk(v,t.filter((_,i)=>i%t.w==0),p?1:0);return k<0?NA:t[k*t.w+c-1]};
INDEX=(t,r,c)=>{if(!iA(t))return VL;r=W(N(r));if(iE(r))return r;c=c==null?1:W(N(c));if(iE(c))return c;if(r<1||c<1)return VL;if(r>t.h||c>t.w)return RF;return t[(r-1)*t.w+c-1]};
MATCH=(v,t,...r)=>{if(iE(v))return v;if(v==null)return NA;if(!iA(t))return VL;y=r.length?W(N(r[0])):1;if(iE(y))return y;if(t.w>1&&t.h>1)return NA;k=lk(v,t,Math.sign(y));return k<0?NA:k+1};
CONCAT=(...a)=>{s='';for(g of a)for(v of iA(g)?g:[g]){t=T(v);if(iE(t))return t;s+=t}return s};
LEFT=(s,...r)=>sd(s,r,1);RIGHT=(s,...r)=>sd(s,r,0);
LEN=s=>{t=T(s);return iE(t)?t:t.length};
DATE=(...a)=>{p=a.map(g=>W(N(g)));if(p.some(iE))return p.find(iE);return p[0]<1900?NU:Date.UTC(p[0],p[1]-1,1)/864e5+p[2]+25568};
YEAR=v=>pt(v,0);MONTH=v=>pt(v,1);DAY=v=>pt(v,2);
B=(a,o,b)=>{
if(o=='&'){s=T(a);if(iE(s))return s;t=T(b);return iE(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(iE(a))return a;if(iE(b))return b;[a,b]=[nb(a,b),nb(b,a)];d=ord(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
x=N(a);if(iE(x))return x;y=N(b);if(iE(y))return y;
if(o=='/')return y==0?DV:fin(x/y);
if(o=='^'){if(x==0&&y==0)return NU;if(x==0&&y<0)return DV;p=x**y;return Number.isNaN(p)?NU:fin(p)}
return fin(o=='+'?x+y:o=='-'?x-y:x*y)};
U=(a,p)=>{x=N(a);return iE(x)?x:p?(x===0?0:-x):x/100};
wb=text=>{
const M=new Map(),od=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[ref,s]=ln.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]=='='){const[cd,ci]=cp(s.slice(1),c,r);x.e=cd;x.ci=ci;od.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const V=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.e)return x.v;if(x.v!==undefined)return x.v;if(x.ci)return CC;if(x.b)return CC;x.b=1;let v;try{v=eval(x.e)}catch{v=NM}return x.v=v==null?0:v};
const G=(c1,r1,c2,r2)=>{const a=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)a.push(V(c,r));a.w=c2-c1+1;a.h=r2-r1+1;return a};
const fm=v=>iE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':String(v);
return od.map(x=>`${x.ref}\t${fm(V(x.c,x.r))}\n`).join('')};
for(id of f.readdirSync(I)){f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
