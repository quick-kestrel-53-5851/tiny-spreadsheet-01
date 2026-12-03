import{readdirSync as D,readFileSync as F,writeFileSync as W,mkdirSync as M,existsSync as X}from"node:fs";
const E=x=>({e:x}),I=x=>x&&x.e!==undefined;
const P=n=>""+(+n.toPrecision(15));
const tn=v=>{if(I(v))return v;if(v==null)return 0;if(typeof v!="string")return+v;let m=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?$/.exec(String(v).trim());return m?+m[1]/(m[2]?100:1):E("#VALUE!")};
const ts=v=>{if(I(v))return v;if(v==null)return"";if(typeof v=="number")return P(v);return typeof v=="boolean"?(v?"TRUE":"FALSE"):v};
const tb=v=>{if(I(v))return v;if(typeof v!="string")return!!v;let s=v.trim().toUpperCase();return s==="TRUE"?true:s==="FALSE"?false:E("#VALUE!")};
const cp=(a,b)=>{if(I(a))return a;if(I(b))return b;a=a??0;b=b??0;let x="nsb".indexOf((typeof a)[0]),y="nsb".indexOf((typeof b)[0]);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const pr=r=>{let q=/^\$?([A-Za-z]+)\$?([0-9]+)$/.exec(r);if(!q)return null;let c=0;for(let h of q[1])c=c*26+(h.charCodeAt(0)&31);return q[2]<1||c<1?null:[c,+q[2]]};
const rf=(c,r)=>c?rf((c-1)/26|0,String.fromCharCode(65+(c-1)%26)+r):r;
const rg=(a,b)=>{let o=[],c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(rf(c,r));return o};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){let x=L[k];if(x==null||I(x)||typeof x!==typeof v)continue;let c=cp(x,v);if(t===0){if(c===0)return k}else if(t===1?c<=0:c>=0)f=k;else break}return f};
let cells=new Map(),cyc=new Set();
function get(r){let c=cells.get(r);if(!c)return null;if(c[2])return c[2]>1?c[3]:(cyc.add(r),E("#CIRC!"));c[2]=1;let v=c[1]?V(ev(c[1])):lit(c[0]);c[2]=2;c[3]=cyc.has(r)?E("#CIRC!"):v;return c[3]}
function lit(s){if(s[0]==="'")return s.slice(1);if(s==="TRUE"||s==="FALSE")return s==="TRUE";let m=/^(-?\d+(\.\d+)?)$/.exec(s);if(m){let n=+m[1];return isFinite(n)?n:E("#NUM!")}return s}
function ev(f){let i=0,S=f;const ws=()=>{while(S[i]===" ")i++},R=()=>S.slice(i),RR=/^\$?[A-Za-z]\$?[1-9][0-9]{0,2}/;
const bn=(n,o)=>()=>{let l=n();for(;;){ws();if(!o.includes(S[i]))break;let p=S[i];i++;l=[p,l,n()]}return l};
const pr2=()=>{ws();
if(S[i]==="("){i++;let v=cmp1();ws();if(S[i]===")"){i++;return v}return E("#VALUE!")}
if(S[i]==='"'){let j=S.indexOf('"',i+1);if(j<0)return E("#VALUE!");let o=S.slice(i+1,j);i=j+1;return["s",o]}
let m=/^\d*\.?\d+(?:[eE][+-]?\d+)?/.exec(R());if(m){i+=m[0].length;let n=+m[0];return isFinite(n)?["n",n]:E("#NUM!")}
let rm=RR.exec(R());
if(rm&&S[i+rm[0].length]!=="("){i+=rm[0].length;let r=pr(rm[0]);if(!r)return E("#REF!");ws();
if(S[i]===":"){i++;let q=RR.exec(R());if(!q)return E("#REF!");i+=q[0].length;let r2=pr(q[0]);if(!r2)return E("#REF!");return["g",rg(r,r2)]}
return["r",rf(r[0],r[1])]}
let im=/^[A-Za-z][A-Za-z0-9]*/.exec(R());if(!im)return E("#VALUE!");let n=im[0];i+=n.length;ws();
if(S[i]==="("){i++;let a=[];ws();if(S[i]!==")"){for(;;){a.push(cmp1());ws();if(S[i]===",")i++;else break}}if(S[i]===")")i++;else return E("#VALUE!");return["f",n.toUpperCase(),a]}
let u=n.toUpperCase();if(u==="TRUE")return["b",true];if(u==="FALSE")return["b",false];return E("#NAME?")};
const pf=()=>{let v=pr2();for(;;){ws();if(S[i]==="%"){i++;v=["p",v]}else break}return v};
const un=()=>{ws();if(S[i]==="-"){i++;return["u",un()]}return pf()};
const pw=()=>{let l=un();ws();if(S[i]==="^"){i++;let r=pw();return["^",l,r]}return l};
const ml=bn(pw,"*/"),ad=bn(ml,"+-"),cc=bn(ad,"&");
const cmp1=()=>{let l=cc();for(;;){ws();let m=/^(<>|<=|>=|=|<|>)/.exec(R());if(!m)break;i+=m[0].length;let r=cc();l=["c",m[0],l,r]}return l};
let v=cmp1();ws();return i<S.length?E("#VALUE!"):v}
function V(n){if(I(n))return n;switch(n[0]){
case"n":case"s":case"b":return n[1];
case"r":return get(n[1]);
case"u":{let t=tn(V(n[1]));return I(t)?t:-t}
case"p":{let t=tn(V(n[1]));return I(t)?t:t/100}
case"&":{let a=ts(V(n[1]));if(I(a))return a;let b=ts(V(n[2]));return I(b)?b:a+b}
case"+":case"-":case"*":case"/":case"^":{let a=tn(V(n[1])),b=tn(V(n[2]));if(I(a))return a;if(I(b))return b;let o=n[0];
if(o==="/"&&b===0||o==="^"&&a===0&&b<0)return E("#DIV/0!");
if(o==="^"&&(a===0&&b===0||a<0&&(b|0)!==b))return E("#NUM!");
let r=o==="+"?a+b:o==="-"?a-b:o==="*"?a*b:o==="/"?a/b:Math.pow(a,b);return isFinite(r)?r:E("#NUM!")}
case"c":{let c=cp(V(n[2]),V(n[3]));if(I(c))return c;return({"=":c===0,"<>":c!==0,"<":c<0,"<=":c<=0,">":c>0,">=":c>=0})[n[1]]}
case"f":return fn(n[1],n[2]);
}return E("#VALUE!")}
function fn(n,a){
switch(n){
case"IF":{if(a.length<2)return E("#VALUE!");let c=tb(V(a[0]));if(I(c))return c;return c?V(a[1]):a.length>2?V(a[2]):false}
case"SUM":case"AVERAGE":case"MIN":case"MAX":case"COUNT":{let s=0,c=0,mn=Infinity,mx=-Infinity;
for(let[v,g]of a.flatMap(q=>q[0]==="g"?q[1].map(r=>[get(r),1]):[[V(q),0]])){if(I(v)){if(n==="COUNT")continue;return v}let t=g?(typeof v==="number"?v:null):v==null?null:tn(v);if(I(t)){if(n==="COUNT")continue;return t}if(t==null)continue;s+=t;c++;if(t<mn)mn=t;if(t>mx)mx=t}
return n==="COUNT"?c:n==="SUM"?s:n==="AVERAGE"?c?s/c:E("#DIV/0!"):c?n==="MIN"?mn:mx:0}
case"CONCAT":{let o="";for(let v of a.flatMap(q=>q[0]==="g"?q[1].map(r=>get(r)):[V(q)])){if(I(v))return v;let t=ts(v);if(I(t))return t;o+=t}return o}
case"LEFT":case"RIGHT":{if(a.length<1)return E("#VALUE!");let t=ts(V(a[0]));if(I(t))return t;let x=a.length>1?tn(V(a[1])):1;if(I(x))return x;x|=0;if(x<0)return E("#VALUE!");return n==="LEFT"?t.slice(0,x):t.slice(t.length-x)}
case"LEN":{if(a.length<1)return E("#VALUE!");let t=ts(V(a[0]));return I(t)?t:t.length}
case"DATE":{if(a.length<3)return E("#VALUE!");let v=a.map(x=>tn(V(x)));for(let z of v)if(I(z))return z;let y=v[0]|0,m=v[1]|0,d=v[2]|0;if(y<1900||y>9999)return E("#NUM!");let s=Math.round((Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5);return s<61||s>2958465?E("#NUM!"):s}
case"YEAR":case"MONTH":case"DAY":{if(a.length<1)return E("#VALUE!");let s=tn(V(a[0]));if(I(s))return s;s=Math.floor(s);if(s<61||s>2958465)return E("#NUM!");let dt=new Date((s-25569)*864e5);return n==="YEAR"?dt.getUTCFullYear():n==="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate()}
case"VLOOKUP":{if(a.length<3)return E("#VALUE!");let l=V(a[0]);if(I(l))return l;if(l==null)return E("#N/A");if(a[1][0]!=="g")return E("#VALUE!");
let col=tn(V(a[2]));if(I(col))return col;col|=0;
let ap=a.length>3?tb(V(a[3])):true;if(I(ap))return ap;
if(col<1)return E("#VALUE!");
let rs=a[1][1],w=pr(rs[rs.length-1])[0]-pr(rs[0])[0]+1;if(col>w)return E("#REF!");
let k=lk(l,rs.filter((_,i)=>i%w===0).map(r=>get(r)),ap?1:0);if(k<0)return E("#N/A");return get(rs[k*w+col-1])}
case"INDEX":{if(a.length<2||a[0][0]!=="g")return E("#VALUE!");
let r=tn(V(a[1]));if(I(r))return r;r|=0;
let c=a.length>2?tn(V(a[2])):null;if(I(c))return c;if(c!==null)c|=0;
let rs=a[0][1],w=pr(rs[rs.length-1])[0]-pr(rs[0])[0]+1,h=rs.length/w;
if(c===null){if(h===1&&w>1){c=r;r=1}else c=1}
if(r<1||c<1)return E("#VALUE!");if(r>h||c>w)return E("#REF!");return get(rs[(r-1)*w+c-1])}
case"MATCH":{if(a.length<2)return E("#VALUE!");let l=V(a[0]);if(I(l))return l;if(l==null)return E("#N/A");if(a[1][0]!=="g")return E("#VALUE!");
let t=1;if(a.length>2){t=tn(V(a[2]));if(I(t))return t;t=Math.sign(t|0)}
let rs=a[1][1],f=pr(rs[0]),z=pr(rs[rs.length-1]);
if(f[0]!==z[0]&&f[1]!==z[1])return E("#N/A");
let k=lk(l,rs.map(r=>get(r)),t);return k<0?E("#N/A"):k+1}
}
return E("#NAME?")}
const os=v=>v==null?"0":I(v)?v.e:v===true?"TRUE":v===false?"FALSE":typeof v=="number"?v||0:JSON.stringify(v);
function load(p){let mm=new Map();for(let ln of F(p,"utf8").split(/\r?\n/)){let a=ln.split("\t");if(a.length<2||!a[0])continue;let r=a[1];mm.set(a[0].toUpperCase(),[r,r[0]==="="?r.slice(1):null,0,null])}return mm}
function run(wb,dir){cells=load(wb);cyc=new Set();let o=[];for(let[ref,c]of cells)if(c[1])o.push(ref+"\t"+os(get(ref)));M(dir,{recursive:true});W(dir+"/values.txt",o.join("\n")+"\n")}
const IN=process.argv[2]||"/input",OT=process.argv[3]||"/output";
let ids=X(IN)?D(IN).filter(x=>X(IN+"/"+x+"/workbook.txt")).sort():[];if(!ids.length)ids=[""];for(let id of ids)run(IN+"/"+id+"/workbook.txt",OT+"/"+id);
