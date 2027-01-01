var af=Object.defineProperty;var of=(s,t)=>{for(var e in t)af(s,e,{get:t[e],enumerable:!0})};var ia={};of(ia,{CARS:()=>Ms,CGAP:()=>fr,Cells:()=>ns,DIR:()=>ke,FT:()=>ys,GAP:()=>hr,GR:()=>ur,MAXH:()=>dr,MPH:()=>na,PC:()=>ts,SL:()=>es,STN:()=>Bn,ST_H:()=>Zc,closed:()=>kn,cost:()=>Li,cover:()=>On,curve:()=>Ss,finish:()=>fl,isTurn:()=>is,next:()=>ss,plan:()=>ul,ride:()=>Pi,same:()=>ea,sample:()=>hl,split:()=>Xe,stStart:()=>bs,walk:()=>Qe});var ke=[[0,-1],[1,0],[0,1],[-1,0]],es=[-1.25,-.5,0,.5,1.25],Zc=.5,dr=14,ts=3,cr={l:[1.5,-1],r:[1.5,1],L:[2.5,-1],R:[2.5,1]},Yc=s=>s*s*(3-2*s),is=s=>!!cr[s];function ss(s,t){let e=t[0],n=+t[1],[i,r]=ke[s.d],a=-r,o=i,l=1,h=0,u=s.d,f=0;if(e==="s"){if(Math.abs(n-s.s)>1)return null;f=(es[s.s]+es[n])/2}else if(cr[e]){if(n!==s.s||n<1||n>3)return null;let[d,m]=cr[e];l=d,h=d*m,u=(s.d+m+4)%4,f=(n-2)*(d===1.5?1:2)}else if(e==="o"){if(s.s!==2||n!==2)return null;l=1,h=1}else if(e==="b"){if(s.s!==2||n!==2)return null;l=3}else return null;let c=s.h+f;return c<.25||c>dr?null:{x:s.x+i*l+a*h,z:s.z+r*l+o*h,h:Math.round(c*1e3)/1e3,d:u,s:n}}function hl(s,t,e){let n=t[0],i=ss(s,t),[r,a]=ke[s.d],o=-a,l=r,h=[];e=e||{o:44,b:22,L:20,R:20,l:12,r:12}[n]||6;let u=(f,c,d,m,M,g)=>h.push([s.x+r*f+o*d,c,s.z+a*f+l*d,r*m+o*g,M,a*m+l*g]);for(let f=0;f<=e;f++){let c=f/e;if(n==="s"){let d=es[s.s],m=es[i.s],M=s.h+d*c+(m-d)*c*c/2,g=d+(m-d)*c,x=Math.hypot(1,g);u(c,M,0,-g/x,1/x,0)}else if(cr[n]){let[d,m]=cr[n],M=c*Math.PI/2,g=(s.s-2)*.5,x=d*Math.PI/2,v=s.h,E=i.h,T=c*c,I=T*c,S=v*(2*I-3*T+1)+E*(3*T-2*I)+g*x*(I-2*T+c)+g*x*(I-T),p=Math.sin(Math.min(1,Math.min(c,1-c)*3.2)*Math.PI/2)*(d===1.5?.72:.6),b=d*Math.sin(M),P=m*d*(1-Math.cos(M)),A=-Math.sin(M),U=m*Math.cos(M);u(b,S,P,A*Math.sin(p),Math.cos(p),U*Math.sin(p))}else if(n==="o"){let m=c*Math.PI*2;u(1.7*Math.sin(m)+c,s.h+1.7*(1-Math.cos(m)),Yc(c),-Math.sin(m),Math.cos(m),0)}else{let d=Yc(c)*Math.PI*2,m=.34;u(c*3,s.h+m*(1-Math.cos(d)),m*Math.sin(d),0,Math.cos(d),-Math.sin(d))}}return h}var bs=s=>({x:s.x,z:s.z,h:Zc,d:s.d,s:2}),Xe=s=>{let t=[];for(let e=0;e+ts<=s.length;e+=ts)t.push(s.slice(e,e+ts));return t},Bn="s2-s2-s2-s2-";function Qe(s,t){let e=[bs(s)];for(let n of Xe(Bn+t)){let i=ss(e[e.length-1],n);if(!i)return null;e.push(i)}return e}var ea=(s,t)=>Math.abs(s.x-t.x)<.01&&Math.abs(s.z-t.z)<.01&&Math.abs(s.h-t.h)<.01&&s.d===t.d&&s.s===t.s,kn=(s,t)=>{let e=Qe(s,t);return!!e&&t.length>0&&ea(e[e.length-1],e[0])};function On(s,t){let e=new Map,n=hl(s,t),i=n.length;for(let r=0;r<i;r++){let a=n[r];if((r===0||r===i-1)&&i>2)continue;let o=Math.floor(a[0])+","+Math.floor(a[2]),l=e.get(o);l?(l[0]=Math.min(l[0],a[1]),l[1]=Math.max(l[1],a[1])):e.set(o,[a[1],a[1]])}return e}var hr=.85,ns=class{constructor(){this.m=new Map}add(t,e){for(let[n,i]of t){let r=this.m.get(n);r||this.m.set(n,r=[]),r.push([i[0],i[1],e])}}hit(t,e){for(let[n,i]of t)for(let r of this.m.get(n)||[])if(r[2]!==e&&i[0]<r[1]+hr&&i[1]+hr>r[0])return!0;return!1}};function ul(s,t,e){let n=[],i={...s},r=l=>{let h=ss(i,l);return h?(n.push(l),i=h,1):0};if(t==="s"){let l=i.s===e?e:i.s+Math.sign(e-i.s);return r("s"+l+"-")?n:null}let a=is(t)?Math.max(1,Math.min(3,e)):2,o=0;for(;i.s!==a&&o++<5;)if(!r("s"+(i.s+Math.sign(a-i.s))+"-"))return null;return r(t+a+"-")?n:null}function fl(s,t,e,n=7e4){let i=Qe(s,t);if(!i)return null;let r=i[0],a=i[i.length-1];if(ea(a,r))return"";let o=new ns;Xe(Bn+t).forEach((v,E)=>o.add(On(i[E],v),E));let h=v=>v.x+","+v.z+","+v.h+","+v.d+","+v.s,u=v=>{let[E,T]=ke[r.d],I=r.x-v.x,S=r.z-v.z,p=I*E+S*T,b=Math.abs(I*T-S*E),P=Math.abs(I)+Math.abs(S),A=(r.d-v.d+4)%4;return P+=A===2?4:A?1:0,p<-.1&&(P+=5),A===0&&b>.1&&(P+=3),Math.max(P,Math.abs(v.h-r.h)*1.1)+Math.abs(v.s-2)*.4},f=["s","l","r","L","R"],c=[],d=v=>{let E=c.length;for(c.push(v);E;){let T=E-1>>1;if(c[T].f<=v.f)break;c[E]=c[T],E=T}c[E]=v},m=()=>{let v=c[0],E=c.pop();if(c.length){let T=0;for(;;){let I=T*2+1;if(I>=c.length||(I+1<c.length&&c[I+1].f<c[I].f&&I++,c[I].f>=E.f))break;c[T]=c[I],T=I}c[T]=E}return v},M=new Map;d({a,g:0,f:u(a)*1.6,p:null,q:""}),M.set(h(a),0);let g=0,x=Math.max(a.h,2.5)+.5;for(;c.length&&g++<n;){let v=m();if(ea(v.a,r)){let E=[];for(let T=v;T.p;T=T.p)E.push(T.q);return E.reverse().join("")}if(!(v.g>M.get(h(v.a))+.001))for(let E of f)for(let T of E==="s"?[v.a.s-1,v.a.s,v.a.s+1]:[v.a.s]){if(T<0||T>4)continue;let I=E==="s"&&v.a.s>2||T>2,S=E+T+(I?"c":"-"),p=ss(v.a,S);if(!p||p.h>x)continue;let b=On(v.a,S);if(!e(b)||o.hit(b,-1))continue;let P=0,A=0;for(let D=v;D.p&&A<26;D=D.p,A++){let k=D.cv;for(let[q,J]of b){let W=k.get(q);if(W&&J[0]<W[1]+hr&&J[1]+hr>W[0]){P=1;break}}if(P)break}if(P)continue;let U=v.g+(E==="s"?1+(I?1.2:0):E==="L"||E==="R"?3.8:2.6),F=h(p);U<(M.get(F)??1e9)&&(M.set(F,U),d({a:p,g:U,f:U+u(p)*1.6,p:v,q:S,cv:b}))}}return null}function Ss(s,t){let e=Xe(Bn+t),n=Qe(s,t),i=[],r=[];e.forEach((m,M)=>{let g=hl(n[M],m);for(let x=M?1:0;x<g.length;x++)i.push(g[x]),r.push(m[2]==="-"&&M<4?"t":m[2])});let a=[0];for(let m=1;m<i.length;m++)a.push(a[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1],i[m][2]-i[m-1][2]));let o=a[a.length-1],l=Math.max(8,Math.round(o/.1)),h=o/l,u=[],f=1;for(let m=0;m<l;m++){let M=m*h;for(;f<i.length-1&&a[f]<M;)f++;let g=(M-a[f-1])/Math.max(1e-6,a[f]-a[f-1]),x=i[f-1],v=i[f],E=[0,1,2,3,4,5].map(I=>x[I]+(v[I]-x[I])*g),T=Math.hypot(E[3],E[4],E[5])||1;u.push({x:E[0],y:E[1],z:E[2],u:[E[3]/T,E[4]/T,E[5]/T],f:r[f]})}let c=kn(s,t),d=m=>c?u[(m%l+l)%l]:u[Math.max(0,Math.min(l-1,m))];for(let m=0;m<l;m++){let M=d(m-2),g=d(m+2),x=g.x-M.x,v=g.y-M.y,E=g.z-M.z,T=Math.hypot(x,v,E)||1;u[m].t=[x/T,v/T,E/T]}for(let m=0;m<l;m++){let M=d(m-4).t,g=d(m+4).t;u[m].k=[(g[0]-M[0])/(8*h),(g[1]-M[1])/(8*h),(g[2]-M[2])/(8*h)];let x=u[m].t,v=u[m].u,E=v[0]*x[0]+v[1]*x[1]+v[2]*x[2],T=[v[0]-x[0]*E,v[1]-x[1]*E,v[2]-x[2]*E],I=Math.hypot(...T)||1;u[m].u=T.map(p=>p/I);let S=u[m].u;u[m].r=[x[1]*S[2]-x[2]*S[1],x[2]*S[0]-x[0]*S[2],x[0]*S[1]-x[1]*S[0]]}return{o:u,d:h,len:o,n:l,cl:c}}var ur=7,na=6.6,ys=17,Ms=4,fr=.78;function Pi(s,t){Pi.b=0;let e=Ss(s,t),{o:n,d:i,n:r,len:a}=e;if(!e.cl)return{ok:0,why:"The track does not connect to the station yet.",C:e};let o=Z=>n[(Math.round(Z/i)%r+r)%r],l=[],h=1/60,u=3.2,f=0,c=0,d=0,m=0,M=0,g=0,x=0,v=0,E=0,T=0,I=0,S=1,p=0,b=0,P=null,A=0,U=0,F=null,D=a+3.2;for(;c<400;){let Z=0,ot=0,dt=0,wt=0,ft=0;for(let he=0;he<Ms;he++){let He=o(u-he*fr);Z+=He.t[1]/Ms,He.f==="c"&&(ot=1),He.f==="b"&&(dt=1),He.f==="k"&&(wt=1)}u<4.2&&(ft=1),u>a-.5&&(ft=2);let Bt=-ur*Z-Math.sign(f)*(.05+.0034*f*f);if(ft===1&&f<2.6&&(Bt=3),ft===2){let he=(f*f-.04)/(2*Math.max(.05,D-u));Bt=f>.5?-he:.8-f}if(ot&&f<2.6&&(Bt=Math.max(Bt,(2.6-f)*12)),dt&&f<11&&(Bt+=15),wt&&f>3.2&&(Bt-=9),f+=Bt*h,f<=.02&&!ot&&ft!==1&&ft!==2){if(U+=h,f<-.3||U>.6)return{ok:0,why:"The train did not have enough speed and rolled back.",where:o(u),s:u,C:e,hint:"Lower that hill, make the first hill taller, or put a chain or boost on it."}}else U=0;if(u+=f*h,u<0&&(u=0),d%3===0&&l.push(u),d++,c+=h,u>=D-.02||ft===2&&f<.15&&u>D-.3)break;m=Math.max(m,f),A+=f*h;let re=o(u-Ms*fr/2),Ut=f*f*.4/ur,ce=re.k[0]*Ut,me=re.k[1]*Ut+1,Qt=re.k[2]*Ut,Se=ce*re.u[0]+me*re.u[1]+Qt*re.u[2],de=Math.abs(ce*re.r[0]+me*re.r[1]+Qt*re.r[2]);u>4.5&&u<a-1&&(Se>I&&(I=Se,F=re),S=Math.min(S,Se),p=Math.max(p,de),Se<.25&&re.u[1]>0&&(M+=h,g=1));let Le=o(u).y;if(T=Math.max(T,Le),P===null&&(P=Le),Z<-.15)v=Math.max(v,Le),E||(E=Le);else if(E){let he=E-Le;he>1.2&&x++,Pi.b=Math.max(Pi.b||0,he),E=0}}let k=Pi.b||0;if(Pi.b=0,c>=399)return{ok:0,why:"The ride takes far too long.",C:e};let q=Xe(t),J=q.filter(Z=>Z[0]==="o"||Z[0]==="b").length,W=q.filter(Z=>is(Z[0])).length,Q=q.filter(Z=>Z[2]==="b").length,$=(Z,ot)=>Math.min(ot,Math.max(0,Z)),nt=.6+m*.24+Math.max(0,I-1)*.72+p*1+J*.38+Math.max(0,-S)*1.1+$(W*.03,.6),xt=.6+$(a/45,2)+$(m/5.2,2.1)+$(k*.3,2)+$(x*.24,1.2)+$(J*.42,1.5)+$(M*.5,1.2)+$(W*.06,.7)+$(Q*.1,.3),At=.3+nt*.34+J*.28+$(W*.07,1.2)+$(M*.3,.8);nt>10&&(xt*=Math.max(.35,1-(nt-10)*.18)),a<22&&(xt*=.6);let Gt=Z=>Math.round(Z*100)/100;return{ok:1,C:e,tl:l,time:c,maxv:m,mph:Math.round(m*na),hi:Math.round(T*ys),drop:Math.round(k*ys),drops:x,len:Math.round(a*ys),air:Gt(M),maxG:Gt(I),minG:Gt(S),lat:Gt(p),inv:J,E:Gt(xt),I:Gt(nt),N:Gt(At)}}var Li=s=>Xe(s).reduce((t,e)=>t+{s:55,l:110,r:110,L:170,R:170,o:600,b:420}[e[0]]+(e[2]==="c"?25:e[2]==="b"?160:e[2]==="k"?60:0),0);var Gn=[30,56],Di=[[34,0],[44,12e3],[54,3e4]],Cn=(s,t,e)=>{let n=Di[s][0];return t>=30-n/2&&t<30+n/2&&e>=57-n&&e<57},zn=(s,t,e,n,i,r,a,o,l,h,u,f,c,d={})=>({n:s,w:t,d:e,h:n,c:i,E:r,I:a,N:o,cap:l,dur:h,p:u,up:f,t:c,g:"r",...d}),ee={carou:zn("Carousel",3,3,2.6,900,2.6,1.1,1,14,22,3,10,"Gentle and loved by everyone"),wheel:zn("Ferris Wheel",4,2,6.2,1500,3.3,1,.9,16,34,4,14,"A great view of the whole park"),cups:zn("Spinning Cups",3,3,1.3,1100,3,2.6,3.6,12,20,4,12,"Spins fast. Some guests feel it later"),bump:zn("Bumper Cars",4,3,1.9,1400,3.6,1.8,1.2,14,26,4,14,"Everyone wants another go"),swing:zn("Wave Swinger",3,3,3.9,1900,4.2,3.2,2.8,16,24,5,16,"Chairs flying round a tower"),ship:zn("Pirate Ship",4,2,3.4,2200,4.6,4.2,4,18,22,6,18,"Swings higher and higher"),haunt:zn("Haunted House",4,3,3,2400,4.4,3,1.2,14,30,6,16,"Ghosts, bats and screaming"),flume:zn("Splash Falls",5,3,3.6,3200,5.3,3.6,2,14,28,7,22,"A log ride with a big splash"),drop:zn("Drop Tower",2,2,7.6,3400,5.9,6.4,4.2,12,20,7,24,"Straight up. Then straight down"),tilt:zn("Star Spinner",3,3,3.6,3e3,5.4,6,5.2,16,22,7,22,"Tips over while it spins"),loopr:zn("Big Hammer",3,3,6.2,4200,6.4,7.2,5.8,14,22,8,28,"Swings riders all the way over"),burg:{n:"Burger Stall",w:1,d:1,h:1.5,c:300,p:4,up:5,g:"f",f:"hun",t:"Hungry guests stop here"},drink:{n:"Drink Stall",w:1,d:1,h:1.5,c:250,p:2,up:4,g:"f",f:"thi",t:"Cold drinks"},ice:{n:"Ice Cream Stall",w:1,d:1,h:1.5,c:280,p:3,up:4,g:"f",f:"hun",t:"Good for hungry and hot guests",j:1},popc:{n:"Popcorn Cart",w:1,d:1,h:1.4,c:220,p:3,up:3,g:"f",f:"hun",t:"A small snack that makes them thirsty"},toy:{n:"Gift Shop",w:2,d:1,h:1.7,c:650,p:8,up:8,g:"f",f:"toy",t:"Happy guests buy balloons and hats"},wc:{n:"Restroom",w:2,d:1,h:1.5,c:350,p:0,up:4,g:"f",f:"wc",t:"You will need one. Trust me"},aid:{n:"First Aid",w:1,d:1,h:1.5,c:400,p:0,up:5,g:"f",f:"aid",t:"Helps guests who feel sick"},tree:{n:"Oak Tree",w:1,d:1,h:1.7,c:20,g:"s",b:1},pine:{n:"Pine Tree",w:1,d:1,h:2.1,c:20,g:"s",b:1},palm:{n:"Palm Tree",w:1,d:1,h:2,c:30,g:"s",b:1.2},cher:{n:"Cherry Tree",w:1,d:1,h:1.6,c:40,g:"s",b:1.6},bush:{n:"Hedge",w:1,d:1,h:.5,c:12,g:"s",b:.6},flow:{n:"Flower Bed",w:1,d:1,h:.3,c:18,g:"s",b:1.2},rock:{n:"Rocks",w:1,d:1,h:.6,c:15,g:"s",b:.6},bench:{n:"Bench",w:1,d:1,h:.5,c:30,g:"s",b:.8,k:"bench"},bin:{n:"Trash Can",w:1,d:1,h:.5,c:20,g:"s",b:.1,k:"bin"},lamp:{n:"Lamp",w:1,d:1,h:1.6,c:25,g:"s",b:.8},flag:{n:"Flag Pole",w:1,d:1,h:2.2,c:40,g:"s",b:1},fount:{n:"Fountain",w:2,d:2,h:1.3,c:350,g:"s",b:7},stat:{n:"Golden Trophy",w:2,d:2,h:2.4,c:900,g:"s",b:12},arch:{n:"Balloon Cluster",w:1,d:1,h:1.9,c:60,g:"s",b:1.8}},Kc={r:["carou","wheel","cups","bump","swing","ship","haunt","flume","drop","tilt","loopr"],f:["burg","drink","ice","popc","toy","wc","aid"],s:["tree","pine","palm","cher","bush","flow","rock","bench","bin","lamp","flag","arch","fount","stat"]},rs=8,dl={dip:["Little Dipper","l2-s3cs4cs4cs3cs2cs1-s0-s1-s2-l2-l2-s2-s2-r2-s3cs3cs2cl2-s1-s0-s1-s2-l2-s2-s2-",["#ffb52e","#3aa08a"]],tim:["Timber Fury","l2-s3cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s1-s2-l2-L2-s3-s4-s3-s2-s1-s0-s1-s2-l2-l2-L2-s1-s2-s3cl3cs2cs1-s0-s1-s2-l2-s2-",["#c98a4a","#8a5636"],1],vip:["Viper Coil","s3cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s0-s1-s2-R2-o2-o2-s3-s3-s3-s3-s3-s3-s3-s3-s2-s1-R1-s2-b2-R2-s2-s2-s2-s2-s2-s2-s2-s2-s2-s2-s2-L2-s2-s2-s2-l2-R2-R2-s1-r1-s2-",["#3fae4a","#ffe95a"]],roc:["Rocket Run","s2bs2bs2bs2bs3-s4-s4-s3-s2-s1-s0-s0-s1-s2-L2-s3-s4-s4-s3-s2-l2-L2-s2-s2-s2-R2-s2-s2-s2-s2-s2-s2-s2-s2-s2-s2-l2-s1-R1-r1-s2-r2-",["#4a8aff","#ffffff"]],tit:["Titan Drop","s3cs4cs4cs4cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s0-s0-s1-s2-L2-s3-s3-s3-s3-s3-s3-s3-s3-s2-s1-L1-s2-s3-s3-s3-s3-s3-s2-s1-s0-s0-s0-s0-s1-s2-s3-s4-s4-s3-s2-L2-r2-l2-s2-s2-s1-s1-s1-s1-s1-s1-l1-s2-",["#e0304a","#ffffff"]],tem:["Tempest","s3cs4cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s0-s1-s2-s1-s2-r2-o2-o2-s3-s4-s3-s2-s1-s0-s1-s2-r2-R2-s2-s2-s2-s2-s2-s2-s2-L2-s2-s2-s2-s2-s2-s1-s2-s3cs4cs3cs2cr2-s2-l2-s1-l1-l1-s2-",["#7a4ac8","#7affd0"]]},Ni=[["Open 3 rides",20,s=>s.rides().length>2],["Build a restroom",20,s=>s.objs.some(t=>t.k==="wc"&&t.open)],["Have 20 guests in the park",20,s=>s.in>=20],["Open your first coaster",50,s=>s.coasters().length>0],["Ride one of your own coasters",20,s=>s.flag.rode],["Have 50 guests in the park",50,s=>s.in>=50],["Reach a park rating of 500",50,s=>s.rating>=500],["Run 6 different rides",50,s=>new Set(s.rides().map(t=>t.k==="coaster"?"c"+t.id:t.k)).size>=6],["Build your own coaster with excitement of 6 or more",100,s=>s.coasters().some(t=>t.own&&t.S.E>=6)],["Earn $50,000 in total",75,s=>s.earned>=5e4],["Have 90 guests in the park",75,s=>s.in>=90],["Open a coaster with excitement of 9 or more",100,s=>s.coasters().some(t=>t.S.E>=9)],["Reach a park rating of 800",100,s=>s.rating>=800],["Have 130 guests in the park",100,s=>s.in>=130],["Earn $250,000 in total",150,s=>s.earned>=25e4]];var pe=(s,t)=>t*60+s,vn=[[0,-1],[1,0],[0,1],[-1,0]],tn=(s,t,e)=>Math.max(t,Math.min(e,s)),pl=s=>s[Math.floor(Math.random()*s.length)],Jc=150,ml={jan:["Janitor",14,"Sweeps up litter and sick"],mec:["Mechanic",20,"Fixes rides that break down"],ent:["Entertainer",16,"Cheers up guests who wait"]},lf=["Ava","Ben","Cleo","Dex","Ella","Finn","Gus","Hana","Ivy","Jack","Kai","Lena","Milo","Nora","Otis","Pia","Quinn","Ray","Sky","Tess","Uma","Vic","Wes","Zoe"],ws=class{constructor(t){this.cell=new Uint8Array(3600),this.oid=new Int32Array(3600).fill(-1),this.lit=new Float32Array(3600),this.objs=[],this.by=new Map,this.tr=new ns,this.nid=1,this.cash=15e3,this.fee=8,this.name="My Park",this.land=0,this.earned=0,this.spent=0,this.flag={},this.gbits=0,this.staff={jan:0,mec:0,ent:0},this.men=[],this.gs=[],this.in=0,this.rating=0,this.t=0,this.pv=1,this.day=1,this.inc=0,this.hist=[],this.ev=[],this.sp=0,this.acc=0,this.beauty=0,this.sumH=70,this.total=0;for(let e=0;e<3;e++)for(let n of[29,30])this.cell[pe(n,Gn[1]-e)]=1;t&&this.load(t)}rides(){return this.objs.filter(t=>t.g==="r"&&t.open)}coasters(){return this.objs.filter(t=>t.k==="coaster"&&t.open)}say(t,e){this.ev.push([t,e]),this.ev.length>20&&this.ev.shift()}pay(t,e){this.cash-=t,this.spent+=t}take(t,e){this.cash+=t,this.earned+=t,this.acc+=t,e&&(e.inc=(e.inc||0)+t)}foot(t,e,n,i){let r=t==="coaster"?{w:1,d:4}:ee[t],a=i&1?r.d:r.w,o=i&1?r.w:r.d,l=[];for(let h=0;h<o;h++)for(let u=0;u<a;u++)l.push([e+u,n+h]);return l}at(t,e){return t<0||e<0||t>=60||e>=60?9:this.cell[pe(t,e)]}clear(t,e){return Cn(this.land,t,e)&&!(t>=29&&t<=30&&e>=Gn[1]-2)}lowTrack(t,e){let n=99;for(let i of this.tr.m.get(t+","+e)||[])n=Math.min(n,i[0]);return n}no(t,e,n,i){let r=ee[t];for(let[a,o]of this.foot(t,e,n,i)){if(!Cn(this.land,a,o))return"That is outside your land";let l=this.at(a,o);if(l===1)return"There is a path in the way";if(l===2){let h=this.by.get(this.oid[pe(a,o)]);if(!(h&&h.g==="s"&&r.g!=="s"))return"Something is already there"}if(this.lowTrack(a,o)<r.h+.3)return"A coaster track is in the way"}return""}add(t,e,n,i=0,r){let a=ee[t],o=this.no(t,e,n,i);if(o)return o;if(!r){if(this.cash<a.c)return"Not enough money";this.pay(a.c)}for(let[h,u]of this.foot(t,e,n,i)){let f=this.by.get(this.oid[pe(h,u)]);f&&this.del(f.id,1)}let l={id:this.nid++,k:t,g:a.g,x:e,z:n,r:i,p:a.p??0,open:1,n:0,inc:0,q:[],on:0,st:0,tt:0,brk:0,age:0,E:a.E,I:a.I,N:a.N};this.objs.push(l),this.by.set(l.id,l);for(let[h,u]of this.foot(t,e,n,i))this.cell[pe(h,u)]=2,this.oid[pe(h,u)]=l.id;return this.pv++,this.dirty=1,this.last=l,""}path(t,e,n,i){if(!Cn(this.land,t,e)||t<0)return"That is outside your land";let r=pe(t,e);if(n){if(this.cell[r]===1)return" ";let a=this.by.get(this.oid[r]);if(this.cell[r]===2)if(a&&a.g==="s")this.del(a.id);else return"Something is already there";if(this.lowTrack(t,e)<1.15)return"A coaster track is in the way";if(!i){if(this.cash<rs)return"Not enough money";this.pay(rs)}this.cell[r]=1}else{if(this.cell[r]!==1)return" ";if(!this.clear(t,e))return"The entrance has to stay";this.cell[r]=0,this.cash+=2,this.lit[r]=0}return this.pv++,this.dirty=1,""}del(t,e){let n=this.by.get(t);if(n){for(let i of n.q)this.free(i);for(let i of this.gs)i.o===n&&this.free(i);if(n.k==="coaster"){let i=bs(n.s);if(Qe(n.s,n.t))for(let a of this.tr.m.values())for(let o=a.length;o--;)a[o][2]===n.id&&a.splice(o,1)}for(let[i,r]of n.k==="coaster"?this.stTiles(n.s):this.foot(n.k,n.x,n.z,n.r))this.cell[pe(i,r)]=0,this.oid[pe(i,r)]=-1;this.objs=this.objs.filter(i=>i!==n),this.by.delete(t),e||(this.cash+=Math.round((n.k==="coaster"?Li(n.t)+800:ee[n.k].c)*.5)),this.pv++,this.dirty=1}}free(t){t.st="walk",t.goal=null,t.o=null,t.tx=tn(Math.floor(t.x),0,59),t.tz=tn(Math.floor(t.z),0,59)}stTiles(t){let[e,n]=ke[t.d],i=[];for(let r=0;r<4;r++)i.push([Math.floor(t.x+e*(r+.5)),Math.floor(t.z+n*(r+.5))]);return i}freeTrack(t,e){for(let[n,i]of t){let[r,a]=n.split(",").map(Number);if(!Cn(this.land,r,a))return"That is outside your land";let o=this.at(r,a);if(o===1&&i[0]<1.15)return"The track is too low over that path";if(o===2){let l=this.by.get(this.oid[pe(r,a)]);if(l&&l.id!==e){if(l.g==="s"){if(ee[l.k].h>i[0]+.1&&(l.k==="fount"||l.k==="stat"))return"Something tall is in the way"}else if(l.k==="coaster"?i[0]<2:i[0]<ee[l.k].h+.3)return"A building is in the way"}}}return this.tr.hit(t,e)?"Another track is in the way":""}noStation(t){for(let[e,n]of this.stTiles(t)){if(!Cn(this.land,e,n))return"That is outside your land";let i=this.at(e,n);if(i===1)return"There is a path in the way";if(i===2){let r=this.by.get(this.oid[pe(e,n)]);if(!r||r.g!=="s")return"Something is already there"}if(this.lowTrack(e,n)<2)return"Another track is in the way"}return""}station(t,e,n,i){let r=this.noStation(t);if(r)return r;if(!i){if(this.cash<800)return"Not enough money";this.pay(800)}for(let[o,l]of this.stTiles(t)){let h=this.by.get(this.oid[pe(o,l)]);h&&this.del(h.id,1)}let a={id:this.nid++,k:"coaster",g:"r",s:{...t},t:"",name:e||"New Coaster",col:n||["#e0304a","#ffffff"],wd:0,p:6,open:0,n:0,inc:0,q:[],on:0,st:0,tt:0,brk:0,age:0,S:null,own:1,E:0,I:0,N:0};this.objs.push(a),this.by.set(a.id,a);for(let[o,l]of this.stTiles(t))this.cell[pe(o,l)]=2,this.oid[pe(o,l)]=a.id;return this.mark(a),this.pv++,this.dirty=1,this.last=a,""}mark(t){for(let n of this.tr.m.values())for(let i=n.length;i--;)n[i][2]===t.id&&n.splice(i,1);let e=Qe(t.s,t.t);Xe(Bn+t.t).forEach((n,i)=>this.tr.add(On(e[i],n),t.id))}tryLay(t,e,n){let i=Qe(t.s,t.t),r=i[i.length-1],a="",o=0,l=Xe(Bn+t.t),h=new ns;l.forEach((f,c)=>{c<l.length-1&&h.add(On(i[c],f),c)});let u=i[0];for(let f of e){let c=ss(r,f);if(!c)return"It cannot go that way from here";let d=On(r,f),m=this.freeTrack(d,t.id);if(m)return m;if(h.hit(d,-1))return"The track would hit itself";h.add(d,-9),r=c,a+=f}return o=Li(a),!n&&this.cash<o?"Not enough money":{add:a,c:o}}lay(t,e,n){let i=this.tryLay(t,e,n);return typeof i=="string"?i:(n||this.pay(i.c),t.t+=i.add,this.chop(t,i.add),t.S=null,t.open=0,this.mark(t),this.dirty=1,"")}chop(t){let e=Qe(t.s,t.t);Xe(Bn+t.t).forEach((n,i)=>{for(let[r,a]of On(e[i],n)){let[o,l]=r.split(",").map(Number),h=this.by.get(this.oid[pe(o,l)]);h&&h.g==="s"&&ee[h.k].h>a[0]-.1&&this.del(h.id)}})}undo(t){if(!t.t)return"";let e=t.t.slice(-ts);return t.t=t.t.slice(0,-ts),this.cash+=Li(e),t.S=null,t.open=0,this.mark(t),this.dirty=1,e}test(t){let e=Pi(t.s,t.t);if(e.ok){let n=0,i=new Set;for(let r of e.C.o){let a=Math.floor(r.x)+","+Math.floor(r.z);if(!i.has(a)){i.add(a);for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let h=this.by.get(this.oid[pe(tn(Math.floor(r.x)+l,0,59),tn(Math.floor(r.z)+o,0,59))]);h&&h.g==="s"&&(n+=ee[h.k].b*.05)}}}e.E=Math.round((e.E+Math.min(.9,n*.12))*100)/100,t.S=e,t.E=e.E,t.I=e.I,t.N=e.N,t.pset||(t.p=Math.max(4,Math.round(e.E*1.4)))}else t.S=null;return this.dirty=1,e}near(t){let e=new Set,n=t.k==="coaster"?this.stTiles(t.s):this.foot(t.k,t.x,t.z,t.r);for(let[i,r]of n)for(let[a,o]of vn)this.at(i+a,r+o)===1&&e.add(pe(i+a,r+o));return[...e]}field(t){if(t.fv===this.pv)return t.f;let e=new Uint16Array(3600).fill(65535),n=t==="gate"?[]:this.near(t);for(let i of n)e[i]=0;for(let i=0;i<n.length;i++){let r=n[i],a=r%60,o=r/60|0;for(let[l,h]of vn)if(this.at(a+l,o+h)===1){let u=pe(a+l,o+h);e[u]===65535&&(e[u]=e[r]+1,n.push(u))}}return t.fv=this.pv,t.f=e,e}gate(){this.g9||(this.g9={});let t=this.g9;if(t.fv===this.pv)return t.f;let e=new Uint16Array(3600).fill(65535),n=[pe(30,Gn[1]),pe(29,Gn[1])];for(let i of n)e[i]=0;for(let i=0;i<n.length;i++){let r=n[i],a=r%60,o=r/60|0;for(let[l,h]of vn)if(this.at(a+l,o+h)===1){let u=pe(a+l,o+h);e[u]===65535&&(e[u]=e[r]+1,n.push(u))}}return t.fv=this.pv,t.f=e,e}reach(t){return this.near(t).some(e=>this.gate()[e]<65535)}link(t){let e=this.gate(),n=t.k==="coaster"?this.stTiles(t.s):this.foot(t.k,t.x,t.z,t.r),i=new Map,r=[],a=(o,l)=>{if(!Cn(this.land,o,l))return 0;let h=this.at(o,l);if(h===1)return 1;if(this.lowTrack(o,l)<1.15)return 0;if(h===0)return 1;let u=this.by.get(this.oid[pe(o,l)]);return u&&u.g==="s"&&!/fount|stat/.test(u.k)};for(let[o,l]of n)for(let[h,u]of vn){let f=pe(o+h,l+u);a(o+h,l+u)&&!i.has(f)&&!n.some(c=>c[0]===o+h&&c[1]===l+u)&&(i.set(f,-1),r.push(f))}for(let o=0;o<r.length;o++){let l=r[o],h=l%60,u=l/60|0;if(this.cell[l]===1&&e[l]<65535){let f=[];for(let c=l;c!==-1;c=i.get(c))this.cell[c]!==1&&f.push([c%60,c/60|0]);return f}for(let[f,c]of vn){let d=pe(h+f,u+c);!i.has(d)&&a(h+f,u+c)&&(i.set(d,l),r.push(d))}}return null}spawn(){let t={x:29.3+Math.random()*1.4,z:Gn[1]+.9,tx:30-(Math.random()<.5),tz:Gn[1],ox:(Math.random()-.5)*.56,oz:(Math.random()-.5)*.56,st:"walk",goal:null,o:null,cash:55+Math.random()*95-this.fee,hap:68+Math.random()*16,hun:Math.random()*45,thi:Math.random()*45,wc:Math.random()*30,nau:0,en:100,lik:2.5+Math.random()*6.5,done:[],col:Math.floor(Math.random()*8),sk:Math.floor(Math.random()*4),n:pl(lf),th:"What a nice day for a park!",sp:.85+Math.random()*.4,t:0,dir:0};return this.take(this.fee),this.total++,this.gs.push(t),t}val(t,e){return e.E*1.45+1.6+(t.lik>=e.I-1.2?.6:-9)-Math.max(0,e.N-5)*.3}choose(t){let e=pe(t.tx,t.tz),n=this.objs,i=(a,o,l,h)=>{if(o<62)return null;let u=null,f=999;for(let c of n)if(c.open&&ee[c.k]?.f===a&&c.p<=t.cash){let d=this.field(c)[e];d<f&&(f=d,u=c)}return u&&f<60?u.p>ee[u.k].p*2.2&&o<88?(t.th=`${ee[u.k].n} costs too much`,t.hap-=1.5,null):(t.th=l,u):(Math.random()<.3&&(t.th=h,t.hap-=2.2),null)};if(t.hap<22||t.cash<2||t.en<4||t.t>520){t.leave=1,t.th=t.hap<22?"I want to go home":t.cash<2?"I spent all my money":"What a day! Time to go home";return}let r=t.nau>55&&i("aid",100,"I feel sick. I need first aid","")||i("wc",t.wc,"I need a restroom","There is no restroom here!")||i("thi",t.thi,"I am thirsty","I cannot find a drink")||i("hun",t.hun,"I am hungry","I cannot find anything to eat");if(!r&&t.hap>74&&!t.toy&&Math.random()<.25&&(r=i("toy",100,"I want a souvenir","")),!r&&t.nau<50){let a=null,o=.2;for(let l of n){if(!l.open||l.g!=="r"||l.brk)continue;let h=this.field(l)[e];if(h>120)continue;let u=this.val(t,l);if(u<0||l.q.length>22)continue;if(l.p>u*1.15||l.p>t.cash){Math.random()<.06&&(t.th=`I will not pay $${l.p} for ${this.nm(l)}`,t.hap-=.6);continue}let f=(u-l.p*.5)*(.45+Math.random()*.9)-h*.035-l.q.length*.09-t.done.filter(c=>c===l.id).length*1.1;f>o&&(o=f,a=l)}a?(r=a,t.th=`I want to go on ${this.nm(a)}`):Math.random()<.12&&(t.th=n.some(l=>l.g==="r"&&l.open)?"Nothing here for me right now":"There are no rides here!",t.hap-=1.4)}t.goal=r||null}nm(t){return t.k==="coaster"?t.name:"the "+ee[t.k].n}move(t,e){let n=t.tx+.5+t.ox,i=t.tz+.5+t.oz,r=n-t.x,a=i-t.z,o=Math.hypot(r,a),l=t.sp*(t.slow?.6:1)*e;return o>l?(t.x+=r/o*l,t.z+=a/o*l,t.dir=Math.atan2(r,a),0):(t.x=n,t.z=i,1)}stepTo(t,e){let n=-1,i=e?e[pe(t.tx,t.tz)]:0,r=[];for(let a=0;a<4;a++){let o=t.tx+vn[a][0],l=t.tz+vn[a][1];if(this.at(o,l)===1)if(e){let h=e[pe(o,l)];h<i&&(!r.length||h<r[0][1]?r=[[a,h]]:h===r[0][1]&&r.push([a,h]))}else(!(t.ld!==void 0&&a===(t.ld+2)%4)||Math.random()<.04)&&r.push([a,0])}if(!r.length){if(e)return 0;if(t.ld!==void 0&&this.at(t.tx+vn[(t.ld+2)%4][0],t.tz+vn[(t.ld+2)%4][1])===1)r=[[(t.ld+2)%4,0]];else return 0}return n=pl(r)[0],t.ld=n,t.tx+=vn[n][0],t.tz+=vn[n][1],1}guest(t,e){if(t.t+=e,t.hun=Math.min(100,t.hun+e*.32),t.thi=Math.min(100,t.thi+e*.4),t.wc=Math.min(100,t.wc+e*.14),t.en=Math.max(0,t.en-e*.17),t.nau=Math.max(0,t.nau-e*1.1),t.hun>85&&(t.hap-=e*.28),t.thi>85&&(t.hap-=e*.34),t.wc>88&&(t.hap-=e*.4),t.hap=tn(t.hap,0,100),t.st==="walk"){if(!this.move(t,e))return;let n=pe(t.tx,t.tz);if(this.cell[n]!==1){for(let[i,r]of vn)if(this.at(t.tx+i,t.tz+r)===1){t.tx+=i,t.tz+=r;return}t.gone=1;return}if(this.lit[n]>.6&&(t.hap-=.5,Math.random()<.1&&(t.th="This path is filthy")),t.trash&&Math.random()<.16){let i=0;for(let r=-2;r<3&&!i;r++)for(let a=-2;a<3;a++){let o=this.by.get(this.oid[pe(tn(t.tx+a,0,59),tn(t.tz+r,0,59))]);if(o&&o.k==="bin"){i=1;break}}i||(this.lit[n]=Math.min(3,this.lit[n]+.5)),t.trash=0}if(t.nau>72&&Math.random()<.12&&(this.lit[n]=Math.min(3,this.lit[n]+1),t.nau=20,t.hap-=6,t.th="I do not feel so good"),t.en<45&&Math.random()<.2)for(let[i,r]of vn){let a=this.by.get(this.oid[pe(tn(t.tx+i,0,59),tn(t.tz+r,0,59))]);if(a&&a.k==="bench"){t.st="sit",t.w=6+Math.random()*6;return}}if(t.leave){let i=this.gate();if(i[n]===0){t.gone=1,this.out(t);return}this.stepTo(t,i)||(t.gone=1);return}if((!t.goal||!this.by.has(t.goal.id)||!t.goal.open||t.goal.brk)&&(t.goal=null,this.choose(t)),t.goal){let i=this.field(t.goal);if(i[n]===0){let r=t.goal;if(t.o=r,r.g==="f")t.st="buy",t.w=1.6;else{if(r.q.length>24){t.goal=null,t.hap-=1;return}r.q.push(t),t.st="queue",t.w=0,t.qx=t.x,t.qz=t.z}return}(i[n]===65535||!this.stepTo(t,i))&&(t.goal=null)}else this.stepTo(t,t.leave?this.gate():null)||(t.w9=(t.w9||0)+1,t.w9>6&&(t.leave=1))}else if(t.st==="sit")t.w-=e,t.en=Math.min(100,t.en+e*4),t.w<0&&(t.st="walk");else if(t.st==="buy"){if(t.w-=e,t.w>0)return;let n=t.o,i=ee[n.k];if(t.st="walk",t.goal=null,t.o=null,n.p>t.cash)return;t.cash-=n.p,n.p&&this.take(n.p,n),n.n++,i.f==="hun"?(t.hun=Math.max(0,t.hun-(n.k==="burg"?75:48)),t.thi+=n.k==="popc"?16:n.k==="ice"?-22:6,t.wc+=14,t.hap+=5,t.trash=1):i.f==="thi"?(t.thi=0,t.wc+=22,t.hap+=4,t.trash=1):i.f==="wc"?(t.wc=0,t.hap+=4):i.f==="aid"?(t.nau=0,t.hap+=3):(t.toy=1,t.hap+=9),t.th=i.f==="wc"?"Much better":i.f==="aid"?"I feel better now":i.f==="toy"?"Look what I got!":"That was good";let r=i.c*0;this.cash-=i.f==="toy"?2:i.f==="wc"||i.f==="aid"?0:1}else if(t.st==="queue"&&(t.w+=e,t.w>35&&(t.hap-=e*.22*(this.staff.ent?Math.max(.3,1-.25*this.staff.ent):1)),t.w>110||t.o.brk||!t.o.open)){let n=t.o;n.q=n.q.filter(i=>i!==t),t.th=n.brk?`${this.nm(n)} broke down`:"I am tired of waiting",t.hap-=4,this.free(t)}}out(t){this.sumH+=(t.hap-this.sumH)*.06}ops(t,e){if(t.age+=e,t.brk){t.brk+=e;return}if(t.k==="coaster"&&!t.S)return;let n=t.k==="coaster"?16:ee[t.k].cap,i=t.k==="coaster"?t.S.time+1:ee[t.k].dur;if(t.st){if(t.tt+=e,t.tt>=i){t.st=0,t.tt=0,t.on=0;for(let r of t.rd||[]){if(r.st!=="ride")continue;let a=t.E;t.n++,r.done.push(t.id),r.done.length>12&&r.done.shift(),r.hap+=2+a*1.5-(t.I>r.lik+1?5:0),r.nau=Math.min(100,r.nau+t.N*(3.4+Math.random()*3.4)-5),r.en-=3,r.th=a>7?`${this.nm(t)} was amazing!`:a>4?`${this.nm(t)} was great`:`${this.nm(t)} was nice`,this.free(r);let o=this.near(t);if(o.length){let l=pl(o);r.tx=l%60,r.tz=l/60|0,r.x=r.tx+.5+r.ox,r.z=r.tz+.5+r.oz}}t.rd=[],t.age>140&&Math.random()<.012+Math.min(.03,t.age/4e4)&&(t.brk=.01,this.say(`${t.k==="coaster"?t.name:ee[t.k].n} broke down`,t))}}else if(t.tt+=e,t.q.length&&(t.q.length>=n||t.tt>5)){let r=t.q.splice(0,n),a=0;t.rd=[];for(let o of r){if(o.cash<t.p){this.free(o);continue}o.cash-=t.p,t.p&&this.take(t.p,t),o.st="ride",t.rd.push(o),a++}a&&(t.st=1,t.tt=0,t.on=a,t.runs=(t.runs||0)+1)}else t.q.length||(t.tt=Math.min(t.tt,3))}staffers(t){let e=this.staff.jan+this.staff.mec+this.staff.ent;if(this.men.length!==e){this.men=[];for(let n in this.staff)for(let i=0;i<this.staff[n];i++)this.men.push({k:n,x:30,z:Gn[1]-.5,tx:30,tz:Gn[1]-1,ox:(Math.random()-.5)*.4,oz:(Math.random()-.5)*.4,sp:1.25,dir:0,w:0})}for(let n of this.men){if(n.w>0){if(n.w-=t,n.w<=0&&n.fix){let r=this.by.get(n.fix);r&&(r.brk=0,r.age=0),n.fix=0}continue}if(!this.move(n,t))continue;let i=pe(n.tx,n.tz);if(this.cell[i]!==1){n.tx=30,n.tz=Gn[1]-1,n.x=30,n.z=Gn[1]-.5;continue}if(n.k==="jan"){if(this.lit[i]>.1){this.lit[i]=0,n.w=1.4;continue}let r=null;for(let[a,o]of vn)this.at(n.tx+a,n.tz+o)===1&&this.lit[pe(n.tx+a,n.tz+o)]>.1&&(r=[a,o]);if(r){n.tx+=r[0],n.tz+=r[1];continue}}if(n.k==="mec"){let r=this.objs.find(a=>a.brk&&!this.men.some(o=>o!==n&&o.go===a.id));if(n.go=r?r.id:0,r){let a=this.field(r);if(a[i]===0){n.w=7,n.fix=r.id;continue}if(a[i]<65535){this.stepTo(n,a);continue}}}if(this.stepTo(n,null),n.k==="ent")for(let r of this.gs)Math.hypot(r.x-n.x,r.z-n.z)<2.4&&(r.hap=Math.min(100,r.hap+.7))}}step(t){if(this.t+=t,!this.stop)for(let e of this.objs)e.g==="r"&&(e.open||e.st)&&this.ops(e,t);for(let e of this.gs)this.guest(e,t);if(this.gs=this.gs.filter(e=>!e.gone),this.staffers(t),this.in=this.gs.length,this.sp-=t,this.sp<=0&&!this.shut){this.sp=.8;let e=this.cap(),n=tn((e-this.in)/Math.max(14,e*.35),0,1);this.in<Jc&&this.in<e&&Math.random()<.16+n*.5&&this.spawn()}this.m9=(this.m9||0)+t,this.m9>=5&&(this.m9-=5,this.slow())}cap(){let t=this.objs.filter(a=>a.g==="r"&&a.open&&!a.brk&&(a.fv===this.pv,1)&&this.reach(a)),e=0,n=new Set;for(let a of t)e+=(a.k==="coaster"?8+a.E*3.2:5+a.E*2.2)*(n.has(a.k)&&a.k!=="coaster"?.45:1),n.add(a.k);if(!t.length)return 6;let i=8+t.reduce((a,o)=>a+o.E*.8,0),r=tn(1.5-this.fee/i,.05,1.05);return Math.min(Jc,(e+12)*r*(.6+this.rating/1e3*.85))}slow(){let t=0;for(let c of this.objs)c.g==="s"&&(t+=ee[c.k].b);this.beauty=t;let e=0,n=0;for(let c=0;c<3600;c++)this.cell[c]===1&&(n++,e+=this.lit[c]);this.dirt=n?e/n:0;let i=this.gs.length>3?this.gs.reduce((c,d)=>c+d.hap,0)/this.gs.length:this.sumH,r=this.rides(),a=r.reduce((c,d)=>c+d.E,0),o=new Set(r.map(c=>c.k==="coaster"?"c"+c.id:c.k)).size,l=this.objs.filter(c=>c.brk).length;this.hap=i;let h=tn(i*4.4+Math.min(230,a*4.2)+o*9+Math.min(120,t*.9)-this.dirt*420-l*35,0,999);this.rating=Math.round(this.rating+(h-this.rating)*.12);let u=0;for(let c of this.objs)ee[c.k]?.up&&c.open?u+=ee[c.k].up:c.k==="coaster"&&c.open&&(u+=26+c.t.length*.12);for(let c in this.staff)u+=this.staff[c]*ml[c][1];let f=u/12;this.cash-=f,this.spent+=f,this.hist.push(this.acc-f),this.hist.length>24&&this.hist.shift(),this.acc=0,this.inc=this.hist.reduce((c,d)=>c+d,0)/this.hist.length*12;for(let c=0;c<Ni.length;c++)!(this.gbits>>c&1)&&Ni[c][2](this)&&(this.gbits|=1<<c,this.onGoal?.(c))}save(){let t=[],e=0,n=0,i=[];for(let r=0;r<3600;r++){let a=this.cell[r]===1?1:0;a===n?e++:(i.push(e),e=1,n=a)}return i.push(e),{v:1,n:this.name,m:Math.round(this.cash),fee:this.fee,l:this.land,ea:Math.round(this.earned),sp:Math.round(this.spent),tot:this.total,g:this.gbits,f:this.flag,s:[this.staff.jan,this.staff.mec,this.staff.ent],r:this.rating,inc:Math.round(this.inc),pv:i.map(r=>r.toString(36)).join("."),o:this.objs.filter(r=>r.k!=="coaster").map(r=>[r.k,r.x,r.z,r.r,r.g==="s"?"":r.p,r.open?"":0,r.n||"",Math.round(r.inc)||""].join(",").replace(/,+$/,"")).join(";"),c:this.objs.filter(r=>r.k==="coaster").map(r=>({n:r.name,t:r.t,s:[r.s.x,r.s.z,r.s.d],c:r.col,w:r.wd?1:0,p:r.p,o:r.open?1:0,u:r.own?1:0,q:r.pset?1:0,k:r.n,i:Math.round(r.inc)}))}}load(t){this.name=String(t.n||"My Park").slice(0,24),this.cash=+t.m||0,this.fee=tn(+t.fee||0,0,60),this.land=tn(t.l|0,0,Di.length-1),this.earned=+t.ea||0,this.spent=+t.sp||0,this.total=t.tot|0,this.gbits=t.g|0,this.flag=t.f||{},[this.staff.jan,this.staff.mec,this.staff.ent]=(t.s||[0,0,0]).map(i=>tn(i|0,0,9)),this.rating=tn(t.r|0,0,999),this.inc=+t.inc||0;let e=0,n=0;for(let i of String(t.pv||"").split(".")){let r=parseInt(i,36)||0;if(n)for(let a=0;a<r&&e+a<3600;a++)this.cell[e+a]=1;e+=r,n^=1}for(let i of t.c||[]){let r={x:+i.s[0],z:+i.s[1],d:i.s[2]&3};if(this.station(r,String(i.n).slice(0,24),i.c,1))continue;let a=this.last;Qe(r,String(i.t||""))&&(a.t=String(i.t||"")),a.wd=i.w,a.own=i.u,a.pset=i.q,a.p=+i.p||0,a.n=i.k|0,a.inc=+i.i||0,this.mark(a),a.t&&kn(r,a.t)&&(this.test(a).ok&&(a.open=i.o),a.pset&&(a.p=+i.p||0))}for(let i of String(t.o||"").split(";")){if(!i)continue;let[r,a,o,l,h,u,f,c]=i.split(",");if(!ee[r]||this.add(r,+a,+o,+l&3,1))continue;let m=this.last;h!==void 0&&h!==""&&(m.p=+h),u==="0"&&(m.open=0),m.n=+f||0,m.inc=+c||0}for(let i of this.objs)i.k==="coaster"&&i.t&&i.S&&this.test(i);this.pv++,this.dirty=1}};function gl(){let s=new ws,t=(i,r,a,o)=>s.add(i,r,a,o,1);for(let i=40;i<57;i++)for(let r of[29,30])s.path(r,i,1,1);for(let i=22;i<38;i++)for(let r of[46,47])s.path(i,r,1,1);t("carou",31,42,0),t("drink",28,50,1),t("burg",31,50,1);for(let[i,r]of[[28,54],[31,54],[28,52],[31,52],[28,48],[31,48]])t("lamp",i,r);for(let[i,r]of[[27,55],[26,55],[32,55],[33,55]])t("flow",i,r);for(let[i,r]of[[28,45],[31,45]])t("bin",i,r);for(let[i,r]of[[24,45],[35,45],[24,48],[35,48]])t("bench",i,r);let e=9,n=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<46;i++){let r=14+Math.floor(n()*32),a=24+Math.floor(n()*32);Math.abs(r-29.5)>3&&!(a>43&&a<50&&r>20&&r<39)&&!s.no("tree",r,a,0)&&t(n()<.5?"tree":n()<.7?"pine":"cher",r,a)}for(let i of s.objs)i.g==="f"&&(i.open=1);return s.cash=15e3,s.rating=350,s}var Rh=0,Zl=1,Ch=2;var Kl=0,kr=1,Ih=2,tr=3,qi=0,pn=1,ci=2,fs=0,er=1,Jl=2,jl=3,Ql=4,Ph=5;var ds=100,Lh=101,Dh=102,Nh=103,Uh=104,Fh=200,Oh=201,Bh=202,kh=203,tc=204,ec=205,zh=206,Gh=207,Vh=208,Hh=209,Wh=210,Xh=211,qh=212,$h=213,Yh=214,La=0,Da=1,Na=2,zs=3,Ua=4,Fa=5,Oa=6,Ba=7,ho=0,Zh=1,Kh=2,hi=0,nc=1,ic=2,sc=3,rc=4,ac=5,oc=6,lc=7;var cc=300,bi=301,$i=302,zr=303,Gr=304,ka=1e3,ni=1001,za=1002,Ce=1003,uo=1004;var hc=1005;var un=1006,Jh=1007;var Si=1008;var bn=1009,uc=1010,fc=1011,nr=1012,fo=1013,Zn=1014,mn=1015,Kn=1016,po=1017,mo=1018,ps=1020,dc=35902,pc=35899,mc=1021,gc=1022,Jn=1023,si=1026,ui=1027,go=1028,xo=1029,Yi=1030,_o=1031;var vo=1033,Vr=33776,Hr=33777,Wr=33778,Xr=33779,yo=35840,Mo=35841,bo=35842,So=35843,wo=36196,To=37492,Ao=37496,Eo=37488,Ro=37489,qr=37490,Co=37491,Io=37808,Po=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,ko=37817,zo=37818,Go=37819,Vo=37820,Ho=37821,Wo=36492,Xo=36494,qo=36495,$o=36283,Yo=36284,$r=36285,Zo=36286;var yr=2300,Ga=2301,Ia=2302,Gl=2303,Vl=2400,Hl=2401,Wl=2402;var jh=3200;var Ko=0,Qh=1,wi="",qe="srgb",Mr="srgb-linear",br="linear",ye="srgb";var Pa=7680;var tu=519,eu=512,nu=513,iu=514,xc=515,su=516,ru=517,_c=518,vc=519,au=35044;var yc="300 es",Pn=2e3,Gs=2001;function cf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hf.Float16Array=Float16Array);function uf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ou(){let s=Sr("canvas");return s.style.display="block",s}var jc={},Vs=null;function Mc(...s){let t="THREE."+s.shift();Vs?Vs("log",t,...s):console.log(t,...s)}function lu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=lu(s);let t="THREE."+s.shift();if(Vs)Vs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=lu(s);let t="THREE."+s.shift();if(Vs)Vs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ii(...s){let t=s.join(" ");t in jc||(jc[t]=!0,Xt(...s))}function cu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hu={[La]:La,[Na]:Oa,[Ua]:Ua,[zs]:Fa,[Da]:Da,[Oa]:Na,[Ba]:Ba,[Fa]:zs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xl=Math.PI/180,Va=180/Math.PI;function Yr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function ff(s,t){return(s%t+t)%t}function _l(s,t,e){return(1-e)*s+e*t}function Jo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ec=class Ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ec.prototype.isVector2=!0;var Kt=Ec,Ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],u=n[i+2],f=n[i+3],c=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||l!==c||h!==d||u!==m){let g=l*c+h*d+u*m+f*M;g<0&&(c=-c,d=-d,m=-m,M=-M,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);x=Math.sin(x*v)/E,o=Math.sin(o*v)/E,l=l*x+c*o,h=h*x+d*o,u=u*x+m*o,f=f*x+M*o}else{l=l*x+c*o,h=h*x+d*o,u=u*x+m*o,f=f*x+M*o;let v=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=v,h*=v,u*=v,f*=v}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a],c=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-h*c,t[e+1]=l*m+u*c+h*f-o*d,t[e+2]=h*m+u*d+o*c-l*f,t[e+3]=u*m-o*f-l*c-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(i/2),f=o(r/2),c=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=c*u*f+h*d*m,this._y=h*d*f-c*u*m,this._z=h*u*m+c*d*f,this._w=h*u*f-c*d*m;break;case"YXZ":this._x=c*u*f+h*d*m,this._y=h*d*f-c*u*m,this._z=h*u*m-c*d*f,this._w=h*u*f+c*d*m;break;case"ZXY":this._x=c*u*f-h*d*m,this._y=h*d*f+c*u*m,this._z=h*u*m+c*d*f,this._w=h*u*f-c*d*m;break;case"ZYX":this._x=c*u*f-h*d*m,this._y=h*d*f+c*u*m,this._z=h*u*m-c*d*f,this._w=h*u*f+c*d*m;break;case"YZX":this._x=c*u*f+h*d*m,this._y=h*d*f+c*u*m,this._z=h*u*m-c*d*f,this._w=h*u*f-c*d*m;break;case"XZY":this._x=c*u*f-h*d*m,this._y=h*d*f-c*u*m,this._z=h*u*m+c*d*f,this._w=h*u*f+c*d*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],c=n+o+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+i*h-r*l,this._y=i*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-i*o,this._w=a*u-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rc=class Rc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),u=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=i+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;var z=Rc,vl=new z,Qc=new Ln,Cc=class Cc{constructor(t,e,n,i,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],c=n[2],d=n[5],m=n[8],M=i[0],g=i[3],x=i[6],v=i[1],E=i[4],T=i[7],I=i[2],S=i[5],p=i[8];return r[0]=a*M+o*v+l*I,r[3]=a*g+o*E+l*S,r[6]=a*x+o*T+l*p,r[1]=h*M+u*v+f*I,r[4]=h*g+u*E+f*S,r[7]=h*x+u*T+f*p,r[2]=c*M+d*v+m*I,r[5]=c*g+d*E+m*S,r[8]=c*x+d*T+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+i*r*h-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,c=o*l-u*r,d=h*r-a*l,m=e*f+n*c+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(i*h-u*n)*M,t[2]=(o*n-i*a)*M,t[3]=c*M,t[4]=(u*e-i*l)*M,t[5]=(i*r-o*e)*M,t[6]=d*M,t[7]=(n*l-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;var $t=Cc,yl=new $t,th=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){let s={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?br:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Mr]:{primaries:t,whitePoint:n,transfer:br,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}var oe=mf();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ts,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Sr("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ml(i[a].image)):r.push(Ml(i[a]))}else r=Ml(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var xf=0,bl=new z,fn=class s extends ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ni,i=ni,r=un,a=Si,o=Jn,l=bn,h=s.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Yr(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=cc;fn.DEFAULT_ANISOTROPY=1;var Ic=class Ic{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],u=l[4],f=l[8],c=l[1],d=l[5],m=l[9],M=l[2],g=l[6],x=l[10];if(Math.abs(u-c)<.01&&Math.abs(f-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+M)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,T=(d+1)/2,I=(x+1)/2,S=(u+c)/4,p=(f+M)/4,b=(m+g)/4;return E>T&&E>I?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=S/n,r=p/n):T>I?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=S/i,r=b/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=p/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-M)*(f-M)+(c-u)*(c-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-M)/v,this.z=(c-u)/v,this.w=Math.acos((h+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ic.prototype.isVector4=!0;var Te=Ic,Wa=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var co=class co{constructor(t,e,n,i,r,a,o,l,h,u,f,c,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,u,f,c,d,m,M,g)}set(t,e,n,i,r,a,o,l,h,u,f,c,d,m,M,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=u,x[10]=f,x[14]=c,x[3]=d,x[7]=m,x[11]=M,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=a*u,d=a*f,m=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=c-M*h,e[9]=-o*l,e[2]=M-c*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,d=l*f,m=h*u,M=h*f;e[0]=c+M*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=M+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,d=l*f,m=h*u,M=h*f;e[0]=c-M*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=M-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,d=a*f,m=o*u,M=o*f;e[0]=l*u,e[4]=m*h-d,e[8]=c*h+M,e[1]=l*f,e[5]=M*h+c,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,d=a*h,m=o*l,M=o*h;e[0]=l*u,e[4]=M-c*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=d*f+m,e[10]=c-M*f}else if(t.order==="XZY"){let c=a*l,d=a*h,m=o*l,M=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=c*f+M,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=M*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_f,t,vf)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ui.crossVectors(n,wn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ui.crossVectors(n,wn)),Ui.normalize(),sa.crossVectors(wn,Ui),i[0]=Ui.x,i[4]=sa.x,i[8]=wn.x,i[1]=Ui.y,i[5]=sa.y,i[9]=wn.y,i[2]=Ui.z,i[6]=sa.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],c=n[9],d=n[13],m=n[2],M=n[6],g=n[10],x=n[14],v=n[3],E=n[7],T=n[11],I=n[15],S=i[0],p=i[4],b=i[8],P=i[12],A=i[1],U=i[5],F=i[9],D=i[13],k=i[2],q=i[6],J=i[10],W=i[14],Q=i[3],$=i[7],nt=i[11],xt=i[15];return r[0]=a*S+o*A+l*k+h*Q,r[4]=a*p+o*U+l*q+h*$,r[8]=a*b+o*F+l*J+h*nt,r[12]=a*P+o*D+l*W+h*xt,r[1]=u*S+f*A+c*k+d*Q,r[5]=u*p+f*U+c*q+d*$,r[9]=u*b+f*F+c*J+d*nt,r[13]=u*P+f*D+c*W+d*xt,r[2]=m*S+M*A+g*k+x*Q,r[6]=m*p+M*U+g*q+x*$,r[10]=m*b+M*F+g*J+x*nt,r[14]=m*P+M*D+g*W+x*xt,r[3]=v*S+E*A+T*k+I*Q,r[7]=v*p+E*U+T*q+I*$,r[11]=v*b+E*F+T*J+I*nt,r[15]=v*P+E*D+T*W+I*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],c=t[10],d=t[14],m=t[3],M=t[7],g=t[11],x=t[15],v=l*d-h*c,E=o*d-h*f,T=o*c-l*f,I=a*d-h*u,S=a*c-l*u,p=a*f-o*u;return e*(M*v-g*E+x*T)-n*(m*v-g*I+x*S)+i*(m*E-M*I+x*p)-r*(m*T-M*S+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+i*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],c=t[10],d=t[11],m=t[12],M=t[13],g=t[14],x=t[15],v=e*o-n*a,E=e*l-i*a,T=e*h-r*a,I=n*l-i*o,S=n*h-r*o,p=i*h-r*l,b=u*M-f*m,P=u*g-c*m,A=u*x-d*m,U=f*g-c*M,F=f*x-d*M,D=c*x-d*g,k=v*D-E*F+T*U+I*A-S*P+p*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(o*D-l*F+h*U)*q,t[1]=(i*F-n*D-r*U)*q,t[2]=(M*p-g*S+x*I)*q,t[3]=(c*S-f*p-d*I)*q,t[4]=(l*A-a*D-h*P)*q,t[5]=(e*D-i*A+r*P)*q,t[6]=(g*T-m*p-x*E)*q,t[7]=(u*p-c*T+d*E)*q,t[8]=(a*F-o*A+h*b)*q,t[9]=(n*A-e*F-r*b)*q,t[10]=(m*S-M*T+x*v)*q,t[11]=(f*T-u*S-d*v)*q,t[12]=(o*P-a*U-l*b)*q,t[13]=(e*U-n*P+i*b)*q,t[14]=(M*E-m*I-g*v)*q,t[15]=(u*I-f*E+c*v)*q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,u*o+n,u*l-i*a,0,h*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,c=r*h,d=r*u,m=r*f,M=a*u,g=a*f,x=o*f,v=l*h,E=l*u,T=l*f,I=n.x,S=n.y,p=n.z;return i[0]=(1-(M+x))*I,i[1]=(d+T)*I,i[2]=(m-E)*I,i[3]=0,i[4]=(d-T)*S,i[5]=(1-(c+x))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+E)*p,i[9]=(g-v)*p,i[10]=(1-(c+M))*p,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(i[0],i[1],i[2]).length(),o=As.set(i[4],i[5],i[6]).length(),l=As.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Vn.copy(this);let h=1/a,u=1/o,f=1/l;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Pn,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(n-i),c=(e+t)/(e-t),d=(n+i)/(n-i),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Gs)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn,l=!1){let h=this.elements,u=2/(e-t),f=2/(n-i),c=-(e+t)/(e-t),d=-(n+i)/(n-i),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Pn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Gs)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};co.prototype.isMatrix4=!0;var Me=co,As=new z,Vn=new Me,_f=new z(0,0,0),vf=new z(1,1,1),Ui=new z,sa=new z,wn=new z,nh=new Me,ih=new Ln,$n=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],u=i[9],f=i[2],c=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yf=0,sh=new z,Es=new Ln,mi=new Me,ra=new z,pr=new z,Mf=new z,bf=new Ln,rh=new z(1,0,0),ah=new z(0,1,0),oh=new z(0,0,1),lh={type:"added"},Sf={type:"removed"},Rs={type:"childadded",child:null},Sl={type:"childremoved",child:null},wl=!0,Tl=!0,an=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new $n,n=new Ln,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new $t}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(pr,ra,this.up):mi.lookAt(ra,pr,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(mi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sf),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),c=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=t}};an.DEFAULT_UP=new z(0,1,0);var rn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),x=this._getHandJoint(h,M);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=u.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&c>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Al(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=ff(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Al(a,r,t+1/3),this.g=Al(a,r,t),this.b=Al(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return oe.workingToColorSpace(nn.copy(this),t),Math.round(le(nn.r*255,0,255))*65536+Math.round(le(nn.g*255,0,255))*256+Math.round(le(nn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(nn.copy(this),e);let n=nn.r,i=nn.g,r=nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=qe){oe.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,i=nn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(as),Hn.s===0&&(Hn.h=as.h),as.s===0&&(as.h=Hn.h);let n=_l(Hn.h,as.h,e),i=_l(Hn.s,as.s,e),r=_l(Hn.l,as.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new jt;jt.NAMES=uu;var Tr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new z,gi=new z,El=new z,xi=new z,Cs=new z,Is=new z,ch=new z,Rl=new z,Cl=new z,Il=new z,Pl=new Te,Ll=new Te,Dl=new Te,Ar=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wn.subVectors(t,e),i.cross(Wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Wn.subVectors(i,e),gi.subVectors(n,e),El.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(gi),l=Wn.dot(El),h=gi.dot(gi),u=gi.dot(El),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(h*l-o*u)*c,m=(a*u-o*l)*c;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Dl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Dl,r.z),a}static isFrontFacing(t,e,n,i){return Wn.subVectors(n,e),gi.subVectors(t,e),Wn.cross(gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Cs.subVectors(i,n),Is.subVectors(r,n),Rl.subVectors(t,n);let l=Cs.dot(Rl),h=Is.dot(Rl);if(l<=0&&h<=0)return e.copy(n);Cl.subVectors(t,i);let u=Cs.dot(Cl),f=Is.dot(Cl);if(u>=0&&f<=u)return e.copy(i);let c=l*f-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Cs,a);Il.subVectors(t,r);let d=Cs.dot(Il),m=Is.dot(Il);if(m>=0&&d<=m)return e.copy(r);let M=d*h-l*m;if(M<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(Is,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return ch.subVectors(r,i),o=(f-u)/(f-u+(d-m)),e.copy(i).addScaledVector(ch,o);let x=1/(g+M+c);return a=M*x,o=c*x,e.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mr),oa.subVectors(this.max,mr),Ps.subVectors(t.a,mr),Ls.subVectors(t.b,mr),Ds.subVectors(t.c,mr),!Nl(Tf,Ps,Ls,Ds,oa)))return!1;Fi.subVectors(Ls,Ps),Oi.subVectors(Ds,Ls),os.subVectors(Ps,Ds);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-os.z,os.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,os.z,0,-os.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-os.y,os.x,0];return Nl(e,Ps,Ls,Ds,oa)?(la.crossVectors(Fi,Oi),e=[la.x,la.y,la.z],Nl(e,Ps,Ls,Ds,oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new z,new z,new z,new z,new z,new z,new z,new z],Xn=new z,aa=new yn,Ps=new z,Ls=new z,Ds=new z,Fi=new z,Oi=new z,os=new z,mr=new z,oa=new z,la=new z,ls=new z,Tf=[1,0,0,0,1,0,0,0,1];function Nl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ls.fromArray(s,r);let o=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=t.dot(ls),h=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Fe=new z,ca=new Kt,Af=0,hn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var $s=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ef=new yn,gr=new z,Ul=new z,ki=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ef.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(gr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Ul)),this.expandByPoint(gr.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rf=0,In=new Me,Fl=new an,Ns=new z,Tn=new yn,xr=new yn,ti=new z,ha=new z,ua=new z,dn=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?Ys:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,Tn.min),ua.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(Tn.min,xr.min),ua.addVectors(Tn.max,xr.max),Tn.expandByPoint(ha),Tn.expandByPoint(ua)):(Tn.expandByPoint(xr.min),Tn.expandByPoint(xr.max))}Tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ti.fromBufferAttribute(o,h),l&&(Ns.fromBufferAttribute(t,h),ti.add(Ns)),i=Math.max(i,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new z,l[P]=new z;let u=new z,f=new z,c=new z,d=new Kt,m=new Kt,M=new Kt,g=new z,x=new z;function v(P,A,U){h[P]=h[A]=h[U]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),c.fromBufferAttribute(n,U),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),M.fromBufferAttribute(r,U),f.sub(u),c.sub(u),m.sub(d),M.sub(d);let F=1/(m.x*M.y-M.x*m.y);isFinite(F)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(c,-m.y).multiplyScalar(F),x.copy(c).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(F),o[P].add(g),o[A].add(g),o[U].add(g),l[P].add(x),l[A].add(x),l[U].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,A=E.length;P<A;++P){let U=E[P],F=U.start,D=U.count;for(let k=F,q=Math.min(t.count,F+D);k<q;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new z,I=new z,S=new z,p=new z;function b(P){S.fromBufferAttribute(i,P),p.copy(S);let A=o[P];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),I.crossVectors(p,A);let F=I.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,F)}for(let P=0,A=n.count;P<A;++P)h[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,h=new z,u=new z,f=new z;if(t)for(let c=0,d=t.count;c<d;c+=3){let m=t.getX(c+0),M=t.getX(c+1),g=t.getX(c+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,d=e.count;c<d;c+=3)i.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,c=new h.constructor(l.length*u),d=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let x=0;x<u;x++)c[m++]=h[d++]}return new hn(c,u,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let c=h[u],d=t(c,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,c=h.length;f<c;f++){let d=h[f];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let u=i[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let c=0,d=f.length;c<d;c++)u.push(f[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=new z,Cf=new z,If=new $t,qn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ol.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ol),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||If.getNormalMatrix(t),i=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pf=0,zi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=er,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vi=new z,Bl=new z,fa=new z,da=new z,Er=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bl.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),da.copy(this.origin).sub(Bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),l=-da.dot(fa),h=da.lengthSq(),u=Math.abs(1-a*a),f,c,d,m;if(u>0)if(f=a*l-o,c=a*o-l,m=r*u,f>=0)if(c>=-m)if(c<=m){let M=1/u;f*=M,c*=M,d=f*(f+a*c+2*o)+c*(a*f+c+2*l)+h}else c=r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;else c=-r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;else c<=-m?(f=Math.max(0,-(-a*r+o)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h):c<=m?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+h):(f=Math.max(0,-(a*r+o)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h);else c=a>0?-r:r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Bl).addScaledVector(fa,c),d}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,i=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,i=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(o=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,f=t.x-a.x,c=t.y-a.y,d=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,x=n.x-a.x,v=n.y-a.y,E=n.z-a.z,T=Math.abs(l),I=Math.abs(h),S=Math.abs(u),p,b,P,A,U,F,D,k,q,J,W,Q;if(T>=I&&T>=S?(P=l,F=f,q=m,Q=x,l>=0?(p=h,b=u,A=c,U=d,D=M,k=g,J=v,W=E):(p=u,b=h,A=d,U=c,D=g,k=M,J=E,W=v)):I>=S?(P=h,F=c,q=M,Q=v,h>=0?(p=u,b=l,A=d,U=f,D=g,k=m,J=E,W=x):(p=l,b=u,A=f,U=d,D=m,k=g,J=x,W=E)):(P=u,F=d,q=g,Q=E,u>=0?(p=l,b=h,A=f,U=c,D=m,k=M,J=x,W=v):(p=h,b=l,A=c,U=f,D=M,k=m,J=v,W=x)),P===0)return null;let $=p/P,nt=b/P,xt=1/P,At=A-$*F,Gt=U-nt*F,Z=D-$*q,ot=k-nt*q,dt=J-$*Q,wt=W-nt*Q,ft=dt*ot-wt*Z,Bt=At*wt-Gt*dt,re=Z*Gt-ot*At;if(i){if(ft<0||Bt<0||re<0)return null}else if((ft<0||Bt<0||re<0)&&(ft>0||Bt>0||re>0))return null;let Ut=ft+Bt+re;if(Ut===0)return null;let ce=xt*(ft*F+Bt*q+re*Q);return(Ut>0?ce<0:ce>0)?null:this.at(ce/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hh=new Me,cs=new Er,pa=new ki,uh=new z,ma=new z,ga=new z,xa=new z,fh=new z,dh=new z,ph=new z,_a=new Kt,va=new Kt,ya=new Kt,kl=new Te,Ma=new Te,mh=new z,ba=new z,ue=class extends an{constructor(t=new dn,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ma.setScalar(0);for(let h=0,u=a.length;h<u;h++){let f=l[h];f!==0&&(kl.fromBufferAttribute(a[h],e),o?Ma.addScaledVector(kl,f):Ma.addScaledVector(kl.sub(n),f))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(pa.containsPoint(cs.origin)===!1&&(cs.intersectSphere(pa,uh)===null||cs.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=c.length;m<M;m++){let g=c[m],x=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let T=v,I=E;T<I;T+=3){let S=o.getX(T),p=o.getX(T+1),b=o.getX(T+2);i=Sa(this,x,t,n,h,u,f,S,p,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let v=o.getX(g),E=o.getX(g+1),T=o.getX(g+2);i=Sa(this,a,t,n,h,u,f,v,E,T),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=c.length;m<M;m++){let g=c[m],x=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let T=v,I=E;T<I;T+=3){let S=T,p=T+1,b=T+2;i=Sa(this,x,t,n,h,u,f,S,p,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let v=g,E=g+1,T=g+2;i=Sa(this,a,t,n,h,u,f,v,E,T),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Lf(s,t,e,n,i,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===qi,o),l===null)return null;ba.copy(o),ba.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(ba);return h<e.near||h>e.far?null:{distance:h,point:ba.clone(),object:s}}function Sa(s,t,e,n,i,r,a,o,l,h){s.getVertexAttribute("position",o,ma),s.getVertexAttribute("position",l,ga),s.getVertexAttribute("position",h,xa);let u=Lf(s,t,e,n,ma,ga,xa,mh);if(u){let f=new z;Ar.getBarycoord(mh,ma,ga,xa,f),i&&(s.getVertexAttribute("uv",o,_a),s.getVertexAttribute("uv",l,va),s.getVertexAttribute("uv",h,ya),u.uv=new Kt().addScaledVector(_a,f.x).addScaledVector(va,f.y).addScaledVector(ya,f.z)),r&&(s.getVertexAttribute("uv1",o,_a),s.getVertexAttribute("uv1",l,va),s.getVertexAttribute("uv1",h,ya),u.uv1=new Kt().addScaledVector(_a,f.x).addScaledVector(va,f.y).addScaledVector(ya,f.z)),a&&(s.getVertexAttribute("normal",o,fh),s.getVertexAttribute("normal",l,dh),s.getVertexAttribute("normal",h,ph),u.normal=new z().addScaledVector(fh,f.x).addScaledVector(dh,f.y).addScaledVector(ph,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new z,materialIndex:0};Ar.getNormal(ma,ga,xa,c.normal),u.face=c,u.barycoord=f}return u}var Rr=class extends fn{constructor(t=null,e=1,n=1,i,r,a,o,l,h=Ce,u=Ce,f,c){super(null,a,o,l,h,u,i,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends hn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Me,gh=new Me,wa=[],xh=new yn,Df=new Me,_r=new ue,vr=new ki,ai=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Df)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),xh.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),vr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Us),gh.multiplyMatrices(n,Us),_r.matrixWorld=gh,_r.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(i*this.count),i,this.count,go,mn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new ki,Nf=new Kt(.5,.5),Ta=new z,Gi=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,a=new qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],c=r[6],d=r[7],m=r[8],M=r[9],g=r[10],x=r[11],v=r[12],E=r[13],T=r[14],I=r[15];if(i[0].setComponents(h-a,d-u,x-m,I-v).normalize(),i[1].setComponents(h+a,d+u,x+m,I+v).normalize(),i[2].setComponents(h+o,d+f,x+M,I+E).normalize(),i[3].setComponents(h-o,d-f,x-M,I-E).normalize(),n)i[4].setComponents(l,c,g,T).normalize(),i[5].setComponents(h-l,d-c,x-g,I-T).normalize();else if(i[4].setComponents(h-l,d-c,x-g,I-T).normalize(),e===Pn)i[5].setComponents(h+l,d+c,x+g,I+T).normalize();else if(e===Gs)i[5].setComponents(l,c,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Nf.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ta.x=i.normal.x>0?t.max.x:t.min.x,Ta.y=i.normal.y>0?t.max.y:t.min.y,Ta.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new Me,qa=class s{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Gi),n[i].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Gi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Cr=class extends fn{constructor(t=[],e=bi,n,i,r,a,o,l,h,u){super(t,e,n,i,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},us=class extends fn{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends fn{constructor(t,e,n=Zn,i,r,a,o=Ce,l=Ce,h,u=si,f=1){if(u!==si&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,i,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends Mi{constructor(t,e=Zn,n=bi,i,r,a=Ce,o=Ce,l,h=si){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class s extends dn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],c=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function m(M,g,x,v,E,T,I,S,p,b,P){let A=T/p,U=I/b,F=T/2,D=I/2,k=S/2,q=p+1,J=b+1,W=0,Q=0,$=new z;for(let nt=0;nt<J;nt++){let xt=nt*U-D;for(let At=0;At<q;At++){let Gt=At*A-F;$[M]=Gt*v,$[g]=xt*E,$[x]=k,h.push($.x,$.y,$.z),$[M]=0,$[g]=0,$[x]=S>0?1:-1,u.push($.x,$.y,$.z),f.push(At/p),f.push(1-nt/b),W+=1}}for(let nt=0;nt<b;nt++)for(let xt=0;xt<p;xt++){let At=c+xt+q*nt,Gt=c+xt+q*(nt+1),Z=c+(xt+1)+q*(nt+1),ot=c+(xt+1)+q*nt;l.push(At,Gt,ot),l.push(Gt,Z,ot),Q+=6}o.addGroup(d,Q,P),d+=Q,c+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ks=class s extends dn{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],c=[],d=[],m=0,M=[],g=n/2,x=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(d,2));function v(){let T=new z,I=new z,S=0,p=(e-t)/n;for(let b=0;b<=r;b++){let P=[],A=b/r,U=A*(e-t)+t;for(let F=0;F<=i;F++){let D=F/i,k=D*l+o,q=Math.sin(k),J=Math.cos(k);I.x=U*q,I.y=-A*n+g,I.z=U*J,f.push(I.x,I.y,I.z),T.set(q,p,J).normalize(),c.push(T.x,T.y,T.z),d.push(D,1-A),P.push(m++)}M.push(P)}for(let b=0;b<i;b++)for(let P=0;P<r;P++){let A=M[P][b],U=M[P+1][b],F=M[P+1][b+1],D=M[P][b+1];(t>0||P!==0)&&(u.push(A,U,D),S+=3),(e>0||P!==r-1)&&(u.push(U,F,D),S+=3)}h.addGroup(x,S,0),x+=S}function E(T){let I=m,S=new Kt,p=new z,b=0,P=T===!0?t:e,A=T===!0?1:-1;for(let F=1;F<=i;F++)f.push(0,g*A,0),c.push(0,A,0),d.push(.5,.5),m++;let U=m;for(let F=0;F<=i;F++){let k=F/i*l+o,q=Math.cos(k),J=Math.sin(k);p.x=P*J,p.y=g*A,p.z=P*q,f.push(p.x,p.y,p.z),c.push(0,A,0),S.x=q*.5+.5,S.y=J*.5*A+.5,d.push(S.x,S.y),m++}for(let F=0;F<i;F++){let D=I+F,k=U+F;T===!0?u.push(k,k+1,D):u.push(k+1,k,D),b+=3}h.addGroup(x,b,T===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class s extends Ks{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class s extends dn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),h(n),u(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new z,T=new z,I=new z;for(let S=0;S<e.length;S+=3)d(e[S+0],E),d(e[S+1],T),d(e[S+2],I),l(E,T,I,v)}function l(v,E,T,I){let S=I+1,p=[];for(let b=0;b<=S;b++){p[b]=[];let P=v.clone().lerp(T,b/S),A=E.clone().lerp(T,b/S),U=S-b;for(let F=0;F<=U;F++)F===0&&b===S?p[b][F]=P:p[b][F]=P.clone().lerp(A,F/U)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let A=Math.floor(P/2);P%2===0?(c(p[b][A+1]),c(p[b+1][A]),c(p[b][A])):(c(p[b][A+1]),c(p[b+1][A+1]),c(p[b+1][A]))}}function h(v){let E=new z;for(let T=0;T<r.length;T+=3)E.x=r[T+0],E.y=r[T+1],E.z=r[T+2],E.normalize().multiplyScalar(v),r[T+0]=E.x,r[T+1]=E.y,r[T+2]=E.z}function u(){let v=new z;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let T=g(v)/2/Math.PI+.5,I=x(v)/Math.PI+.5;a.push(T,1-I)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let E=a[v+0],T=a[v+2],I=a[v+4],S=Math.max(E,T,I),p=Math.min(E,T,I);S>.9&&p<.1&&(E<.2&&(a[v+0]+=1),T<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function c(v){r.push(v.x,v.y,v.z)}function d(v,E){let T=v*3;E.x=t[T+0],E.y=t[T+1],E.z=t[T+2]}function m(){let v=new z,E=new z,T=new z,I=new z,S=new Kt,p=new Kt,b=new Kt;for(let P=0,A=0;P<r.length;P+=9,A+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),T.set(r[P+6],r[P+7],r[P+8]),S.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),I.copy(v).add(E).add(T).divideScalar(3);let U=g(I);M(S,A+0,v,U),M(p,A+2,E,U),M(b,A+4,T,U)}}function M(v,E,T,I){I<0&&v.x===1&&(a[E]=v.x-1),T.x===0&&T.z===0&&(a[E]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Lr=class s extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var oi=class s extends dn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,u=l+1,f=t/o,c=e/l,d=[],m=[],M=[],g=[];for(let x=0;x<u;x++){let v=x*c-a;for(let E=0;E<h;E++){let T=E*f-r;m.push(T,-v,0),M.push(0,0,1),g.push(E/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let E=v+h*x,T=v+h*(x+1),I=v+1+h*(x+1),S=v+1+h*x;d.push(E,T,S),d.push(T,I,S)}this.setIndex(d),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Dr=class s extends dn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],u=[],f=[],c=new z,d=new z,m=new z;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let x=0;x<=i;x++){let v=x/i*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),h.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),m.subVectors(d,c).normalize(),u.push(m.x,m.y,m.z),f.push(x/i),f.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=i;g++){let x=(i+1)*M+g-1,v=(i+1)*(M-1)+g-1,E=(i+1)*(M-1)+g,T=(i+1)*M+g;l.push(x,v,T),l.push(v,E,T)}this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ms(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(vh(i))i.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(vh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=ms(s[e]);for(let i in n)t[i]=n[i]}return t}function vh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var fu={clone:ms,merge:on},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dn=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Za=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Aa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Hi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Hi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=t,o=2*e-n;break;case Wl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=t,l=2*n-e;break;case Wl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),M=m*m,g=M*m,x=-c*g+2*c*M-c*m,v=(1+c)*g+(-1.5-2*c)*M+(-.5+c)*m+1,E=(-1-d)*g+(1.5+d)*M+.5*m,T=d*g-d*M;for(let I=0;I!==o;++I)r[I]=x*a[u+I]+v*a[h+I]+E*a[l+I]+T*a[f+I];return r}},ja=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(i-e),f=1-u;for(let c=0;c!==o;++c)r[c]=a[h+c]*f+a[l+c]*u;return r}},Qa=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},to=class extends Hi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-e)/(i-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[h+g]*M+a[l+g]*m;return r}let c=o*2,d=t-1;for(let m=0;m!==o;++m){let M=a[h+m],g=a[l+m],x=d*c+m*2,v=f[x],E=f[x+1],T=t*c+m*2,I=u[T],S=u[T+1],p=kf(n,e,v,I,i);r[m]=du(p,M,E,S,g)}return r}};function du(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Bf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function kf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=du(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Bf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Aa(t.settings)&&(n.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new to(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break;case Gl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Aa(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Aa(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&uf(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){Ht("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ia,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(i)l=!0;else{let f=o*n,c=f-n,d=f+n;for(let m=0;m!==n;++m){let M=e[f+m];if(M!==e[c+m]||M!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,c=a*n;for(let d=0;d!==n;++d)e[c+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Aa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function yh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Mh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ga;var Wi=class extends En{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=yr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};eo.prototype.ValueTypeName="color";var no=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="number";var io=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),h=t*o;for(let u=h+o;h!==u;h+=4)Ln.slerpFlat(r,0,a,h-o,a,h,l);return r}},Nr=class extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends En{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=yr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=h.length;f<c;f+=2){let d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new ro,ao=class{constructor(t){this.manager=t!==void 0?t:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Js=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zl=new Me,bh=new z,Sh=new z,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(bh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ea=new z,Ra=new Ln,ei=new z,Fr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ra,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ra,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,Ra,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ra,ei.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Bi=new z,wh=new Kt,Th=new Kt,sn=class extends Fr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Th),e.subVectors(Th,wh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Or=class extends Fr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xl=class extends oo{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Xl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=-90,Bs=1,Qs=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Os,Bs,t,e);i.layers=this.layers,this.add(i);let r=new sn(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new sn(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new sn(Os,Bs,t,e);o.layers=this.layers,this.add(o);let l=new sn(Os,Bs,t,e);l.layers=this.layers,this.add(l);let h=new sn(Os,Bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,c,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},lo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wc="\\[\\]\\.:\\/",zf=new RegExp("["+wc+"]","g"),Tc="[^"+wc+"]",Gf="[^"+wc.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Hf=/(WCOD+)?/.source.replace("WCOD",Gf),Wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),qf=new RegExp("^"+Vf+Hf+Wf+Xf+"$"),$f=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],ql=class{constructor(t,e,n){let i=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zf,"")}static parseTrackName(t){let e=qf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);$f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(i)||Ca.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[i];if(a===void 0){let h=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ql;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);var Ah=new Me,Br=class{constructor(t,e,n=0,i=1/0){this.ray=new Er(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ah.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(t,e=!0,n=[]){return $l(t,this,n,e),n.sort(Eh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)$l(t[i],this,n,e);return n.sort(Eh),n}};function Eh(s,t){return s.distance-t.distance}function $l(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)$l(r[a],t,e,!0)}}var Pc=class Pc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Pc.prototype.isMatrix2=!0;var Yl=Pc;function Ac(s,t,e,n){let i=Yf(n);switch(e){case mc:return s*t;case go:return s*t/i.components*i.byteLength;case xo:return s*t/i.components*i.byteLength;case Yi:return s*t*2/i.components*i.byteLength;case _o:return s*t*2/i.components*i.byteLength;case gc:return s*t*3/i.components*i.byteLength;case Jn:return s*t*4/i.components*i.byteLength;case vo:return s*t*4/i.components*i.byteLength;case Vr:case Hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mo:case So:return Math.max(s,16)*Math.max(t,8)/4;case yo:case bo:return Math.max(s,8)*Math.max(t,8)/2;case wo:case To:case Eo:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ao:case qr:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $o:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $r:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yf(s){switch(s){case bn:case uc:return{byteLength:1,components:1};case nr:case fc:case Kn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Zn:case fo:case mn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function nd(s){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,c=u.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,u){let f=h.array,c=h.updateRanges;if(s.bindBuffer(u,l),c.length===0)s.bufferSubData(u,0,f);else{c.sort(i);let d=0;for(let m=1;m<c.length;m++){let M=c[d],g=c[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++d,c[d]=g)}c.length=d+1;for(let m=0,M=c.length;m<M;m++){let g=c[m];s.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ad=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ed=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Yd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ep=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,np=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,um=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Em=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:xd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Md,color_fragment:bd,color_pars_fragment:Sd,color_pars_vertex:wd,color_vertex:Td,common:Ad,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Rd,displacementmap_vertex:Cd,emissivemap_fragment:Id,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Yd,envmap_vertex:Bd,fog_vertex:kd,fog_pars_vertex:zd,fog_fragment:Gd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:qd,lights_pars_begin:$d,lights_toon_fragment:Zd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Jd,lights_phong_pars_fragment:jd,lights_physical_fragment:Qd,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,lightprobes_pars_fragment:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:fp,metalnessmap_fragment:dp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:xp,morphtarget_pars_vertex:_p,morphtarget_vertex:vp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:Sp,normal_vertex:wp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:kp,shadowmap_vertex:zp,shadowmask_pars_fragment:Gp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:$p,tonemapping_fragment:Yp,tonemapping_pars_fragment:Zp,transmission_fragment:Kp,transmission_pars_fragment:Jp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:cm,distance_vert:hm,distance_frag:um,equirect_vert:fm,equirect_frag:dm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:xm,meshlambert_vert:_m,meshlambert_frag:vm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:bm,meshnormal_frag:Sm,meshphong_vert:wm,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Em,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Im,points_frag:Pm,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},Jr=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Mn(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:fs});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=un),new Qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new ue(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(s,t,e){return new Jr(s,{minFilter:Si,generateMipmaps:t,type:Kn,colorSpace:Mr,depthBuffer:e})}function sr(s,t,e){return new li({name:s,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:pn,blending:fs,depthTest:!1,depthWrite:!1})}function mu(s){return sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gu(s){return sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fm=256,xu=256,Om=512,Nc=class{constructor(t){this._cubeMapGenerator=new tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Jo(6/r),16),Fm),o=Math.min(2*a,xu),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bm());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(f.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===bi||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(i),xu),Om);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bm(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var St={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},di={basic:{uniforms:on([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:on([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:on([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:on([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:on([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:on([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:on([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:on([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:on([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:on([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:on([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:on([St.common,St.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:on([St.lights,St.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};di.physical={uniforms:on([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var jo={r:0,b:0,g:0},km=new Me,Ou=new $t;Ou.set(-1,0,0,0,1,0,0,0,1);function zm(s,t,e,n,i,r){let a=new jt(0),o=i===!0?0:1,l,h,u=null,f=0,c=null,d=new WeakMap,m=null;function M(I){let S=I.isScene===!0?I.background:null;if(S&&S.isTexture){let p=S.mapping;(p===bi||p===$i||p===zr||p===Gr)&&I.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(I):S=t.get(S)}return S}function g(I){let S=I.background,p=d.get(I);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(I,p));let b=I.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Nc(s)),p.renderTarget=m.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(I){let S=!1,p=M(I);p===null?E(a,o):p&&p.isColor&&(E(p,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(I,S){let p=M(S);p&&p.isCubeTexture?(h===void 0&&(h=new ue(new Mn(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ms(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ou),h.material.toneMapped=oe.getTransfer(p.colorSpace)!==ye,(u!==p||f!==p.version||c!==s.toneMapping)&&(h.material.needsUpdate=!0,u=p,f=p.version,c=s.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ue(new oi(2,2),new li({name:"BackgroundMaterial",uniforms:ms(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(p.colorSpace)!==ye,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||c!==s.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,c=s.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function E(I,S){I.getRGB(jo,Sc(s)),e.buffers.color.setClear(jo.r,jo.g,jo.b,S,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(I,S=1){a.set(I),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,E(a,o)},render:x,addToRenderList:v,dispose:T}}function Gm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,a=!1;function o(U,F,D,k,q){let J=!1,W=f(U,k,D,F);r!==W&&(r=W,h(r.object)),J=d(U,k,D,q),J&&m(U,k,D,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(U,F,D,k),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return s.createVertexArray()}function h(U){return s.bindVertexArray(U)}function u(U){return s.deleteVertexArray(U)}function f(U,F,D,k){let q=k.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let W=U.isInstancedMesh===!0?U.id:0,Q=J[W];Q===void 0&&(Q={},J[W]=Q);let $=Q[D.id];$===void 0&&($={},Q[D.id]=$);let nt=$[q];return nt===void 0&&(nt=c(l()),$[q]=nt),nt}function c(U){let F=[],D=[],k=[];for(let q=0;q<e;q++)F[q]=0,D[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:U,attributes:{},index:null}}function d(U,F,D,k){let q=r.attributes,J=F.attributes,W=0,Q=D.getAttributes();for(let $ in Q)if(Q[$].location>=0){let xt=q[$],At=J[$];if(At===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(At=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(At=U.instanceColor)),xt===void 0||xt.attribute!==At||At&&xt.data!==At.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function m(U,F,D,k){let q={},J=F.attributes,W=0,Q=D.getAttributes();for(let $ in Q)if(Q[$].location>=0){let xt=J[$];xt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor));let At={};At.attribute=xt,xt&&xt.data&&(At.data=xt.data),q[$]=At,W++}r.attributes=q,r.attributesNum=W,r.index=k}function M(){let U=r.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function g(U){x(U,0)}function x(U,F){let D=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;D[U]=1,k[U]===0&&(s.enableVertexAttribArray(U),k[U]=1),q[U]!==F&&(s.vertexAttribDivisor(U,F),q[U]=F)}function v(){let U=r.newAttributes,F=r.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==U[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function E(U,F,D,k,q,J,W){W===!0?s.vertexAttribIPointer(U,F,D,q,J):s.vertexAttribPointer(U,F,D,k,q,J)}function T(U,F,D,k){M();let q=k.attributes,J=D.getAttributes(),W=F.defaultAttributeValues;for(let Q in J){let $=J[Q];if($.location>=0){let nt=q[Q];if(nt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let xt=nt.normalized,At=nt.itemSize,Gt=t.get(nt);if(Gt===void 0)continue;let Z=Gt.buffer,ot=Gt.type,dt=Gt.bytesPerElement,wt=ot===s.INT||ot===s.UNSIGNED_INT||nt.gpuType===fo;if(nt.isInterleavedBufferAttribute){let ft=nt.data,Bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,re=nt.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)x($.location+Ut,ft.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)g($.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ut=0;Ut<$.locationSize;Ut++)E($.location+Ut,At/$.locationSize,ot,xt,Bt*dt,(re+At/$.locationSize*Ut)*dt,wt)}else{if(nt.isInstancedBufferAttribute){for(let ft=0;ft<$.locationSize;ft++)x($.location+ft,nt.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ft=0;ft<$.locationSize;ft++)g($.location+ft);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ft=0;ft<$.locationSize;ft++)E($.location+ft,At/$.locationSize,ot,xt,At*dt,At/$.locationSize*ft*dt,wt)}}else if(W!==void 0){let xt=W[Q];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv($.location,xt);break;case 3:s.vertexAttrib3fv($.location,xt);break;case 4:s.vertexAttrib4fv($.location,xt);break;default:s.vertexAttrib1fv($.location,xt)}}}}v()}function I(){P();for(let U in n){let F=n[U];for(let D in F){let k=F[D];for(let q in k){let J=k[q];for(let W in J)u(J[W].object),delete J[W];delete k[q]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let D in F){let k=F[D];for(let q in k){let J=k[q];for(let W in J)u(J[W].object),delete J[W];delete k[q]}}delete n[U.id]}function p(U){for(let F in n){let D=n[F];for(let k in D){let q=D[k];if(q[U.id]===void 0)continue;let J=q[U.id];for(let W in J)u(J[W].object),delete J[W];delete q[U.id]}}}function b(U){for(let F in n){let D=n[F],k=U.isInstancedMesh===!0?U.id:0,q=D[k];if(q!==void 0){for(let J in q){let W=q[J];for(let Q in W)u(W[Q].object),delete W[Q];delete q[J]}delete D[k],Object.keys(D).length===0&&delete n[F]}}}function P(){A(),a=!0,r!==i&&(r=i,h(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function Vm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];e.update(c,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==Jn&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==bn&&p!==mn&&!b&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Xt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:T,maxSamples:I,samples:S}}function Wm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new qn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||n!==0||i;return i=c,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=u(f,c,0)},this.setState=function(f,c,d){let m=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,x=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?u(null):h();else{let v=r?0:n,E=v*4,T=x.clippingState||null;l.value=T,T=u(m,c,E,d);for(let I=0;I!==E;++I)T[I]=e[I];x.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,c,d,m){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let x=d+M*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,T=d;E!==M;++E,T+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var _u=256,Xm=3,qm=20,Bu=256,ku=16,$m=3,Ym=new z,Zm=new jt,nl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Ym}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,c=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Zm));let g=new Qs(n,i,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=d,l.autoClearStencil=m,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_u,Jo(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===$i?this._setSize(t.image.length===0?_u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=el(t,!1,!1),n=Math.log2(t)-Xm;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=Jm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ku);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-$m)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jm());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Km(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jm(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jm(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qm(s){let t=new WeakMap,e=new WeakMap,n=null;function i(c,d=!1){return c==null?null:d?a(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===zr||d===Gr)if(t.has(c)){let m=t.get(c).texture;return o(m,c.mapping)}else{let m=c.image;if(m&&m.height>0){let M=new Jr(m.height);return M.fromEquirectangularTexture(s,c),t.set(c,M),c.addEventListener("dispose",h),o(M.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,m=d===zr||d===Gr,M=d===bi||d===$i;if(m||M){let g=e.get(c),x=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==x)return n===null&&(n=new nl(s)),g=m?n.fromEquirectangular(c,g):n.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{let v=c.image;return m&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new nl(s)),g=m?n.fromEquirectangular(c):n.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",u),g.texture):null}}}return c}function o(c,d){return d===zr?c.mapping=bi:d===Gr&&(c.mapping=$i),c}function l(c){let d=0,m=6;for(let M=0;M<m;M++)c[M]!==void 0&&d++;return d===m}function h(c){let d=c.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(c){let d=c.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function t0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ii("WebGLRenderer: "+n+" extension not supported."),i}}}function e0(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,M){return i[M.id]!==void 0||(M.addEventListener("dispose",o),i[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)t.update(M[g],s.ARRAY_BUFFER)}function f(m){let M=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=M!==null?M.count:g.count-1,E=g.count>=65535?Ys:$s,T=new E(Math.ceil(v/3)*6,1),I=T.array;if(M!==null){let p=M.array;x=M.version;for(let b=0,P=0;b<v;b+=3){let A=p[b+0],U=p[b+1],F=p[b+2];I[P++]=A,I[P++]=U,I[P++]=U,I[P++]=F,I[P++]=F,I[P++]=A}}else{x=g.version;for(let p=0,b=0;p<v;p+=3){let P=p+0,A=p+1,U=p+2;I[b++]=P,I[b++]=A,I[b++]=A,I[b++]=U,I[b++]=U,I[b++]=P}}T.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,T)}function c(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in i){let M=i[m].deref();M!==void 0&&l(M)}}return{get:h,update:u,getWireframeAttribute:c,dispose:d}}function n0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){s.drawElements(n,c,r,f*a),e.update(c,n,1)}function h(f,c,d){d!==0&&(s.drawElementsInstanced(n,c,r,f*a,d),e.update(c,n,d))}function u(f,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,d);let M=0;for(let g=0;g<d;g++)M+=c[g];e.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function i0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function s0(s,t,e){let n=new WeakMap,i=new Te;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==f){let P=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",P)};c!==void 0&&c.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),M===!0&&(E=3);let T=o.attributes.position.count*E,I=1;T>t.maxTextureSize&&(I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*I*4*f),p=new wr(S,T,I,f);p.type=mn,p.needsUpdate=!0;let b=E*4;for(let A=0;A<f;A++){let U=g[A],F=x[A],D=v[A],k=T*I*4*A;for(let q=0;q<U.count;q++){let J=q*b;d===!0&&(i.fromBufferAttribute(U,q),S[k+J+0]=i.x,S[k+J+1]=i.y,S[k+J+2]=i.z,S[k+J+3]=0),m===!0&&(i.fromBufferAttribute(F,q),S[k+J+4]=i.x,S[k+J+5]=i.y,S[k+J+6]=i.z,S[k+J+7]=0),M===!0&&(i.fromBufferAttribute(D,q),S[k+J+8]=i.x,S[k+J+9]=i.y,S[k+J+10]=i.z,S[k+J+11]=D.itemSize===4?i.w:1)}}c={count:f,texture:p,size:new Kt(T,I)},n.set(o,c),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<h.length;M++)d+=h[M];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",c.size)}return{update:r}}function r0(s,t,e,n,i){let r=new WeakMap;function a(h){let u=i.render.frame,f=h.geometry,c=t.get(h,f);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return c}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var a0={[nc]:"LINEAR_TONE_MAPPING",[ic]:"REINHARD_TONE_MAPPING",[sc]:"CINEON_TONE_MAPPING",[rc]:"ACES_FILMIC_TONE_MAPPING",[oc]:"AGX_TONE_MAPPING",[lc]:"NEUTRAL_TONE_MAPPING",[ac]:"CUSTOM_TONE_MAPPING"};function o0(s,t,e,n,i,r){let a=new An(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new dn;u.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Re([0,2,0,0,2,0],2));let f=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new ue(u,f),d=new Or(-1,1,1,-1,0,1),m=null,M=null,g=!1,x,v=null,E=[],T=!1,I=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<E.length;b++){let P=E[b];P.setSize&&P.setSize(S,p)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let p=a.width,b=a.height;E.length>0&&o===null&&(o=new An(p,b,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new An(p,b,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&h===null&&(h=new Mi(p,b),r===!0&&(h.format=ui,h.type=ps)),a.dispose(),a.depthTexture=P?h:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){let U=E[A];U.setSize&&U.setSize(p,b),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(S,p){if(g||S.toneMapping===hi&&E.length===0)return!1;if(v=p,p!==null){let b=p.width,P=p.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return T===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=x,g=!0;let p=performance.now(),b=(p-I)/1e3;I=p;let P=a,A=o;for(let U=0;U<E.length;U++){let F=E[U];F.enabled!==!1&&(F.render(S,A,P,b),F.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(m!==S.outputColorSpace||M!==S.toneMapping){m=S.outputColorSpace,M=S.toneMapping,f.defines={},oe.getTransfer(m)===ye&&(f.defines.SRGB_TRANSFER="");let U=a0[M];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(c,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var zu=new fn,Gu=new Mi(1,1),Vu=new Ir(1),Hu=new wr,Wu=new Xa,Xu=new Cr,vu=[],yu=[],Mu=new Float32Array(16),bu=new Float32Array(9),Su=new Float32Array(4);function rr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=vu[i];if(r===void 0&&(r=new Float32Array(i),vu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function sl(s,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function l0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function h0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function u0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function f0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;Su.set(n),s.uniformMatrix2fv(this.addr,!1,Su),Ge(e,n)}}function d0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;bu.set(n),s.uniformMatrix3fv(this.addr,!1,bu),Ge(e,n)}}function p0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;Mu.set(n),s.uniformMatrix4fv(this.addr,!1,Mu),Ge(e,n)}}function m0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function g0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function x0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function v0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function rl(s){return s.version===0&&(s.compareFunction=vc,s.needsUpdate=!0),s}function S0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=rl(Gu):r=zu,e.setTexture2D(t||r,i)}function w0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wu,i)}function T0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=rl(Vu):r=Xu,e.setTextureCube(t||r,i)}function A0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hu,i)}function E0(s){switch(s){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function R0(s,t){s.uniform1fv(this.addr,t)}function C0(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function I0(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function P0(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function L0(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function D0(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function N0(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function U0(s,t){s.uniform1iv(this.addr,t)}function F0(s,t){s.uniform2iv(this.addr,t)}function O0(s,t){s.uniform3iv(this.addr,t)}function B0(s,t){s.uniform4iv(this.addr,t)}function k0(s,t){s.uniform1uiv(this.addr,t)}function z0(s,t){s.uniform2uiv(this.addr,t)}function G0(s,t){s.uniform3uiv(this.addr,t)}function V0(s,t){s.uniform4uiv(this.addr,t)}function H0(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=rl(Gu):a=zu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function W0(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Wu,r[a])}function X0(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=rl(Vu):a=Xu;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function q0(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function $0(s){switch(s){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return k0;case 36294:return z0;case 36295:return G0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function wu(s,t){s.seq.push(t),s.map[t.id]=t}function Y0(s,t,e){let n=s.name,i=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),a=Lc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){wu(e,h===void 0?new Uc(o,s,t):new Fc(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Oc(o),wu(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y0(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Tu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Z0=37297,K0=0;function J0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Au=new $t;function j0(s){oe._getMatrix(Au,oe.workingColorSpace,s);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case br:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Eu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J0(s.getShaderSource(t),o)}else return r}function Q0(s,t){let e=j0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tg={[nc]:"Linear",[ic]:"Reinhard",[sc]:"Cineon",[rc]:"ACESFilmic",[oc]:"AgX",[lc]:"Neutral",[ac]:"Custom"};function eg(s,t){let e=tg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new z;function ng(){oe.getLuminanceCoefficients(Qo);let s=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function sg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Kr(s){return s!==""}function Ru(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(s){return s.replace(ag,og)}function og(s,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bc(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(s){return s.replace(lg,cg)}function cg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hg={[kr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function ug(s){return hg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fg={[$i]:"ENVMAP_MODE_REFRACTION"};function dg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":fg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pg={[ho]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Kh]:"ENVMAP_BLENDING_ADD"};function mg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":pg[s.combine]||"ENVMAP_BLENDING_NONE"}function gg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ug(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dg(e),f=mg(e),c=ig(e),d=sg(r),m=i.createProgram(),M,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Kr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Kr).join(`
`),g.length>0&&(g+=`
`)):(M=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),g=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ne.tonemapping_pars_fragment:"",e.toneMapping!==hi?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Bc(a),a=Ru(a,e),a=Cu(a,e),o=Bc(o),o=Ru(o,e),o=Cu(o,e),a=Iu(a),o=Iu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,M=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+M+a,E=x+g+o,T=Tu(i,i.VERTEX_SHADER,v),I=Tu(i,i.FRAGMENT_SHADER,E);i.attachShader(m,T),i.attachShader(m,I),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(T)||"",D=i.getShaderInfoLog(I)||"",k=U.trim(),q=F.trim(),J=D.trim(),W=!0,Q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,I);else{let $=Eu(i,T,"vertex"),nt=Eu(i,I,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+$+`
`+nt)}else k!==""?Xt("WebGLProgram: Program Info Log:",k):(q===""||J==="")&&(Q=!1);Q&&(A.diagnostics={runnable:W,programLog:k,vertexShader:{log:q,prefix:M},fragmentShader:{log:J,prefix:g}})}i.deleteShader(T),i.deleteShader(I),p=new ir(i,m),b=rg(i,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,Z0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=I,this}var xg=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=xg++,this.code=t,this.usedTimes=0}};function _g(s){return s===Yi||s===qr||s===$r}function vg(s,t,e,n,i,r){let a=new Ws,o=new kc,l=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,P,A,U,F){let D=A.fog,k=U.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=t.get(p.envMap||q,J),Q=c[p.type],$=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&Xt("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xt=nt!==void 0?nt.length:0,At=0;k.morphAttributes.position!==void 0&&(At=1),k.morphAttributes.normal!==void 0&&(At=2),k.morphAttributes.color!==void 0&&(At=3);let Gt,Z,ot,dt;if(Q){let _t=di[Q];Gt=_t.vertexShader,Z=_t.fragmentShader}else{Gt=p.vertexShader,Z=p.fragmentShader;let _t=o.getVertexShaderStage(p),Jt=o.getFragmentShaderStage(p);o.update(p,_t,Jt),ot=_t.id,dt=Jt.id}let wt=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Bt=U.isInstancedMesh===!0,re=U.isBatchedMesh===!0,Ut=!!p.map,ce=!!p.matcap,me=!!W,Qt=me&&W.isPMREMTexture===!0,Se=!!p.aoMap,de=!!p.lightMap,Le=!!p.bumpMap&&p.wireframe===!1,he=!!p.normalMap,He=!!p.displacementMap,Oe=!!p.emissiveMap,Ye=!!p.metalnessMap,Ze=!!p.roughnessMap,Ke=p.anisotropy>0,B=p.clearcoat>0,_n=p.diffuseRoughness>0,Ae=p.dispersion>0,ie=p.retroreflectivity>0,lt=p.iridescence>0,be=p.sheen>0,Ft=p.transmission>0,It=Ke&&!!p.anisotropyMap,C=B&&!!p.clearcoatMap,y=B&&!!p.clearcoatNormalMap,V=B&&!!p.clearcoatRoughnessMap,st=_n&&!!p.diffuseRoughnessMap,K=lt&&!!p.iridescenceMap,ut=lt&&!!p.iridescenceThicknessMap,ht=be&&!!p.sheenColorMap,tt=be&&!!p.sheenRoughnessMap,et=!!p.specularMap,pt=!!p.specularColorMap,Ct=!!p.specularIntensityMap,L=Ft&&!!p.transmissionMap,j=Ft&&!!p.thicknessMap,rt=!!p.gradientMap,ct=!!p.alphaMap,mt=p.alphaTest>0,Mt=!!p.alphaHash,Vt=!!p.extensions,at=hi;p.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(at=s.toneMapping);let Zt=Qt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Dt={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Gt,fragmentShader:Z,defines:p.defines,customVertexShaderID:ot,customFragmentShaderID:dt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:re,batchingColor:re&&U._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&U.instanceColor!==null,instancingMorph:Bt&&U.morphTexture!==null,outputColorSpace:wt===null?s.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ut,matcap:ce,envMap:me,envMapMode:me&&W.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Zt.length-1:null,envMapSize:Qt?Zt[0].width:null,aoMap:Se,lightMap:de,bumpMap:Le,normalMap:he,displacementMap:He,emissiveMap:Oe,normalMapObjectSpace:he&&p.normalMapType===Qh,normalMapTangentSpace:he&&p.normalMapType===Ko,packedNormalMap:he&&p.normalMapType===Ko&&_g(p.normalMap.format),metalnessMap:Ye,roughnessMap:Ze,anisotropy:Ke,anisotropyMap:It,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:_n,diffuseRoughnessMap:st,dispersion:Ae,retroreflection:ie,iridescence:lt,iridescenceMap:K,iridescenceThicknessMap:ut,sheen:be,sheenColorMap:ht,sheenRoughnessMap:tt,specularMap:et,specularColorMap:pt,specularIntensityMap:Ct,transmission:Ft,transmissionMap:L,thicknessMap:j,gradientMap:rt,opaque:p.transparent===!1&&p.blending===er&&p.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:Mt,combine:p.combine,mapUv:Ut&&d(p.map.channel),aoMapUv:Se&&d(p.aoMap.channel),lightMapUv:de&&d(p.lightMap.channel),bumpMapUv:Le&&d(p.bumpMap.channel),normalMapUv:he&&d(p.normalMap.channel),displacementMapUv:He&&d(p.displacementMap.channel),emissiveMapUv:Oe&&d(p.emissiveMap.channel),metalnessMapUv:Ye&&d(p.metalnessMap.channel),roughnessMapUv:Ze&&d(p.roughnessMap.channel),anisotropyMapUv:It&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(p.sheenRoughnessMap.channel),specularMapUv:et&&d(p.specularMap.channel),specularColorMapUv:pt&&d(p.specularColorMap.channel),specularIntensityMapUv:Ct&&d(p.specularIntensityMap.channel),transmissionMapUv:L&&d(p.transmissionMap.channel),thicknessMapUv:j&&d(p.thicknessMap.channel),alphaMapUv:ct&&d(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||Ke),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Ut||ct),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&he===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Ut&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===ye,decodeVideoTextureEmissive:Oe&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===ye,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ci,flipSided:p.side===pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Vt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&p.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)b.push(P),b.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let b=c[p.type],P;if(b){let A=di[b];P=fu.clone(A.uniforms)}else P=p.uniforms;return P}function E(p,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new gg(s,b,p,i),h.push(P),u.set(b,P)),P}function T(p){if(--p.usedTimes===0){let b=h.indexOf(p);h[b]=h[h.length-1],h.pop(),u.delete(p.cacheKey),p.destroy()}}function I(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:S}}function yg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Du(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function o(c,d,m,M,g,x){let v=s[t];return v===void 0?(v={id:c.id,object:c,geometry:d,material:m,materialVariant:a(c),groupOrder:M,renderOrder:c.renderOrder,z:g,group:x},s[t]=v):(v.id=c.id,v.object=c,v.geometry=d,v.material=m,v.materialVariant=a(c),v.groupOrder=M,v.renderOrder=c.renderOrder,v.z=g,v.group=x),t++,v}function l(c,d,m,M,g,x,v){v.reversedDepth===!0&&(g=-g);let E=o(c,d,m,M,g,x);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):e.push(E)}function h(c,d,m,M,g,x){let v=o(c,d,m,M,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function u(c,d){e.length>1&&e.sort(c||Mg),n.length>1&&n.sort(d||Lu),i.length>1&&i.sort(d||Lu)}function f(){for(let c=t,d=s.length;c<d;c++){let m=s[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:f,sort:u}}function bg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Du,s.set(n,[a])):i>=r.length?(a=new Du,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new jt};break;case"SpotLight":e={position:new z,direction:new z,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function wg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tg=0;function Ag(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Eg(s){let t=new Sg,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new Me,a=new Me;function o(h){let u=0,f=0,c=0,d=0,m=0,M=0,g=0,x=0,v=0,E=0,T=0,I=0,S=0,p=0,b=0,P=0;h.sort(Ag);for(let U=0,F=h.length;U<F;U++){let D=h[U],k=D.color,q=D.intensity,J=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yi?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*q,f+=k.g*q,c+=k.b*q;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,nt=e.get(D);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=W;let xt=$.getViewportCount();for(let At=0;At<xt;At++)n.sunShadowMatrix[M+At]=$.getMatrix(At),n.sunShadowCascade[M+At]=$._cascadeData[At];M+=xt,m++}n.sun[d]=Q,d++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,nt=e.get(D);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.directionalShadow[g]=nt,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=D.shadow.matrix,I++}n.directional[g]=Q,g++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(k).multiplyScalar(q),Q.distance=J,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[v]=Q;let $=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,$.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=$.matrix,D.castShadow){let nt=e.get(D);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.spotShadow[v]=nt,n.spotShadowMap[v]=W,p++}v++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(k).multiplyScalar(q),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=Q,E++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let $=D.shadow,nt=e.get(D);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,nt.shadowCameraNear=$.camera.near,nt.shadowCameraFar=$.camera.far,n.pointShadow[x]=nt,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=D.shadow.matrix,S++}n.point[x]=Q,x++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(q),Q.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[T]=Q,T++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=c;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==T||A.numSunShadows!==m||A.numDirectionalShadows!==I||A.numPointShadows!==S||A.numSpotShadows!==p||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=x,n.hemi.length=T,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=g,A.pointLength=x,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=T,A.numSunShadows=m,A.numDirectionalShadows=I,A.numPointShadows=S,A.numSpotShadows=p,A.numSpotMaps=b,n.version=Tg++)}function l(h,u){let f=0,c=0,d=0,m=0,M=0,g=0,x=u.matrixWorldInverse;for(let v=0,E=h.length;v<E;v++){let T=h[v];if(T.isSunLight){let I=n.sun[f];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(x),f++}else if(T.isDirectionalLight){let I=n.directional[c];I.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(x),c++}else if(T.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(x),m++}else if(T.isRectAreaLight){let I=n.rectArea[M];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(x),d++}else if(T.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Nu(s){let t=new Eg(s),e=[],n=[],i=[];function r(f){u.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Rg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Nu(s),t.set(i,[o])):r>=a.length?(o=new Nu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Pg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Lg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Uu=new Me,Zr=new z,Dc=new z;function Dg(s,t,e){let n=new Gi,i=new Kt,r=new Kt,a=new Te,o=new Za,l=new Ka,h={},u=e.maxTextureSize,f={[qi]:pn,[pn]:qi,[ci]:ci},c=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Cg,fragmentShader:Ig}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ue(m,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let x=this.type;this.render=function(S,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ih&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),F=s.state;F.setBlending(fs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=x!==this.type;D&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=S.length;k<q;k++){let J=S[k],W=J.shadow;if(W===void 0){Xt("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let Q=W.getFrameExtents();i.multiply(Q),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,W.mapSize.y=r.y));let $=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===tr){if(J.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new An(i.x,i.y,{format:Yi,type:Kn,minFilter:un,magFilter:un,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Mi(i.x,i.y,mn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=si,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ce,W.map.depthTexture.magFilter=Ce}else J.isPointLight?(W.map=new Jr(i.x),W.map.depthTexture=new Ir(i.x,Zn)):(W.map=new An(i.x,i.y),W.map.depthTexture=new Mi(i.x,i.y,Zn)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=si,this.type===kr?(W.map.depthTexture.compareFunction=$?_c:xc,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ce,W.map.depthTexture.magFilter=Ce);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,b);let xt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let At=0;At<nt;At++){let Gt=W.getCamera(At);if(J.isPointLight){let Z=W.camera,ot=W.matrix,dt=J.distance||Z.far;dt!==Z.far&&(Z.far=dt,Z.updateProjectionMatrix()),Zr.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Zr),Dc.copy(Z.position),Dc.add(Pg[At]),Z.up.copy(Lg[At]),Z.lookAt(Dc),Z.updateMatrixWorld(),ot.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Uu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Uu,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,At),s.clear();else{At===0&&(s.setRenderTarget(W.map),s.clear());let Z=W.getViewport(At);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=W.getFrustum(At),T(p,b,Gt,J,xt,this.type)}W.isPointLightShadow!==!0&&this.type===tr&&v(W,b),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(P,A,U)};function v(S,p){let b=t.update(M);c.defines.VSM_SAMPLES!==S.blurSamples&&(c.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new An(i.x,i.y,{format:Yi,type:Kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),c.uniforms.shadow_pass.value=S.map.depthTexture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(p,null,b,c,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(p,null,b,d,M,null)}function E(S,p,b,P){let A=null,U=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)A=U;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=A.uuid,D=p.uuid,k=h[F];k===void 0&&(k={},h[F]=k);let q=k[D];q===void 0&&(q=A.clone(),k[D]=q,p.addEventListener("dispose",I)),A=q}if(A.visible=p.visible,A.wireframe=p.wireframe,P===tr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=b}return A}function T(S,p,b,P,A,U){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===tr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=t.update(S),q=S.material;if(Array.isArray(q)){let J=k.groups;for(let W=0,Q=J.length;W<Q;W++){let $=J[W],nt=q[$.materialIndex];if(nt&&nt.visible){let xt=E(S,nt,P,U);S.onBeforeShadow(s,S,p,b,k,xt,$),s.renderBufferDirect(b,null,k,xt,S,$),S.onAfterShadow(s,S,p,b,k,xt,$)}}}else if(q.visible){let J=E(S,q,P,U);S.onBeforeShadow(s,S,p,b,k,J,null),s.renderBufferDirect(b,null,k,J,S,null),S.onAfterShadow(s,S,p,b,k,J,null)}}let D=S.children;for(let k=0,q=D.length;k<q;k++)T(D[k],p,b,P,A,U)}function I(S){S.target.removeEventListener("dispose",I);for(let b in h){let P=h[b],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Ng(s,t){function e(){let L=!1,j=new Te,rt=null,ct=new Te(0,0,0,0);return{setMask:function(mt){rt!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){L=mt},setClear:function(mt,Mt,Vt,at,Zt){Zt===!0&&(mt*=at,Mt*=at,Vt*=at),j.set(mt,Mt,Vt,at),ct.equals(j)===!1&&(s.clearColor(mt,Mt,Vt,at),ct.copy(j))},reset:function(){L=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,rt=null,ct=null,mt=null;return{setReversed:function(Mt){if(j!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let at=mt;mt=null,this.setClear(at)}},getReversed:function(){return j},setTest:function(Mt){Mt?ft(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!L&&(s.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(j&&(Mt=hu[Mt]),ct!==Mt){switch(Mt){case La:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Na:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case Ua:s.depthFunc(s.EQUAL);break;case Fa:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){mt!==Mt&&(mt=Mt,j&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){L=!1,rt=null,ct=null,mt=null,j=!1}}}function i(){let L=!1,j=null,rt=null,ct=null,mt=null,Mt=null,Vt=null,at=null,Zt=null;return{setTest:function(Dt){L||(Dt?ft(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(Dt){j!==Dt&&!L&&(s.stencilMask(Dt),j=Dt)},setFunc:function(Dt,_t,Jt){(rt!==Dt||ct!==_t||mt!==Jt)&&(s.stencilFunc(Dt,_t,Jt),rt=Dt,ct=_t,mt=Jt)},setOp:function(Dt,_t,Jt){(Mt!==Dt||Vt!==_t||at!==Jt)&&(s.stencilOp(Dt,_t,Jt),Mt=Dt,Vt=_t,at=Jt)},setLocked:function(Dt){L=Dt},setClear:function(Dt){Zt!==Dt&&(s.clearStencil(Dt),Zt=Dt)},reset:function(){L=!1,j=null,rt=null,ct=null,mt=null,Mt=null,Vt=null,at=null,Zt=null}}}let r=new e,a=new n,o=new i,l={},h=new WeakMap,u={},f={},c={},d=new WeakMap,m=[],M=null,g=!1,x=null,v=null,E=null,T=null,I=null,S=null,p=null,b=new jt(0,0,0),P=0,A=!1,U=null,F=null,D=null,k=null,q=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),W=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=Q>=2);let nt=null,xt={},At=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),Z=new Te().fromArray(At),ot=new Te().fromArray(Gt);function dt(L,j,rt,ct){let mt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(L,Mt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<rt;Vt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(j+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return Mt}let wt={};wt[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(s.DEPTH_TEST),a.setFunc(zs),he(!1),He(Zl),ft(s.CULL_FACE),de(fs);function ft(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function Bt(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function re(L,j){return L===s.FRAMEBUFFER?c[s.DRAW_FRAMEBUFFER]===j&&c[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),c[s.DRAW_FRAMEBUFFER]=j,c[s.READ_FRAMEBUFFER]=j,!0):c[L]===j?!1:(s.bindFramebuffer(L,j),c[L]=j,!0)}function Ut(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),c[L]||null}function ce(L,j){let rt=m,ct=!1;if(L){rt=d.get(j),rt===void 0&&(rt=[],d.set(j,rt));let mt=L.textures;if(rt.length!==mt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Vt=mt.length;Mt<Vt;Mt++)rt[Mt]=s.COLOR_ATTACHMENT0+Mt;rt.length=mt.length,ct=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ct=!0);ct&&s.drawBuffers(rt)}function me(L){return M!==L?(s.useProgram(L),M=L,!0):!1}let Qt={[ds]:s.FUNC_ADD,[Lh]:s.FUNC_SUBTRACT,[Dh]:s.FUNC_REVERSE_SUBTRACT};Qt[Nh]=s.MIN,Qt[Uh]=s.MAX;let Se={[Fh]:s.ZERO,[Oh]:s.ONE,[Bh]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[Wh]:s.SRC_ALPHA_SATURATE,[Vh]:s.DST_COLOR,[zh]:s.DST_ALPHA,[kh]:s.ONE_MINUS_SRC_COLOR,[ec]:s.ONE_MINUS_SRC_ALPHA,[Hh]:s.ONE_MINUS_DST_COLOR,[Gh]:s.ONE_MINUS_DST_ALPHA,[Xh]:s.CONSTANT_COLOR,[qh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Yh]:s.ONE_MINUS_CONSTANT_ALPHA};function de(L,j,rt,ct,mt,Mt,Vt,at,Zt,Dt){if(L===fs){g===!0&&(Bt(s.BLEND),g=!1);return}if(g===!1&&(ft(s.BLEND),g=!0),L!==Ph){if(L!==x||Dt!==A){if((v!==ds||I!==ds)&&(s.blendEquation(s.FUNC_ADD),v=ds,I=ds),Dt)switch(L){case er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jl:s.blendFunc(s.ONE,s.ONE);break;case jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",L);break}else switch(L){case er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jl:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",L);break}E=null,T=null,S=null,p=null,b.set(0,0,0),P=0,x=L,A=Dt}return}mt=mt||j,Mt=Mt||rt,Vt=Vt||ct,(j!==v||mt!==I)&&(s.blendEquationSeparate(Qt[j],Qt[mt]),v=j,I=mt),(rt!==E||ct!==T||Mt!==S||Vt!==p)&&(s.blendFuncSeparate(Se[rt],Se[ct],Se[Mt],Se[Vt]),E=rt,T=ct,S=Mt,p=Vt),(at.equals(b)===!1||Zt!==P)&&(s.blendColor(at.r,at.g,at.b,Zt),b.copy(at),P=Zt),x=L,A=!1}function Le(L,j){L.side===ci?Bt(s.CULL_FACE):ft(s.CULL_FACE);let rt=L.side===pn;j&&(rt=!rt),he(rt),L.blending===er&&L.transparent===!1?de(fs):de(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function He(L){L!==Rh?(ft(s.CULL_FACE),L!==F&&(L===Zl?s.cullFace(s.BACK):L===Ch?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),F=L}function Oe(L){L!==D&&(W&&s.lineWidth(L),D=L)}function Ye(L,j,rt){L?(ft(s.POLYGON_OFFSET_FILL),(k!==j||q!==rt)&&(k=j,q=rt,a.getReversed()&&(j=-j,rt=-rt),s.polygonOffset(j,rt))):Bt(s.POLYGON_OFFSET_FILL)}function Ze(L){L?ft(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function Ke(L){L===void 0&&(L=s.TEXTURE0+J-1),nt!==L&&(s.activeTexture(L),nt=L)}function B(L,j,rt){rt===void 0&&(nt===null?rt=s.TEXTURE0+J-1:rt=nt);let ct=xt[rt];ct===void 0&&(ct={type:void 0,texture:void 0},xt[rt]=ct),(ct.type!==L||ct.texture!==j)&&(nt!==rt&&(s.activeTexture(rt),nt=rt),s.bindTexture(L,j||wt[L]),ct.type=L,ct.texture=j)}function _n(){let L=xt[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function ie(){try{s.compressedTexImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function lt(){try{s.texSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function be(){try{s.texSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function y(){try{s.texStorage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function V(){try{s.texImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function st(){try{s.texImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function K(L){return f[L]!==void 0?f[L]:s.getParameter(L)}function ut(L,j){f[L]!==j&&(s.pixelStorei(L,j),f[L]=j)}function ht(L){Z.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function tt(L){ot.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function et(L,j){let rt=h.get(j);rt===void 0&&(rt=new WeakMap,h.set(j,rt));let ct=rt.get(L);ct===void 0&&(ct=s.getUniformBlockIndex(j,L.name),s.uniformBlockBinding(j,ct,ct),rt.set(L,ct))}function pt(L,j,rt){let mt=h.get(j).get(L);l[mt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,rt),l[mt]=rt)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},nt=null,xt={},c={},l={},d=new WeakMap,m=[],M=null,g=!1,x=null,v=null,E=null,T=null,I=null,S=null,p=null,b=new jt(0,0,0),P=0,A=!1,U=null,F=null,D=null,k=null,q=null,Z.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Bt,bindFramebuffer:re,getBoundFramebuffer:Ut,drawBuffers:ce,useProgram:me,setBlending:de,setMaterial:Le,setFlipSided:he,setCullFace:He,setLineWidth:Oe,setPolygonOffset:Ye,setScissorTest:Ze,activeTexture:Ke,bindTexture:B,unbindTexture:_n,compressedTexImage2D:Ae,compressedTexImage3D:ie,texImage2D:V,texImage3D:st,pixelStorei:ut,getParameter:K,updateUBOMapping:et,uniformBlockBinding:pt,texStorage2D:C,texStorage3D:y,texSubImage2D:lt,texSubImage3D:be,compressedTexSubImage2D:Ft,compressedTexSubImage3D:It,scissor:ht,viewport:tt,reset:Ct}}function Ug(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,u=new WeakMap,f=new Set,c,d=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,y){return g?new OffscreenCanvas(C,y):Sr("canvas")}function v(C,y,V){let st=1,K=It(C);if((K.width>V||K.height>V)&&(st=V/Math.max(K.width,K.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(st*K.width),ht=Math.floor(st*K.height);c===void 0&&(c=x(ut,ht));let tt=y?x(ut,ht):c;return tt.width=ut,tt.height=ht,tt.getContext("2d").drawImage(C,0,0,ut,ht),Xt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ut+"x"+ht+")."),tt}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function E(C){return C.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function T(C){s.generateMipmap(C)}function I(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,y,V,st,K,ut=!1){if(C!==null){if(s[C]!==void 0)return s[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;st&&(ht=t.get("EXT_texture_norm16"),ht||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===s.RED&&(V===s.FLOAT&&(tt=s.R32F),V===s.HALF_FLOAT&&(tt=s.R16F),V===s.UNSIGNED_BYTE&&(tt=s.R8),V===s.UNSIGNED_SHORT&&ht&&(tt=ht.R16_EXT),V===s.SHORT&&ht&&(tt=ht.R16_SNORM_EXT)),y===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.R8UI),V===s.UNSIGNED_SHORT&&(tt=s.R16UI),V===s.UNSIGNED_INT&&(tt=s.R32UI),V===s.BYTE&&(tt=s.R8I),V===s.SHORT&&(tt=s.R16I),V===s.INT&&(tt=s.R32I)),y===s.RG&&(V===s.FLOAT&&(tt=s.RG32F),V===s.HALF_FLOAT&&(tt=s.RG16F),V===s.UNSIGNED_BYTE&&(tt=s.RG8),V===s.UNSIGNED_SHORT&&ht&&(tt=ht.RG16_EXT),V===s.SHORT&&ht&&(tt=ht.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RG8UI),V===s.UNSIGNED_SHORT&&(tt=s.RG16UI),V===s.UNSIGNED_INT&&(tt=s.RG32UI),V===s.BYTE&&(tt=s.RG8I),V===s.SHORT&&(tt=s.RG16I),V===s.INT&&(tt=s.RG32I)),y===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),V===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),V===s.UNSIGNED_INT&&(tt=s.RGB32UI),V===s.BYTE&&(tt=s.RGB8I),V===s.SHORT&&(tt=s.RGB16I),V===s.INT&&(tt=s.RGB32I)),y===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),V===s.UNSIGNED_INT&&(tt=s.RGBA32UI),V===s.BYTE&&(tt=s.RGBA8I),V===s.SHORT&&(tt=s.RGBA16I),V===s.INT&&(tt=s.RGBA32I)),y===s.RGB&&(V===s.UNSIGNED_SHORT&&ht&&(tt=ht.RGB16_EXT),V===s.SHORT&&ht&&(tt=ht.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),y===s.RGBA){let et=ut?br:oe.getTransfer(K);V===s.FLOAT&&(tt=s.RGBA32F),V===s.HALF_FLOAT&&(tt=s.RGBA16F),V===s.UNSIGNED_BYTE&&(tt=et===ye?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ht&&(tt=ht.RGBA16_EXT),V===s.SHORT&&ht&&(tt=ht.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function p(C,y){let V;return C?y===null||y===Zn||y===ps?V=s.DEPTH24_STENCIL8:y===mn?V=s.DEPTH32F_STENCIL8:y===nr&&(V=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zn||y===ps?V=s.DEPTH_COMPONENT24:y===mn?V=s.DEPTH_COMPONENT32F:y===nr&&(V=s.DEPTH_COMPONENT16),V}function b(C,y){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ce&&C.minFilter!==un?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){let y=new WeakRef(C);n.get(C).__ref=y,m.add(y),M.register(C,y,y)}function A(C){let y=n.get(C).__ref;y!==void 0&&(m.delete(y),M.unregister(y))}function U(C){D(C.target)}function F(C){k(C.target)}function D(C){C.removeEventListener("dispose",U),A(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function k(C){C.removeEventListener("dispose",F),A(C),Q(C)}function q(){for(let C of m){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):D(y))}m.clear(),f.clear()}function J(C){let y=n.get(C);if(y.__webglInit===void 0)return;let V=C.source,st=d.get(V);if(st){let K=st[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(C),Object.keys(st).length===0&&d.delete(V)}n.remove(C)}function W(C){let y=n.get(C);s.deleteTexture(y.__webglTexture);let V=C.source,st=d.get(V);delete st[y.__cacheKey],a.memory.textures--}function Q(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ut=0;ut<y.__webglFramebuffer[K].length;ut++)s.deleteFramebuffer(y.__webglFramebuffer[K][ut]);else s.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)s.deleteFramebuffer(y.__webglFramebuffer[K]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let st=C.textures;for(let K=0,ut=st.length;K<ut;K++){let ht=n.get(st[K]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(st[K])}n.remove(C)}let $=0;function nt(){$=0}function xt(){return $}function At(C){$=C}function Gt(){let C=$;return C>=i.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),$+=1,C}function Z(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function ot(C,y){let V=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let st=C.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+y)}function dt(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){de(V,C,y);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+y)}function wt(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){de(V,C,y);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+y)}function ft(C,y){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Le(V,C,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+y)}let Bt={[ka]:s.REPEAT,[ni]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},re={[Ce]:s.NEAREST,[uo]:s.NEAREST_MIPMAP_NEAREST,[hc]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[Jh]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},Ut={[eu]:s.NEVER,[vc]:s.ALWAYS,[nu]:s.LESS,[xc]:s.LEQUAL,[iu]:s.EQUAL,[_c]:s.GEQUAL,[su]:s.GREATER,[ru]:s.NOTEQUAL};function ce(C,y){let V=y.magFilter,st=y.minFilter;if(y.type===mn&&y.format!==si&&y.format!==ui&&t.has("OES_texture_float_linear")===!1&&((V!==Ce||st!==Ce&&st!==uo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ce,st=st!==Ce&&st!==un&&y.mipmaps.length>0?uo:Ce),s.texParameteri(C,s.TEXTURE_WRAP_S,Bt[y.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Bt[y.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Bt[y.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,re[V]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,re[st]),y.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ce||y.minFilter!==hc&&y.minFilter!==Si||y.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function me(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",U),P(y));let st=y.source,K=d.get(st);K===void 0&&(K={},d.set(st,K));let ut=Z(y);if(ut!==C.__cacheKey){K[ut]===void 0&&(K[ut]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[ut].usedTimes++;let ht=K[C.__cacheKey];ht!==void 0&&(K[C.__cacheKey].usedTimes--,ht.usedTimes===0&&W(y)),C.__cacheKey=ut,C.__webglTexture=K[ut].texture}return V}function Qt(C,y,V){return Math.floor(Math.floor(C/V)/y)}function Se(C,y,V,st){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,V,st,y.data);else{ut.sort((Ct,L)=>Ct.start-L.start);let ht=0;for(let Ct=1;Ct<ut.length;Ct++){let L=ut[ht],j=ut[Ct],rt=L.start+L.count,ct=Qt(j.start,y.width,4),mt=Qt(L.start,y.width,4);j.start<=rt+1&&ct===mt&&Qt(j.start+j.count-1,y.width,4)===ct?L.count=Math.max(L.count,j.start+j.count-L.start):(++ht,ut[ht]=j)}ut.length=ht+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let Ct=0,L=ut.length;Ct<L;Ct++){let j=ut[Ct],rt=Math.floor(j.start/4),ct=Math.ceil(j.count/4),mt=rt%y.width,Mt=Math.floor(rt/y.width),Vt=ct,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,mt,Mt,Vt,at,V,st,y.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function de(C,y,V){let st=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(st=s.TEXTURE_3D);let K=me(C,y),ut=y.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+V);let ht=n.get(ut);if(ut.version!==ht.__version||K===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let at=oe.getPrimaries(oe.workingColorSpace),Zt=y.colorSpace===wi?null:oe.getPrimaries(y.colorSpace),Dt=y.colorSpace===wi||at===Zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let et=v(y.image,!1,i.maxTextureSize);et=Ft(y,et);let pt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),L=S(y.internalFormat,pt,Ct,y.normalized,y.colorSpace,y.isVideoTexture);ce(st,y);let j,rt=y.mipmaps,ct=y.isVideoTexture!==!0,mt=ht.__version===void 0||K===!0,Mt=ut.dataReady,Vt=b(y,et);if(y.isDepthTexture)L=p(y.format===ui,y.type),mt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,L,et.width,et.height,0,pt,Ct,null));else if(y.isDataTexture)if(rt.length>0){ct&&mt&&e.texStorage2D(s.TEXTURE_2D,Vt,L,rt[0].width,rt[0].height);for(let at=0,Zt=rt.length;at<Zt;at++)j=rt[at],ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,pt,Ct,j.data):e.texImage2D(s.TEXTURE_2D,at,L,j.width,j.height,0,pt,Ct,j.data);y.generateMipmaps=!1}else ct?(mt&&e.texStorage2D(s.TEXTURE_2D,Vt,L,et.width,et.height),Mt&&Se(y,et,pt,Ct)):e.texImage2D(s.TEXTURE_2D,0,L,et.width,et.height,0,pt,Ct,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ct&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,L,rt[0].width,rt[0].height,et.depth);for(let at=0,Zt=rt.length;at<Zt;at++)if(j=rt[at],y.format!==Jn)if(pt!==null)if(ct){if(Mt)if(y.layerUpdates.size>0){let Dt=Ac(j.width,j.height,y.format,y.type);for(let _t of y.layerUpdates){let Jt=j.data.subarray(_t*Dt/j.data.BYTES_PER_ELEMENT,(_t+1)*Dt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,_t,j.width,j.height,1,pt,Jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,et.depth,pt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,L,j.width,j.height,et.depth,0,j.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,et.depth,pt,Ct,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,L,j.width,j.height,et.depth,0,pt,Ct,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ct&&mt&&e.texStorage2D(s.TEXTURE_2D,Vt,L,rt[0].width,rt[0].height);for(let at=0,Zt=rt.length;at<Zt;at++)j=rt[at],y.format!==Jn?pt!==null?ct?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,at,L,j.width,j.height,0,j.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,pt,Ct,j.data):e.texImage2D(s.TEXTURE_2D,at,L,j.width,j.height,0,pt,Ct,j.data)}else if(y.isDataArrayTexture)if(ct){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,L,et.width,et.height,et.depth),Mt)if(y.layerUpdates.size>0){let at=Ac(et.width,et.height,y.format,y.type);for(let Zt of y.layerUpdates){let Dt=et.data.subarray(Zt*at/et.data.BYTES_PER_ELEMENT,(Zt+1)*at/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Zt,et.width,et.height,1,pt,Ct,Dt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,Ct,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,pt,Ct,et.data);else if(y.isData3DTexture)ct?(mt&&e.texStorage3D(s.TEXTURE_3D,Vt,L,et.width,et.height,et.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,Ct,et.data)):e.texImage3D(s.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,pt,Ct,et.data);else if(y.isFramebufferTexture){if(mt)if(ct)e.texStorage2D(s.TEXTURE_2D,Vt,L,et.width,et.height);else{let at=et.width,Zt=et.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,L,at,Zt,0,pt,Ct,null),at>>=1,Zt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==at){at.appendChild(et),f.add(y),at.onpaint=Jt=>{let De=Jt.changedElements;for(let ln of f)De.includes(ln.image)&&(ln.needsUpdate=!0)},at.requestPaint();return}let Zt;try{Zt=at.getElementImageDefaultSize(et)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;at.requestPaint();return}let Dt=Math.ceil(Zt.width),_t=Math.ceil(Zt.height);if(Dt===0||_t===0)return;(mt||C.__width!==Dt||C.__height!==_t)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,_t,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Dt,C.__height=_t),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,et,{width:Dt,height:_t}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&mt){let at=It(rt[0]);e.texStorage2D(s.TEXTURE_2D,Vt,L,at.width,at.height)}for(let at=0,Zt=rt.length;at<Zt;at++)j=rt[at],ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,pt,Ct,j):e.texImage2D(s.TEXTURE_2D,at,L,pt,Ct,j);y.generateMipmaps=!1}else if(ct){if(mt){let at=It(et);e.texStorage2D(s.TEXTURE_2D,Vt,L,at.width,at.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Ct,et)}else e.texImage2D(s.TEXTURE_2D,0,L,pt,Ct,et);E(y)&&y.mipmapsAutoUpdate===!0&&T(st),ht.__version=ut.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Le(C,y,V){if(y.image.length!==6)return;let st=me(C,y),K=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);let ut=n.get(K);if(K.version!==ut.__version||st===!0){e.activeTexture(s.TEXTURE0+V);let ht=oe.getPrimaries(oe.workingColorSpace),tt=y.colorSpace===wi?null:oe.getPrimaries(y.colorSpace),et=y.colorSpace===wi||ht===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let pt=y.isCompressedTexture||y.image[0].isCompressedTexture,Ct=y.image[0]&&y.image[0].isDataTexture,L=[];for(let _t=0;_t<6;_t++)!pt&&!Ct?L[_t]=v(y.image[_t],!0,i.maxCubemapSize):L[_t]=Ct?y.image[_t].image:y.image[_t],L[_t]=Ft(y,L[_t]);let j=L[0],rt=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),mt=S(y.internalFormat,rt,ct,y.normalized,y.colorSpace),Mt=y.isVideoTexture!==!0,Vt=ut.__version===void 0||st===!0,at=K.dataReady,Zt=b(y,j);ce(s.TEXTURE_CUBE_MAP,y);let Dt;if(y.isDepthTexture){if(mt=p(y.format===ui,y.type),Vt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let _t=0;_t<6;_t++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,j.width,j.height,0,rt,ct,null)}else if(pt){Mt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,mt,j.width,j.height);for(let _t=0;_t<6;_t++){Dt=L[_t].mipmaps;for(let Jt=0;Jt<Dt.length;Jt++){let De=Dt[Jt];y.format!==Jn?rt!==null?Mt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,De.width,De.height,rt,De.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,mt,De.width,De.height,0,De.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,De.width,De.height,rt,ct,De.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,mt,De.width,De.height,0,rt,ct,De.data)}}}else{if(Dt=y.mipmaps,Mt&&Vt){Dt.length>0&&Zt++;let _t=It(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ct){Mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,L[_t].width,L[_t].height,rt,ct,L[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,L[_t].width,L[_t].height,0,rt,ct,L[_t].data);for(let Jt=0;Jt<Dt.length;Jt++){let ln=Dt[Jt].image[_t].image;Mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,ln.width,ln.height,rt,ct,ln.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,mt,ln.width,ln.height,0,rt,ct,ln.data)}}else{Mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,rt,ct,L[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,rt,ct,L[_t]);for(let Jt=0;Jt<Dt.length;Jt++){let De=Dt[Jt];Mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,rt,ct,De.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,mt,rt,ct,De.image[_t])}}}E(y)&&y.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),ut.__version=K.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function he(C,y,V,st,K,ut){let ht=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),et=S(V.internalFormat,ht,tt,V.normalized,V.colorSpace),pt=n.get(y),Ct=n.get(V);if(Ct.__renderTarget=y,!pt.__hasExternalTextures){let L=Math.max(1,y.width>>ut),j=Math.max(1,y.height>>ut);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,ut,et,L,j,y.depth,0,ht,tt,null):e.texImage2D(K,ut,et,L,j,0,ht,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),lt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,K,Ct.__webglTexture,0,ie(y)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,K,Ct.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function He(C,y,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),y.depthBuffer){let st=y.depthTexture,K=st&&st.isDepthTexture?st.type:null,ut=p(y.stencilBuffer,K),ht=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(y),ut,y.width,y.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(y),ut,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ut,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,C)}else{let st=y.textures;for(let K=0;K<st.length;K++){let ut=st[K],ht=r.convert(ut.format,ut.colorSpace),tt=r.convert(ut.type),et=S(ut.internalFormat,ht,tt,ut.normalized,ut.colorSpace);lt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(y),et,y.width,y.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(y),et,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,et,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(C,y,V){let st=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let ut=st?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||ut.width!==y.width||ut.height!==y.height)&&(ut.width=y.width,ut.height=y.height,y.depthTexture.needsUpdate=!0),st?ft(y.depthTexture,0):ot(y.depthTexture,0);let ht=K.__webglTexture,tt=ie(y),et=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,pt=y.depthTexture.format===ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===si)lt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,et,ht,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,pt,et,ht,0);else if(y.depthTexture.format===ui)lt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,et,ht,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,pt,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(C){let y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),st){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,st.removeEventListener("dispose",K)};st.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=st}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)Oe(y.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Oe(y.__webglFramebuffer[0],C,0):Oe(y.__webglFramebuffer,C,0);else if(V){y.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[st]),y.__webglDepthbuffer[st]===void 0)y.__webglDepthbuffer[st]=s.createRenderbuffer(),He(y.__webglDepthbuffer[st],C,!1);else{let K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),He(y.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(C,y,V){let st=n.get(C);y!==void 0&&he(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ye(C)}function Ke(C){let y=C.texture,V=n.get(C),st=n.get(y);C.addEventListener("dispose",F),P(C);let K=C.textures,ut=C.isWebGLCubeRenderTarget===!0,ht=K.length>1;if(ht||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=y.version,a.memory.textures++),ut){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let et=0;et<y.mipmaps.length;et++)V.__webglFramebuffer[tt][et]=s.createFramebuffer()}else V.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)V.__webglFramebuffer[tt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ht)for(let tt=0,et=K.length;tt<et;tt++){let pt=n.get(K[tt]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<K.length;tt++){let et=K[tt];V.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let pt=r.convert(et.format,et.colorSpace),Ct=r.convert(et.type),L=S(et.internalFormat,pt,Ct,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),j=ie(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),He(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ce(s.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)he(V.__webglFramebuffer[tt][et],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else he(V.__webglFramebuffer[tt],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(y)?T(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let tt=0,et=K.length;tt<et;tt++){let pt=K[tt],Ct=n.get(pt),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,Ct.__webglTexture),ce(L,pt),he(V.__webglFramebuffer,C,pt,s.COLOR_ATTACHMENT0+tt,L,0),E(pt)&&T(L)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,st.__webglTexture),ce(tt,y),y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)he(V.__webglFramebuffer[et],C,y,s.COLOR_ATTACHMENT0,tt,et);else he(V.__webglFramebuffer,C,y,s.COLOR_ATTACHMENT0,tt,0);E(y)?T(tt):y.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ye(C)}function B(C){let y=C.textures;for(let V=0,st=y.length;V<st;V++){let K=y[V];if(E(K)&&K.mipmapsAutoUpdate===!0){let ut=I(C),ht=n.get(K).__webglTexture;e.bindTexture(ut,ht),T(ut),e.unbindTexture()}}}let _n=[];function Ae(C){if(C.samples>0){if(lt(C)===!1){let y=C.textures,V=C.width,st=C.height,K=s.COLOR_BUFFER_BIT,ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(C),tt=y.length>1;if(tt)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let Ct=n.get(y[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,V,st,0,0,V,st,K,s.NEAREST),l===!0&&(_n.length=0,_n.push(s.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&_n.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let Ct=n.get(y[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ie(C){return Math.min(i.maxSamples,C.samples)}function lt(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function be(C){let y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Ft(C,y){let V=C.colorSpace,st=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Mr&&V!==wi&&(oe.getTransfer(V)===ye?(st!==Jn||K!==bn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),y}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Gt,this.resetTextureUnits=nt,this.getTextureUnits=xt,this.setTextureUnits=At,this.setTexture2D=ot,this.setTexture2DArray=dt,this.setTexture3D=wt,this.setTextureCube=ft,this.rebindTextures=Ze,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=lt,this.dispose=q}function Fg(s,t){function e(n,i=wi){let r,a=oe.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===po)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return s.BYTE;if(n===fc)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===fo)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===mc)return s.ALPHA;if(n===gc)return s.RGB;if(n===Jn)return s.RGBA;if(n===si)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===go)return s.RED;if(n===xo)return s.RED_INTEGER;if(n===Yi)return s.RG;if(n===_o)return s.RG_INTEGER;if(n===vo)return s.RGBA_INTEGER;if(n===Vr||n===Hr||n===Wr||n===Xr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===bo||n===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Ao||n===Eo||n===Ro||n===qr||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Yo||n===$r||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new li({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends ri{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,c=null,d=null,m=null,M=typeof XRWebGLBinding<"u",g=new Gc,x={},v=e.getContextAttributes(),E=null,T=null,I=[],S=[],p=new Kt,b=null,P=null,A=new sn;A.viewport=new Te;let U=new sn;U.viewport=new Te;let F=[A,U],D=new lo,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=I[Z];return ot===void 0&&(ot=new Xs,I[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=I[Z];return ot===void 0&&(ot=new Xs,I[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=I[Z];return ot===void 0&&(ot=new Xs,I[Z]=ot),ot.getHandSpace()};function J(Z){let ot=S.indexOf(Z.inputSource);if(ot===-1)return;let dt=I[ot];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,h||a),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<I.length;Z++){let ot=S[Z];ot!==null&&(S[Z]=null,I[Z].disconnect(ot))}k=null,q=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(E),d=null,c=null,f=null,i=null,T=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,wt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=v.stencil?ui:si,wt=v.stencil?ps:Zn);let Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(Bt),i.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),T=new An(c.textureWidth,c.textureHeight,{format:Jn,type:bn,depthTexture:new Mi(c.textureWidth,c.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new An(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let ot=0;ot<Z.removed.length;ot++){let dt=Z.removed[ot],wt=S.indexOf(dt);wt>=0&&(S[wt]=null,I[wt].disconnect(dt))}for(let ot=0;ot<Z.added.length;ot++){let dt=Z.added[ot],wt=S.indexOf(dt);if(wt===-1){for(let Bt=0;Bt<I.length;Bt++)if(Bt>=S.length){S.push(dt),wt=Bt;break}else if(S[Bt]===null){S[Bt]=dt,wt=Bt;break}if(wt===-1)break}let ft=I[wt];ft&&ft.connect(dt)}}function $(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ot=Z.near,dt=Z.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),D.near=U.near=A.near=ot,D.far=U.far=A.far=dt,(k!==D.near||q!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,q=D.far),D.layers.mask=Z.layers.mask|6,A.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let wt=Z.parent,ft=D.cameras;$(D,wt);for(let Bt=0;Bt<ft.length;Bt++)$(ft[Bt],wt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),nt(Z,D,wt)};function nt(Z,ot,dt){dt===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Va*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return x[Z]};let xt=null;function At(Z,ot){if(u=ot.getViewerPose(h||a),m=ot,u!==null){let dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let wt=!1;dt.length!==D.cameras.length&&(D.cameras.length=0,wt=!0);for(let Ut=0;Ut<dt.length;Ut++){let ce=dt[Ut],me=null;if(d!==null)me=d.getViewport(ce);else{let Se=f.getViewSubImage(c,ce);me=Se.viewport,Ut===0&&(t.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(T))}let Qt=F[Ut];Qt===void 0&&(Qt=new sn,Qt.layers.enable(Ut),Qt.viewport=new Te,F[Ut]=Qt),Qt.matrix.fromArray(ce.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ce.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(me.x,me.y,me.width,me.height),Ut===0&&(D.matrix.copy(Qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),wt===!0&&D.cameras.push(Qt)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ut=f.getDepthInformation(dt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,i.renderState)}if(ft&&ft.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<dt.length;Ut++){let ce=dt[Ut].camera;if(ce){let me=x[ce];me||(me=new Pr,x[ce]=me);let Qt=f.getCameraImage(ce);me.sourceTexture=Qt}}}}for(let dt=0;dt<I.length;dt++){let wt=S[dt],ft=I[dt];wt!==null&&ft!==void 0&&ft.update(wt,ot,h||a)}xt&&xt(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Gt=new Fu;Gt.setAnimationLoop(At),this.setAnimationLoop=function(Z){xt=Z},this.dispose=function(){}}},kg=new Me,qu=new $t;qu.set(-1,0,0,0,1,0,0,0,1);function zg(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Sc(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,v,E,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),c(g,x),x.isMeshPhysicalMaterial&&d(g,x,T)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),M(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,E):x.isSpriteMaterial?h(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===pn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===pn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,T=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qu),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function c(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===pn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function M(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gg(s,t,e,n){let i={},r={};function a(v,E){let T=E.program;n.uniformBlockBinding(v,T,i[v.id])}function o(v,E){let T=i[v.id];T===void 0&&(m(v),T=l(v),i[v.id]=T,v.addEventListener("dispose",g));let I=E.program;n.updateUBOMapping(v,I);let S=t.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function l(v){let E=s.createBuffer(),T=v.__size,I=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,T,I),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function h(v){let E=i[v.id],T=v.uniforms,I=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let S=0,p=T.length;S<p;S++){let b=T[S];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)u(b[P],S,P,I);else u(b,S,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,E,T,I){if(c(v,E,T,I)===!0){let S=v.__offset,p=v.value;if(Array.isArray(p)){let b=0;for(let P=0;P<p.length;P++){let A=p[P],U=M(A,!0);f(A,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function f(v,E,T){typeof v=="number"||typeof v=="boolean"?E[T]=v:v.isMatrix3?(E[T]=v.elements[0],E[T+1]=v.elements[1],E[T+2]=v.elements[2],E[T+3]=0,E[T+4]=v.elements[3],E[T+5]=v.elements[4],E[T+6]=v.elements[5],E[T+7]=0,E[T+8]=v.elements[6],E[T+9]=v.elements[7],E[T+10]=v.elements[8],E[T+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-T),T):v.toArray(E,T)}function c(v,E,T,I){let S=v.value,p=E+"_"+T;if(Array.isArray(S)){I[p]===void 0&&(I[p]=[]);let b=I[p],P=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(P=!0);return P}return d(S,I,p)}function d(v,E,T){if(E[T]===void 0)return typeof v=="number"||typeof v=="boolean"?E[T]=v:ArrayBuffer.isView(v)?E[T]=v.slice():E[T]=v.clone(),!0;{let I=E[T];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return E[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function m(v){let E=v.uniforms,T=0,I=16;for(let p=0,b=E.length;p<b;p++){let P=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,U=P.length;A<U;A++){let F=P[A],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(E[p])||Array.isArray(F.value),q=T;for(let W=0,Q=D.length;W<Q;W++){let $=D[W],nt=M($,k),xt=T%I,At=xt%nt.boundary,Gt=xt+At;T+=At,Gt!==0&&I-Gt<nt.storage&&(T+=I-Gt),W===0&&(q=T),T+=nt.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((T-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let S=T%I;return S>0&&(T+=I-S),v.__size=T,v.__cache={},this}function M(v,E){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=16,T.storage=48):v.isMatrix4?(T.boundary=16,T.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(v){let E=v.target;E.removeEventListener("dispose",g),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var Vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Hg(){return fi===null&&(fi=new Rr(Vg,16,16,Yi,Kn),fi.name="DFG_LUT",fi.minFilter=un,fi.magFilter=un,fi.wrapS=ni,fi.wrapT=ni,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var il=class{constructor(t={}){let{canvas:e=ou(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=d,g=new Set([vo,_o,xo]),x=new Set([bn,Zn,nr,ps,po,mo]),v=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,S=null,p=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,F=null,D=null,k=null,q=null;this._outputColorSpace=qe;let J=0,W=0,Q=null,$=-1,nt=null,xt=new Te,At=new Te,Gt=null,Z=new jt(0),ot=0,dt=e.width,wt=e.height,ft=1,Bt=null,re=null,Ut=new Te(0,0,dt,wt),ce=new Te(0,0,dt,wt),me=!1,Qt=new Gi,Se=new qa,de=!1,Le=!1,he=new Me,He=new z,Oe=new Te,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Ke(){return Q===null?ft:1}let B=n;function _n(w,O){return e.getContext(w,O)}let Ae,ie,lt,be,Ft,It,C,y,V,st,K,ut,ht,tt,et,pt,Ct,L,j,rt,ct,mt,Mt;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),B===null){let O="webgl2";if(B=_n(O,w),B===null)throw _n(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ht("WebGLRenderer: "+w.message),w}function Vt(){Ae=new t0(B),Ae.init(),ct=new Fg(B,Ae),ie=new Hm(B,Ae,t,ct),lt=new Ng(B,Ae),ie.reversedDepthBuffer&&c&&lt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),k=B.createFramebuffer(),q=B.createFramebuffer(),be=new i0(B),Ft=new yg,It=new Ug(B,Ae,lt,Ft,ie,ct,be),C=new Qm(A),y=new nd(B),mt=new Gm(B,y),V=new e0(B,y,be,mt),st=new r0(B,V,y,mt,be),L=new s0(B,ie,It),et=new Wm(Ft),K=new vg(A,C,Ae,ie,mt,et),ut=new zg(A,Ft),ht=new bg,tt=new Rg(Ae),Ct=new zm(A,C,lt,st,m,l),pt=new Dg(A,st,ie),Mt=new Gg(B,be,ie,lt),j=new Vm(B,Ae,be),rt=new n0(B,Ae,be),be.programs=K.programs,A.capabilities=ie,A.extensions=Ae,A.properties=Ft,A.renderLists=ht,A.shadowMap=pt,A.state=lt,A.info=be}M!==bn&&(P=new o0(M,e.width,e.height,o,i,r));let at=new Vc(A,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(w){w===void 0||w===ft||(ft=w,this.setSize(dt,wt,!1))},this.getSize=function(w){return w.set(dt,wt)},this.setSize=function(w,O,Y=!0){if(at.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=w,wt=O,e.width=Math.floor(w*ft),e.height=Math.floor(O*ft),Y===!0&&(e.style.width=w+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(dt*ft,wt*ft).floor()},this.setDrawingBufferSize=function(w,O,Y){dt=w,wt=O,ft=Y,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(M===bn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(xt)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,O,Y,H){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,O,Y,H),lt.viewport(xt.copy(Ut).multiplyScalar(Ke()).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,O,Y,H){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,O,Y,H),lt.scissor(At.copy(ce).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(w){lt.setScissorTest(me=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Y=!0){let H=0;if(w){let X=!1;if(Q!==null){let vt=Q.texture.format;X=g.has(vt)}if(X){let vt=Q.texture.type,Pt=x.has(vt),yt=Ct.getClearColor(),Tt=Ct.getClearAlpha(),kt=yt.r,Wt=yt.g,ae=yt.b;Pt?(v[0]=kt,v[1]=Wt,v[2]=ae,v[3]=Tt,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=kt,E[1]=Wt,E[2]=ae,E[3]=Tt,B.clearBufferiv(B.COLOR,0,E))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),Ct.dispose(),ht.dispose(),tt.dispose(),It.dispose(),Ft.dispose(),C.dispose(),st.dispose(),V.dispose(),mt.dispose(),Mt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",vs),at.removeEventListener("sessionend",lr),_.stop()};function Zt(w){w.preventDefault(),Mc("WebGLRenderer: Context Lost."),U=!0}function Dt(){Mc("WebGLRenderer: Context Restored."),U=!1;let w=be.autoReset,O=pt.enabled,Y=pt.autoUpdate,H=pt.needsUpdate,X=pt.type;Vt(),be.autoReset=w,pt.enabled=O,pt.autoUpdate=Y,pt.needsUpdate=H,pt.type=X}function _t(w){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Jt(w){let O=w.target;O.removeEventListener("dispose",Jt),De(O)}function De(w){ln(w),Ft.remove(w)}function ln(w){let O=Ft.get(w).programs;O!==void 0&&(O.forEach(function(Y){K.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,H,X,vt){O===null&&(O=Ye);let Pt=X.isMesh&&X.matrixWorld.determinantAffine()<0,yt=ge(w,O,Y,H,X);lt.setMaterial(H,Pt);let Tt=Y.index,kt=1;if(H.wireframe===!0){if(Tt=V.getWireframeAttribute(Y),Tt===void 0)return;kt=2}let Wt=Y.drawRange,ae=Y.attributes.position,Nt=Wt.start*kt,se=(Wt.start+Wt.count)*kt;vt!==null&&(Nt=Math.max(Nt,vt.start*kt),se=Math.min(se,(vt.start+vt.count)*kt)),Tt!==null?(Nt=Math.max(Nt,0),se=Math.min(se,Tt.count)):ae!=null&&(Nt=Math.max(Nt,0),se=Math.min(se,ae.count));let Ne=se-Nt;if(Ne<0||Ne===1/0)return;mt.setup(X,H,yt,Y,Tt);let Ee,we=j;if(Tt!==null&&(Ee=y.get(Tt),we=rt,we.setIndex(Ee)),X.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*Ke()),we.setMode(B.LINES)):we.setMode(B.TRIANGLES);else if(X.isLine){let Je=H.linewidth;Je===void 0&&(Je=1),lt.setLineWidth(Je*Ke()),X.isLineSegments?we.setMode(B.LINES):X.isLineLoop?we.setMode(B.LINE_LOOP):we.setMode(B.LINE_STRIP)}else X.isPoints?we.setMode(B.POINTS):X.isSprite&&we.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Je=X._multiDrawStarts,Lt=X._multiDrawCounts,cn=X._multiDrawCount,xe=Tt?y.get(Tt).bytesPerElement:1,ji=Ft.get(H).currentProgram.getUniforms();for(let je=0;je<cn;je++)ji.setValue(B,"_gl_DrawID",je),we.render(Je[je]/xe,Lt[je])}else if(X.isInstancedMesh)we.renderInstances(Nt,Ne,X.count);else if(Y.isInstancedBufferGeometry){let Je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,Je);we.renderInstances(Nt,Ne,Lt)}else we.render(Nt,Ne)};function _s(w,O,Y,H){F!==null&&w.isNodeMaterial&&F.setObject(H,w),de===!0&&et.setState(w,Y,!1),w.transparent===!0&&w.side===ci&&w.forceSinglePass===!1?(w.side=pn,w.needsUpdate=!0,Rt(w,O,H),w.side=qi,w.needsUpdate=!0,Rt(w,O,H),w.side=ci):Rt(w,O,H)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),F!==null&&F.renderStart(w,O,Y),S=tt.get(Y),S.init(O),b.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Le=this.localClippingEnabled,de=et.init(this.clippingPlanes,Le),de===!0&&et.setGlobalState(this.clippingPlanes,O),F!==null&&pt.render(S.state.shadowsArray,Y,O);let H=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){let yt=vt[Pt];_s(yt,Y,O,X),H.add(yt)}else _s(vt,Y,O,X),H.add(vt)}),S=b.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(w,O,Y=null){let H=this.compile(w,O,Y);return new Promise(X=>{function vt(){if(H.forEach(function(Pt){let Tt=Ft.get(Pt).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(Pt)}),H.size===0){X(w);return}setTimeout(vt,10)}Ae.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ki=null;function Qr(w){Ki&&Ki(w)}function vs(){_.stop()}function lr(){_.start()}let _=new Fu;_.setAnimationLoop(Qr),typeof self<"u"&&_.setContext(self),this.setAnimationLoop=function(w){Ki=w,at.setAnimationLoop(w),w===null?_.stop():_.start()},at.addEventListener("sessionstart",vs),at.addEventListener("sessionend",lr),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(w,O);let Y=at.enabled===!0&&at.isPresenting===!0,H=P!==null&&(Q===null||Y)&&P.begin(A,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,Q),S=tt.get(w,b.length),S.init(O),S.state.textureUnits=It.getTextureUnits(),b.push(S),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Se.setFromArrayCamera(O):Qt.setFromProjectionMatrix(he,Pn,O.reversedDepth),Le=this.localClippingEnabled,de=et.init(this.clippingPlanes,Le),I=ht.get(w,p.length),I.init(),p.push(I),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&R(Pt,O,-1/0,A.sortObjects)}R(w,O,0,A.sortObjects),I.finish(),F!==null&&F.updateLights(S.state.lightsArray),A.sortObjects===!0&&I.sort(Bt,re),Ze=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ze&&Ct.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),de===!0&&et.beginShadows();let X=S.state.shadowsArray;if(pt.render(X,w,O),de===!0&&et.endShadows(),(H&&P.hasRenderPass())===!1){let Pt=I.opaque,yt=I.transmissive;if(S.setupLights(),O.isArrayCamera){let Tt=O.cameras;if(yt.length>0)for(let kt=0,Wt=Tt.length;kt<Wt;kt++){let ae=Tt[kt];G(Pt,yt,w,ae)}Ze&&Ct.render(w);for(let kt=0,Wt=Tt.length;kt<Wt;kt++){let ae=Tt[kt];N(I,w,ae,ae.viewport)}}else yt.length>0&&G(Pt,yt,w,O),Ze&&Ct.render(w),N(I,w,O)}Q!==null&&W===0&&(It.updateMultisampleRenderTarget(Q),It.updateRenderTargetMipmap(Q)),H&&P.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),mt.resetDefaultState(),$=-1,nt=null,b.pop(),b.length>0?(S=b[b.length-1],It.setTextureUnits(S.state.textureUnits),de===!0&&et.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?I=p[p.length-1]:I=null,F!==null&&F.renderEnd()};function R(w,O,Y,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Pt=O.isArrayCamera?Se:Qt;if(!w.frustumCulled||w.intersectsFrustum(Pt)){H&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);let yt=st.update(w),Tt=w.material;Tt.visible&&I.push(w,yt,Tt,Y,Oe.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Pt=O.isArrayCamera?Se:Qt;if(!w.frustumCulled||w.intersectsFrustum(Pt)){let yt=st.update(w),Tt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Oe.copy(yt.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(Tt)){let kt=yt.groups;for(let Wt=0,ae=kt.length;Wt<ae;Wt++){let Nt=kt[Wt],se=Tt[Nt.materialIndex];se&&se.visible&&I.push(w,yt,se,Y,Oe.z,Nt,O)}}else Tt.visible&&I.push(w,yt,Tt,Y,Oe.z,null,O)}}}let vt=w.children;for(let Pt=0,yt=vt.length;Pt<yt;Pt++)R(vt[Pt],O,Y,H)}function N(w,O,Y,H){let{opaque:X,transmissive:vt,transparent:Pt}=w;S.setupLightsView(Y),de===!0&&et.setGlobalState(A.clippingPlanes,Y),H&&lt.viewport(xt.copy(H)),X.length>0&&it(X,O,Y),vt.length>0&&it(vt,O,Y),Pt.length>0&&it(Pt,O,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function G(w,O,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Nt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new An(1,1,{generateMipmaps:!0,type:Nt?Kn:bn,minFilter:Si,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let vt=S.state.transmissionRenderTarget[H.id],Pt=H.viewport||xt;vt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(Z),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),Ze&&Ct.render(Y);let Wt=A.toneMapping;A.toneMapping=hi;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),de===!0&&et.setGlobalState(A.clippingPlanes,H),it(w,Y,H),It.updateMultisampleRenderTarget(vt),It.updateRenderTargetMipmap(vt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let se=0,Ne=O.length;se<Ne;se++){let Ee=O[se],{object:we,geometry:Je,material:Lt,group:cn}=Ee;if(Lt.side===ci&&we.layers.test(H.layers)){let xe=Lt.side;Lt.side=pn,Lt.needsUpdate=!0,bt(we,Y,H,Je,Lt,cn),Lt.side=xe,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(It.updateMultisampleRenderTarget(vt),It.updateRenderTargetMipmap(vt))}A.setRenderTarget(yt,Tt,kt),A.setClearColor(Z,ot),ae!==void 0&&(H.viewport=ae),A.toneMapping=Wt}function it(w,O,Y){let H=O.isScene===!0?O.overrideMaterial:null;for(let X=0,vt=w.length;X<vt;X++){let Pt=w[X],{object:yt,geometry:Tt,group:kt}=Pt,Wt=Pt.material;Wt.allowOverride===!0&&H!==null&&(Wt=H),yt.layers.test(Y.layers)&&bt(yt,O,Y,Tt,Wt,kt)}}function bt(w,O,Y,H,X,vt){F!==null&&X.isNodeMaterial&&F.setObject(w,X),w.onBeforeRender(A,O,Y,H,X,vt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(A,O,Y,H,w,vt),X.transparent===!0&&X.side===ci&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,A.renderBufferDirect(Y,O,H,X,w,vt),X.side=qi,X.needsUpdate=!0,A.renderBufferDirect(Y,O,H,X,w,vt),X.side=ci):A.renderBufferDirect(Y,O,H,X,w,vt),w.onAfterRender(A,O,Y,H,X,vt)}function gt(w){let O=0;for(let Y of w)Y.texture!==null&&O++;return O}function Rt(w,O,Y){O.isScene!==!0&&(O=Ye);let H=Ft.get(w),X=S.state.lights,vt=S.state.shadowsArray,Pt=X.state.version,yt=K.getParameters(w,X.state,vt,O,Y,S.state.lightProbeGridArray),Tt=K.getProgramCacheKey(yt),kt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=C.get(w.envMap||H.environment,Wt),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Jt),kt=new Map,H.programs=kt,H.programVariants=new Map);let ae=kt.get(Tt);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===Pt)return qt(w,yt),ae}else yt.uniforms=K.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,Y,yt),w.onBeforeCompile(yt,A),ae=K.acquireProgram(yt,Tt),kt.set(Tt,ae),H.uniforms=yt.uniforms;let Nt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=et.uniform),qt(w,yt),H.needsLights=Ji(w),H.lightsStateVersion=Pt,H.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.sunLights.value=X.state.sun,Nt.sunLightShadows.value=X.state.sunShadow,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.sunShadowMatrix.value=X.state.sunShadowMatrix,Nt.sunShadowCascade.value=X.state.sunShadowCascade,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=gt(S.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function Ot(w,O,Y,H,X){let vt=Ft.get(w),Pt=vt.currentProgram.id+","+H+","+X,yt=vt.programVariants.get(Pt);return yt===void 0?(yt=Rt(w,O,Y),vt.programVariants.set(Pt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=X),yt}function zt(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function qt(w,O){let Y=Ft.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function ge(w,O,Y,H,X){O.isScene!==!0&&(O=Ye),It.resetTextureUnits();let vt=O.fog,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,yt=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:oe.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,kt=C.get(H.envMap||Pt,Tt),Wt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Ne=!!Y.morphAttributes.color,Ee=hi;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Je=we!==void 0?we.length:0,Lt=Ft.get(H),cn=S.state.lights;if(de===!0&&(Le===!0||w!==nt)){let Ie=w===nt&&H.id===$;et.setState(H,w,Ie)}let xe=!1,ji=!1;H.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==cn.state.version||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==kt||H.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==et.numPlanes||Lt.numIntersection!==et.numIntersection)||Lt.vertexAlphas!==Wt||Lt.vertexTangents!==ae||Lt.morphTargets!==Nt||Lt.morphNormals!==se||Lt.morphColors!==Ne||Lt.morphTargetsCount!==Je||Lt.numLightProbeGrids!==gt(S.state.lightProbeGridArray)?xe=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==Ee)&&(ji=!0):(xe=!0,Lt.__version=H.version);let je=Lt.currentProgram;(xe===!0||ji===!0)&&(je=ji===!0?Ot(H,O,X,yt,Ee):Rt(H,O,X),F&&H.isNodeMaterial&&F.onUpdateProgram(H,je,Lt));let ta=!1,Ii=!1,Qi=!1,fe=je.getUniforms(),We=Lt.uniforms;if(lt.useProgram(je.program)&&(ta=!0,Ii=!0,Qi=!0),H.id!==$&&($=H.id,Ii=!0),ta||nt!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(B,"projectionMatrix",w.projectionMatrix),fe.setValue(B,"viewMatrix",w.matrixWorldInverse);let Be=fe.map.cameraPosition;Be!==void 0&&Be.setValue(B,He.setFromMatrixPosition(w.matrixWorld)),ie.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),nt!==w&&(nt=w,Ii=!0,Qi=!0)}if(Lt.needsLights&&(cn.state.sunShadowMap.length>0&&fe.setValue(B,"sunShadowMap",cn.state.sunShadowMap,It),cn.state.directionalShadowMap.length>0&&fe.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,It),cn.state.spotShadowMap.length>0&&fe.setValue(B,"spotShadowMap",cn.state.spotShadowMap,It),cn.state.pointShadowMap.length>0&&fe.setValue(B,"pointShadowMap",cn.state.pointShadowMap,It)),X.isSkinnedMesh){fe.setOptional(B,X,"bindMatrix"),fe.setOptional(B,X,"bindMatrixInverse");let Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),fe.setValue(B,"boneTexture",Ie.boneTexture,It))}X.isBatchedMesh&&(fe.setOptional(B,X,"batchingTexture"),fe.setValue(B,"batchingTexture",X._matricesTexture,It),fe.setOptional(B,X,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",X._indirectTexture,It),fe.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",X._colorsTexture,It));let Fn=Y.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&L.update(X,Y,je),(Ii||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,fe.setValue(B,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(We.envMapIntensity.value=O.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Hg()),Ii){if(fe.setValue(B,"toneMappingExposure",A.toneMappingExposure),Lt.needsLights&&Ue(We,Qi),vt&&H.fog===!0&&ut.refreshFogUniforms(We,vt),ut.refreshMaterialUniforms(We,H,ft,wt,S.state.transmissionRenderTarget[w.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ie=T,Be=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(Ie.textures[Be]=Qn.texture,Ie.min[Be]=Qn.boundingBox.min,Ie.max[Be]=Qn.boundingBox.max,Ie.resolution[Be]=Qn.resolution,Ie.intensity[Be]=Qn.intensity,Be++);for(let Qn in Ie)Ie[Qn].length=Be;We.probesSH.value=Ie.textures,We.probesMin.value=Ie.min,We.probesMax.value=Ie.max,We.probesResolution.value=Ie.resolution,We.probesIntensity.value=Ie.intensity}ir.upload(B,zt(Lt),We,It)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ir.upload(B,zt(Lt),We,It),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(B,"center",X.center),fe.setValue(B,"modelViewMatrix",X.modelViewMatrix),fe.setValue(B,"normalMatrix",X.normalMatrix),fe.setValue(B,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let Be=0,Qn=Ie.length;Be<Qn;Be++){let $c=Ie[Be];Mt.update($c,je),Mt.bind($c,je)}}return je}function Ue(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Ji(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,O,Y){let H=Ft.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(w.texture).__webglTexture=O,Ft.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Y=Ft.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){Q=w,J=O,W=Y;let H=null,X=!1,vt=!1;if(w){let yt=Ft.get(w);if(yt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),xt.copy(w.viewport),At.copy(w.scissor),Gt=w.scissorTest,lt.viewport(xt),lt.scissor(At),lt.setScissorTest(Gt),$=-1;return}else if(yt.__webglFramebuffer===void 0)It.setupRenderTarget(w);else if(yt.__hasExternalTextures)It.rebindTextures(w,Ft.get(w.texture).__webglTexture,Ft.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Wt=w.depthTexture;if(yt.__boundDepthTexture!==Wt){if(Wt!==null&&Ft.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let kt=Ft.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?H=kt[O][Y]:H=kt[O],X=!0):w.samples>0&&It.useMultisampledRTT(w)===!1?H=Ft.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?H=kt[Y]:H=kt,xt.copy(w.viewport),At.copy(w.scissor),Gt=w.scissorTest}else xt.copy(Ut).multiplyScalar(ft).round(),At.copy(ce).multiplyScalar(ft).round(),Gt=me;if(Y!==0&&(H=D),lt.bindFramebuffer(B.FRAMEBUFFER,H)&&lt.drawBuffers(w,H),lt.viewport(xt),lt.scissor(At),lt.setScissorTest(Gt),X){let yt=Ft.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,Y)}else if(vt){let yt=O;for(let Tt=0;Tt<w.textures.length;Tt++){let kt=Ft.get(w.textures[Tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Tt,kt.__webglTexture,Y,yt)}}else if(w!==null&&Y!==0){let yt=Ft.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,Y)}$=-1};function qc(w){let O=Ft.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=ie.textureFormatReadable(w.format),O.__typeReadable=ie.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Y,H,X,vt,Pt,yt=0){if(!(w&&w.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let kt=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Tt);try{let Wt=w.textures[yt],ae=Wt.format,Nt=Wt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let se=qc(Wt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&Y>=0&&Y<=w.height-X&&B.readPixels(O,Y,H,X,ct.convert(ae),ct.convert(Nt),vt)}finally{lt.bindFramebuffer(B.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,H,X,vt,Pt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(O>=0&&O<=w.width-H&&Y>=0&&Y<=w.height-X){let kt=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Tt);let Wt=w.textures[yt],ae=Wt.format,Nt=Wt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let se=qc(Wt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(O,Y,H,X,ct.convert(ae),ct.convert(Nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let Ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await cu(B,Ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ne),B.deleteSync(Ee),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Y=0){let H=Math.pow(2,-Y),X=Math.floor(w.image.width*H),vt=Math.floor(w.image.height*H),Pt=O!==null?O.x:0,yt=O!==null?O.y:0;It.setTexture2D(w,0),lt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Pt,yt,X,vt),lt.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,H=null,X=0,vt=0){let Pt,yt,Tt,kt,Wt,ae,Nt,se,Ne,Ee=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(Y!==null)Pt=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Wt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{let fe=Math.pow(2,-X);Pt=Math.floor(w.width*fe),yt=Math.floor(w.height*fe),w.isDataArrayTexture?Tt=Ee.depth:w.isData3DTexture?Tt=Math.floor(Ee.depth*fe):Tt=1,kt=0,Wt=0,ae=0}H!==null?(Nt=H.x,se=H.y,Ne=H.z):(Nt=0,se=0,Ne=0);let we=ct.convert(O.format),Je=ct.convert(O.type),Lt;O.isData3DTexture?(It.setTexture3D(O,0),Lt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(It.setTexture2DArray(O,0),Lt=B.TEXTURE_2D_ARRAY):(It.setTexture2D(O,0),Lt=B.TEXTURE_2D),lt.activeTexture(B.TEXTURE0),lt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),lt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),lt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=lt.getParameter(B.UNPACK_ROW_LENGTH),xe=lt.getParameter(B.UNPACK_IMAGE_HEIGHT),ji=lt.getParameter(B.UNPACK_SKIP_PIXELS),je=lt.getParameter(B.UNPACK_SKIP_ROWS),ta=lt.getParameter(B.UNPACK_SKIP_IMAGES);lt.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,ae);let Ii=w.isDataArrayTexture||w.isData3DTexture,Qi=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let fe=Ft.get(w),We=Ft.get(O),Fn=Ft.get(fe.__renderTarget),Ie=Ft.get(We.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Fn.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Be=0;Be<Tt;Be++)Ii&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(w).__webglTexture,X,ae+Be),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(O).__webglTexture,vt,Ne+Be)),B.blitFramebuffer(kt,Wt,kt+Pt,Wt+yt,Nt,se,Nt+Pt,se+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ft.has(w)){let fe=Ft.get(w),We=Ft.get(O);lt.bindFramebuffer(B.READ_FRAMEBUFFER,k),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Fn=0;Fn<Tt;Fn++)Ii?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.__webglTexture,X,ae+Fn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,X),Qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,vt,Ne+Fn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,vt),X!==0?B.blitFramebuffer(kt,Wt,kt+Pt,Wt+yt,Nt,se,Nt+Pt,se+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Qi?B.copyTexSubImage3D(Lt,vt,Nt,se,Ne+Fn,kt,Wt,Pt,yt):B.copyTexSubImage2D(Lt,vt,Nt,se,kt,Wt,Pt,yt);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Qi?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Lt,vt,Nt,se,Ne,Pt,yt,Tt,we,Je,Ee.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,vt,Nt,se,Ne,Ee.width,Ee.height,Tt,we,Ee.data):B.texSubImage3D(Lt,vt,Nt,se,Ne,Pt,yt,Tt,we,Je,Ee):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Nt,se,Pt,yt,we,Je,Ee.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Nt,se,Ee.width,Ee.height,we,Ee.data):B.texSubImage2D(B.TEXTURE_2D,vt,Nt,se,Pt,yt,we,Je,Ee);lt.pixelStorei(B.UNPACK_ROW_LENGTH,cn),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,ji),lt.pixelStorei(B.UNPACK_SKIP_ROWS,je),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,ta),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),lt.unbindTexture()},this.initRenderTarget=function(w){Ft.get(w).__webglFramebuffer===void 0&&It.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?It.setTextureCube(w,0):w.isData3DTexture?It.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?It.setTexture2DArray(w,0):It.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){J=0,W=0,Q=null,lt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Zu(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=o;let h=0;for(let u=0;u<s.length;++u){let f=s[u],c=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,u),h+=m}}if(e){let u=0,f=[];for(let c=0;c<s.length;++c){let d=s[c].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=s[c].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Yu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<f;++c){let d=[];for(let M=0;M<a[u].length;++M)d.push(a[u][M][c]);let m=Yu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Yu(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let u=s[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?mn:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new hn(a,e,n),l=0;for(let h=0;h<s.length;++h){let u=s[h];if(u.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=u.count;c<d;c++)for(let m=0;m<e;m++){let M=u.getComponent(c,m);o.setComponent(c+f,m,M)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var Wg=new Float64Array(1),Ry=new Int32Array(Wg.buffer);var Ei=Math.PI*2,Zi=new jt,Ku=new Me,Xg=new $n,qg=new Ln,$g=new z,Yg=new z,Qu=new Mn(1,1,1).toNonIndexed(),Ri={b:Qu},Yt=(s,t=1)=>Ri["c"+s+t]||(Ri["c"+s+t]=new Ks(.5*t,.5,1,s).toNonIndexed()),Sn=s=>Ri["k"+s]||(Ri["k"+s]=new Vi(.5,1,s).toNonIndexed()),Zg=()=>Ri.s||(Ri.s=new Lr(.5,1)),Ju=(s,t,e)=>Ri["t"+s+t+e]||(Ri["t"+s+t+e]=new Dr(s,t,5,e).toNonIndexed());function Ci(s){let t=s.map(([n,i,r,a,o,l,h,u,f=0,c=0,d=0])=>{let m=(typeof n=="string"?Ri[n]||(n==="s"?Zg():Qu):n).clone();m.deleteAttribute("uv"),Ku.compose($g.set(i,r,a),qg.setFromEuler(Xg.set(f,c,d)),Yg.set(o,l,h)),m.applyMatrix4(Ku),Zi.set(u);let M=m.attributes.position.count,g=new Float32Array(M*3);for(let x=0;x<M;x++)g[x*3]=Zi.r,g[x*3+1]=Zi.g,g[x*3+2]=Zi.b;return m.setAttribute("color",new hn(g,3)),m}),e=Zu(t);return e.computeVertexNormals(),e}var xn=new Dn({vertexColors:!0,flatShading:!0}),tf=new Yn({vertexColors:!0}),te=(s,t)=>{let e=new ue(Ci(s),xn);return e.castShadow=!0,e.receiveShadow=!0,t&&t.add(e),e},_e=(s,t=0,e=0,n=0)=>{let i=new rn;return i.position.set(t,e,n),s&&s.add(i),i},ar=["#f0c8a0","#d9a27a","#a8703c","#7a4a2a"],Nn=["#e0304a","#4a8aff","#ffd35c","#3fae4a","#ff8ac0","#8a5ad8","#ff8a2a","#f4f6fb"];var gn=(s,t,e,n,i=0)=>{let r=Math.sin(i),a=Math.cos(i),o=(l,h,u)=>[s+l*a+u*r,t+h,e-l*r+u*a];return[["b",...o(0,.13,0),.15,.2,.12,Nn[n%8],0,i],["b",...o(0,.29,0),.13,.13,.13,ar[n*3%4],0,i],["b",...o(0,.36,-.015),.145,.05,.145,["#3a2a1e","#8a5a2a","#1c1c24","#d8b060"][n%4],0,i],["b",...o(-.1,.34,0),.04,.2,.05,ar[n*3%4],0,i],["b",...o(.1,.34,0),.04,.2,.05,ar[n*3%4],0,i]]},Ti=(s,t)=>{let e=[];for(let n=0;n<s;n++)e.push(...t(n/s*Ei,n));return e},jn=(s,t,e="#d8cdb8",n="#b8a98e")=>[["b",0,.05,0,s*.98,.1,t*.98,n],["b",0,.11,0,s*.92,.04,t*.92,e]],Ai=(s,t,e)=>[["b",s,.32,t,.36,.5,.36,e],["b",s,.62,t,.46,.1,.46,"#fff6e0"],["b",s,.38,t+.185,.2,.16,.02,"#2a3050"]],or={carou(s){te([...jn(3,3,"#f4e4c8","#c84a5a"),[Yt(16),0,.2,0,2.5,.14,2.5,"#e8d0a0"],...Ai(1.2,1.2,"#e0304a")],s);let t=_e(s,0,.27,0);te([[Yt(12),0,.9,0,.5,1.5,.5,"#fff2d0"],...Ti(6,r=>[["b",Math.cos(r)*.26,.9,Math.sin(r)*.26,.1,1.2,.1,"#ffd35c",0,-r]]),[Sn(16),0,1.95,0,2.7,.7,2.7,"#e0304a"],[Yt(16),0,1.58,0,2.72,.14,2.72,"#ffd35c"],...Ti(8,(r,a)=>[[Sn(4),Math.cos(r)*.75,1.99,Math.sin(r)*.75,.35,.34,.35,a%2?"#fff6e0":"#4a8aff",0,-r]]),["s",0,2.36,0,.2,.2,.2,"#ffd35c"],...Ti(10,r=>[[Yt(5),Math.cos(r)*1,.75,Math.sin(r)*1,.035,1.6,.035,"#ffe9a8"]])],t);let e=[],n=[];for(let r=0;r<10;r++){let a=r/10*Ei,o=_e(t,Math.cos(a)*1,.36,Math.sin(a)*1);o.rotation.y=-a;let l=["#ffffff","#c98a4a","#4a4a5a","#f0c8d8"][r%4];te([["b",0,0,0,.15,.17,.36,l],["b",0,.17,.2,.1,.24,.12,l],["b",0,.27,.27,.09,.09,.18,l],["b",0,.1,0,.17,.05,.15,"#e0304a"],["b",-.05,-.16,.13,.04,.18,.05,l],["b",.05,-.16,-.13,.04,.18,.05,l],["b",.05,-.14,.15,.04,.14,.05,l],["b",-.05,-.14,-.13,.04,.14,.05,l],["b",0,.02,-.22,.05,.18,.06,"#3a2a1e"]],o),n.push(te(gn(0,.08,-.02,r),o)),e.push(o)}let i=_e(e[0],0,.62,.1);return i.rotation.y=0,{R:n,seat:i,f(r){t.rotation.y=-r*.8,e.forEach((a,o)=>a.position.y=.42+Math.sin(r*2.4+o*2.1)*.14)}}},wheel(s){te([...jn(4,2,"#cfd6e4","#8a94a8"),...[-1,1].flatMap(o=>[["b",-.8,1.6,o*.48,.12,3.5,.12,"#f4f6fb",0,0,-.45],["b",.8,1.6,o*.48,.12,3.5,.12,"#f4f6fb",0,0,.45]]),...Ai(1.6,.6,"#4a8aff")],s);let t=_e(s,0,3.15,0),e=10,n=2.55;te([[Yt(10),0,0,0,.34,1.16,.34,"#ffd35c",Math.PI/2],...[-.3,.3].flatMap(o=>[[Ju(1,.022,20),0,0,o,n,n,1.4,"#ff8ac0"],[Ju(.62,.03,16),0,0,o,n,n,1,"#4a8aff"],...Ti(e,l=>[["b",Math.cos(l)*n/2,Math.sin(l)*n/2,o,n,.05,.05,"#f4f6fb",0,0,l]])]),...Ti(e*2,(o,l)=>[["s",Math.cos(o)*n,Math.sin(o)*n,.36,.13,.13,.13,l%2?"#ffe95a":"#ffffff"]])],t);let i=[],r=[];for(let o=0;o<e;o++){let l=_e(t);te([["b",0,-.3,0,.46,.26,.46,Nn[o%8]],["b",0,-.01,0,.5,.05,.5,Nn[(o+3)%8]],["b",-.2,-.13,-.2,.03,.3,.03,"#fff"],["b",.2,-.13,-.2,.03,.3,.03,"#fff"],["b",-.2,-.13,.2,.03,.3,.03,"#fff"],["b",.2,-.13,.2,.03,.3,.03,"#fff"]],l),r.push(te([...gn(-.09,-.42,0,o),...gn(.1,-.42,0,o+5)],l)),i.push(l)}let a=_e(i[0],0,-.02,.46);return{R:r,seat:a,f(o){let l=o*.34;t.rotation.z=l,i.forEach((h,u)=>{let f=u/e*Ei;h.position.set(Math.cos(f)*n,Math.sin(f)*n,0),h.rotation.z=-l})}}},cups(s){te([...jn(3,3,"#bfe4f4","#4a8ab8"),...Ai(1.2,1.2,"#8a5ad8")],s);let t=_e(s,0,.16,0);te([[Yt(20),0,.04,0,2.7,.08,2.7,"#f4f6fb"],[Yt(20),0,.09,0,1.9,.03,1.9,"#8ac8f0"],["s",0,.36,0,.6,.5,.6,"#ffd35c"],["b",.33,.4,0,.2,.1,.1,"#ffd35c",0,0,.5],["s",0,.66,0,.14,.14,.14,"#e0304a"]],t);let e=[],n=[];for(let r=0;r<6;r++){let a=r/6*Ei,o=_e(t,Math.cos(a)*.95,.1,Math.sin(a)*.95),l=Nn[r%8];te([[Yt(12),0,.03,0,.74,.05,.74,"#ffffff"],[Yt(12,1.3),0,.2,0,.5,.3,.5,l],[Yt(12),0,.34,0,.58,.04,.58,"#ffffff"],["b",.36,.2,0,.12,.16,.05,l],[Yt(8),0,.3,0,.14,.12,.14,"#ffd35c"]],o),n.push(te([...gn(-.14,.1,0,r),...gn(.14,.1,.02,r+2)],o)),e.push(o)}let i=_e(e[0],0,.62,0);return{R:n,seat:i,f(r){t.rotation.y=r*.9,e.forEach((a,o)=>a.rotation.y=-r*(3.2+o*.13))}}},bump(s){te([...jn(4,3,"#3a4058","#1c2440"),...[[-1.8,-1.3],[1.8,-1.3],[-1.8,1.3],[1.8,1.3]].map(([i,r])=>["b",i,.85,r,.12,1.5,.12,"#ffd35c"]),["b",0,1.68,0,3.9,.12,2.9,"#e0304a"],["b",0,1.78,0,3.5,.1,2.5,"#fff6e0"],...Ti(14,(i,r)=>[["b",(r-6.5)*.27,1.66,1.47,.12,.1,.04,r%2?"#ffe95a":"#ffffff"]])],s);let t=[],e=[];for(let i=0;i<7;i++){let r=_e(s),a=Nn[i%8];te([["b",0,.1,0,.42,.1,.56,"#1c1c24"],["b",0,.2,0,.36,.16,.5,a],["b",0,.3,.17,.3,.08,.14,"#ffffff"],["b",0,.32,-.22,.32,.2,.06,a],[Yt(4),0,.85,-.24,.02,1.1,.02,"#c8d0dc"]],r),e.push(te(gn(0,.18,-.05,i),r)),t.push(r)}let n=_e(t[0],0,.66,-.05);return{R:e,seat:n,f(i){t.forEach((r,a)=>{let o=u=>[Math.sin(u*(.5+a*.06)+a*1.7)*1.5,Math.cos(u*(.63-a*.04)+a*2.3)*1.05],l=o(i),h=o(i+.06);r.position.set(l[0],.13,l[1]),r.rotation.y=Math.atan2(h[0]-l[0],h[1]-l[1])})}}},swing(s){te([...jn(3,3,"#f0dcc0","#3aa08a"),[Yt(10,.8),0,1.4,0,.5,2.6,.5,"#f4f6fb"],...[0,1,2,3].map(r=>[Yt(10),0,.5+r*.6,0,.5-.02*r,.12,.5-.02*r,"#3aa08a"]),...Ai(1.2,1.2,"#3aa08a")],s);let t=_e(s,0,2.9,0);te([[Sn(14),0,.4,0,2.3,.5,2.3,"#3aa08a"],[Yt(14),0,.1,0,2.4,.16,2.4,"#ffd35c"],["s",0,.72,0,.24,.24,.24,"#ffd35c"],...Ti(8,(r,a)=>[["b",Math.cos(r)*1.12,.1,Math.sin(r)*1.12,.1,.1,.05,a%2?"#e0304a":"#fff",0,-r]])],t);let e=[],n=[];for(let r=0;r<12;r++){let a=r/12*Ei,o=_e(t,Math.cos(a)*1.05,.02,Math.sin(a)*1.05);o.rotation.y=-a;let l=_e(o);te([["b",0,-.6,.08,.012,1.2,.012,"#c8d0dc"],["b",0,-.6,-.08,.012,1.2,.012,"#c8d0dc"],["b",0,-1.22,0,.2,.04,.2,Nn[r%8]],["b",-.1,-1.1,0,.03,.24,.2,Nn[r%8]]],l),n.push(te(gn(0,-1.22,0,r),l)),e.push(l)}let i=_e(e[0],0,-.85,.3);return{R:n,seat:i,f(r,a){t.rotation.y=-r*1.5,e.forEach(o=>o.rotation.z=a*.85)}}},ship(s){te([...jn(4,2,"#c8b48a","#6a4a2a"),...[-1,1].flatMap(r=>[["b",-.62,1.5,r*.72,.14,3,.14,"#8a5636",0,0,-.38],["b",.62,1.5,r*.72,.14,3,.14,"#8a5636",0,0,.38]]),[Yt(8),0,2.9,0,.16,1.6,.16,"#ffd35c",Math.PI/2],...Ai(-1.65,.65,"#6a4a2a")],s);let t=_e(s,0,2.9,0);te([["b",-.5,-1,.5,.06,2,.06,"#5a3a22",0,0,-.45],["b",.5,-1,.5,.06,2,.06,"#5a3a22",0,0,.45],["b",-.5,-1,-.5,.06,2,.06,"#5a3a22",0,0,-.45],["b",.5,-1,-.5,.06,2,.06,"#5a3a22",0,0,.45],["b",0,-2.2,0,2,.3,.8,"#a8703c"],["b",0,-2.4,0,1.5,.16,.6,"#7a4a2a"],["b",1.2,-2,0,.5,.34,.7,"#a8703c",0,0,.35],["b",-1.2,-2,0,.5,.34,.7,"#a8703c",0,0,-.35],["b",0,-2.02,.41,2.2,.06,.03,"#ffd35c"],["b",0,-2.02,-.41,2.2,.06,.03,"#ffd35c"],["b",1.6,-1.72,0,.12,.4,.12,"#ffd35c",0,0,-.4],["s",1.72,-1.5,0,.22,.26,.2,"#3fae4a"]],t);let e=[];for(let r=0;r<5;r++)for(let a of[-.2,.2])e.push(...gn(-.8+r*.4,-2.08,a,r*2+(a>0)));let n=[te(e,t)],i=_e(t,-1,-1.55,0);return i.rotation.y=Math.PI/2,{R:n,seat:i,f(r,a){t.rotation.z=Math.sin(r*1.9)*1.15*a}}},haunt(s){te([...jn(4,3,"#3a4a34","#2a3426"),["b",-.2,.95,-.1,2.9,1.7,2.1,"#4a4468"],["b",-1.3,1.3,.2,.95,2.4,1,"#2a2640"],["b",1.1,1.1,.4,.9,2,.9,"#58527a"],[Sn(4),-1.3,2.85,.2,1.25,.9,1.25,"#1c1a2c",0,Math.PI/4],[Sn(4),1.1,2.45,.4,1.15,.8,1.15,"#1c1a2c",0,Math.PI/4],["b",0,1.95,-.2,2,.3,1.9,"#1c1a2c"],["b",0,.5,1,.7,.8,.12,"#120e1c"],["b",0,.94,1.02,.8,.1,.14,"#ff8a2a"],...[[-1.55,1.7],[-1.05,1.7],[-1.3,1]].map(([o,l])=>["b",o,l,.72,.2,.3,.03,"#ffb52e"]),...[[.95,1.5],[1.28,1.5]].map(([o,l])=>["b",o,l,.87,.16,.26,.03,"#8affc8"]),...[[-1.7,1.25],[1.7,1.2],[-.6,1.3]].flatMap(([o,l],h)=>[["b",o,.25,l,.22,.34,.07,"#8a94a8"],["s",o,.43,l,.22,.16,.08,"#8a94a8"]]),[Yt(5),1.7,.6,-1.1,.1,1,.1,"#3a2a1e"],["b",1.5,1,-1.1,.5,.05,.05,"#3a2a1e",0,0,.5],["b",1.9,1.1,-1.1,.4,.05,.05,"#3a2a1e",0,0,-.5]],s);let n=[];for(let o=0;o<5;o++){let l=_e(s);l.a=te([["b",.1,0,0,.2,.03,.1,"#120e1c"]],l),l.b=te([["b",-.1,0,0,.2,.03,.1,"#120e1c"]],l),n.push(l)}let i=_e(s,0,1.2,1);te([["s",0,0,0,.34,.44,.2,"#eafff6"],["b",0,-.2,0,.3,.24,.16,"#eafff6"],["b",-.06,.05,.1,.05,.08,.03,"#1c1a2c"],["b",.06,.05,.1,.05,.08,.03,"#1c1a2c"]],i);let r=_e(s,0,1.2,3.4),a=new z;return{R:[],seat:r,f(o,l,h){let u=o*.2+Math.PI/2;r.position.set(Math.cos(u)*3.3,1.5+Math.sin(o*.5)*.7,Math.sin(u)*3),a.set(0,1.3,0),s.updateWorldMatrix(!0,!1),s.localToWorld(a),r.lookAt(a),n.forEach((f,c)=>{let d=h*(.7+c*.1)+c*1.3;f.position.set(Math.cos(d)*(1.3+c*.12),2.9+Math.sin(d*1.7)*.35,Math.sin(d)*(1.1+c*.1)),f.rotation.y=-d;let m=Math.sin(h*13+c)*.7;f.a.rotation.z=m,f.b.rotation.z=-m}),i.position.y=1.9+Math.sin(h*1.4)*.9*l-(1-l)*1.1,i.position.x=Math.sin(h*.8)*.7,i.position.z=1.15}}},flume(s){let t=[],e=l=>{let h=l*4;if(h<1)return[2-h*3.6,.3,.95];if(h<1.35){let f=(h-1)/.35;return[-1.6-Math.sin(f*3.14)*.35,.3+f*.1,.95-f*1.85]}if(h<2.6){let f=(h-1.35)/1.25;return[-1.6+f*2.2,.4+f*2.35,-.9]}if(h<2.8){let f=(h-2.6)/.2;return[.6+f*.5,2.75+Math.sin(f*3.14)*.05,-.9]}if(h<3.3){let f=(h-2.8)/.5;return[1.1+f*.95,2.75-f*f*.4-f*2.05,-.9]}let u=(h-3.3)/.7;return[2.05+Math.sin(u*3.14)*.2,.3,-.9+u*1.85]};for(let l=0;l<64;l++)t.push(e(l/64));let n=[...jn(5,3,"#5ab0e0","#8a94a8"),["b",0,.16,0,4.6,.06,2.6,"#4aa0e0"],["b",0,.2,0,2.6,.22,.7,"#5cae4a"],["s",-.5,.5,0,.6,.5,.5,"#4a9a4a"],["s",.5,.42,0,.5,.4,.4,"#5ab04a"],...Ai(-2.1,-.1,"#4a8aff")];for(let l=0;l<64;l++){let h=t[l],u=t[(l+1)%64],f=u[0]-h[0],c=u[1]-h[1],d=u[2]-h[2],m=Math.hypot(f,c,d),M=Math.atan2(f,d),g=-Math.asin(c/m);n.push(["b",(h[0]+u[0])/2,(h[1]+u[1])/2-.06,(h[2]+u[2])/2,.44,.06,m+.03,"#d8a060",g,M]),h[1]>.6&&l%3===0&&n.push(["b",h[0],h[1]/2,h[2],.08,h[1],.08,"#a8703c"])}te(n,s);let i=[],r=[];for(let l=0;l<3;l++){let h=_e(s);h.rotation.order="YXZ",te([["b",0,.1,0,.3,.2,.66,"#8a5636"],["b",0,.14,.36,.24,.16,.1,"#6a3a22"]],h),r.push(te([...gn(0,.14,.14,l*2),...gn(0,.14,-.14,l*2+1)],h)),i.push(h)}let a=te(Ti(12,l=>[["s",Math.cos(l)*.3,.3+Math.abs(Math.sin(l*2))*.3,Math.sin(l)*.3,.14,.2,.14,"#dff4ff"]]),s);a.position.set(2.05,.1,-.9);let o=_e(i[0],0,.6,0);return{R:r,seat:o,f(l){let h=0;i.forEach((u,f)=>{let c=((l*.045+f/3)%1+1)%1,d=e(c),m=e((c+.01)%1),M=m[0]-d[0],g=m[1]-d[1],x=m[2]-d[2];u.position.set(d[0],d[1],d[2]),u.rotation.y=Math.atan2(M,x),u.rotation.x=-Math.atan2(g,Math.hypot(M,x));let v=c*4;v>3.22&&v<3.6&&(h=Math.sin((v-3.22)/.38*3.14))}),a.visible=h>.02,a.scale.set(.6+h*1.3,h*2,.6+h*1.3)}}},drop(s){let t=[...jn(2,2,"#dfe3ea","#58616e"),...Ai(.75,.75,"#8a5ad8")];for(let[o,l]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])t.push(["b",o,3.6,l,.08,7.1,.08,"#8a5ad8"]);for(let o=0;o<12;o++)t.push(["b",0,.5+o*.58,.24,.5,.04,.04,"#c8a8ff",0,0,o%2?.7:-.7],["b",0,.5+o*.58,-.24,.5,.04,.04,"#c8a8ff",0,0,o%2?-.7:.7]);t.push(["b",0,7.2,0,.7,.16,.7,"#ffd35c"],[Sn(6),0,7.5,0,.5,.5,.5,"#e0304a"]),te(t,s);let e=_e(s,0,.5,0),n=[["b",0,0,.34,1.1,.34,.1,"#ffd35c"],["b",0,0,-.34,1.1,.34,.1,"#ffd35c"],["b",.34,0,0,.1,.34,1.1,"#ffd35c"],["b",-.34,0,0,.1,.34,1.1,"#ffd35c"]],i=[];for(let o=0;o<4;o++)for(let l=-1;l<2;l++){let h=o*Math.PI/2,u=Math.sin(h)*.48+Math.cos(h)*l*.34,f=Math.cos(h)*.48-Math.sin(h)*l*.34;n.push(["b",u,-.06,f,.24,.05,.24,"#3a4058",0,h]),i.push(...gn(u,-.05,f,o*3+l+1,h))}te(n,e);let r=[te(i,e)],a=_e(e,0,.42,.6);return{R:r,seat:a,f(o,l,h,u){let f=0;if(u>0&&u<1)if(u<.55)f=Math.min(1,u/.5);else if(u<.62)f=1;else if(u<.69){let c=(u-.62)/.07;f=1-c*c}else u<.8&&(f=Math.sin((u-.69)/.11*3.14)*.16);e.position.y=.5+f*6.1}}},tilt(s){te([...jn(3,3,"#2a3050","#1c2440"),["b",-1.1,.5,0,.3,.8,.8,"#4a8aff"],["b",1.1,.5,0,.3,.8,.8,"#4a8aff"],...Ai(1.2,1.25,"#ff8a2a")],s);let t=_e(s,0,.5,0);te([["b",0,0,0,2,.16,.3,"#8a94a8"],[Yt(8),0,.1,0,.4,.3,.4,"#ffd35c"]],t);let e=_e(t,0,.24,0);te([...[0,1,2,3,4].map(a=>["b",0,0,0,.34,.1,2.5,"#ff8a2a",0,a/5*Math.PI]),[Sn(10),0,.3,0,.7,.6,.7,"#ffe95a"],...Ti(10,(a,o)=>[["s",Math.cos(a)*.7,.1,Math.sin(a)*.7,.12,.12,.12,o%2?"#ffe95a":"#fff"]])],e);let n=[],i=[];for(let a=0;a<10;a++){let o=a/10*Ei,l=_e(e,Math.sin(o)*1.25,.06,Math.cos(o)*1.25);l.rotation.y=o,te([["b",0,.06,0,.34,.14,.34,Nn[a%8]],["b",0,.24,-.15,.34,.3,.06,Nn[a%8]]],l),i.push(te(gn(0,.1,0,a),l)),n.push(l)}let r=_e(n[0],0,.55,.05);return{R:i,seat:r,f(a,o){t.rotation.x=-o*1.15,t.position.y=.5+o*1.25,e.rotation.y=a*2.3,s.userData.arm&&(s.userData.arm.scale.y=1)}}},loopr(s){te([...jn(3,3,"#dfe3ea","#a83a3a"),...[-1,1].flatMap(o=>[["b",o*.75,1.5,-.55,.2,3.1,.2,"#e0304a",.36],["b",o*.75,1.5,.55,.2,3.1,.2,"#e0304a",-.36]]),[Yt(8),0,2.95,0,.3,1.9,.3,"#ffd35c",0,0,Math.PI/2],...Ai(1.2,1.25,"#e0304a")],s);let t=_e(s,0,2.95,0);te([["b",0,-1.1,0,.24,2.2,.24,"#f4f6fb"],["b",0,.75,0,.34,1.2,.34,"#3a4058"],[Yt(8),0,1.35,0,.7,.4,.7,"#e0304a"]],t);let e=_e(t,0,-2.25,0),n=[["b",0,0,0,.9,.2,.9,"#ffd35c"]],i=[];for(let o of[-1,1])for(let l=-1;l<2;l++)n.push(["b",l*.34,.02,o*.52,.28,.06,.22,"#3a4058"],["b",l*.34,.2,o*.42,.28,.36,.06,"#4a8aff"]),i.push(...gn(l*.34,.04,o*.54,l+o+5,o>0?0:Math.PI));te(n,e);let r=[te(i,e)],a=_e(e,0,.5,.6);return{R:r,seat:a,f(o,l,h,u){let f=0;if(u>0&&u<1){let c=Math.sin(Math.min(1,u*1.02)*Math.PI);f=u<.3?Math.sin(u*60)*u*6:u<.75?(u-.3)*46+Math.sin(18)*1.8:0,u<.3?f=Math.sin(u/.3*Ei*2.5)*(u/.3)*2.6:u<.78?f=(u-.3)/.48*Ei*5*1:f=Math.sin((u-.78)/.22*Ei*2)*(1-(u-.78)/.22)*1.6}t.rotation.x=f}}}},Kg=(s,t)=>Array.from({length:5},(e,n)=>["b",-.36+n*.18,1.16,.44,.18,.06,.34,n%2?"#fff6e0":s,.35]),Hc=(s,t)=>[["b",0,.55,-.06,.9,1,.78,"#fff2dc"],["b",0,.34,.36,.9,.5,.1,s],["b",0,.62,.4,.96,.06,.2,"#d8c49a"],["b",0,.82,.34,.72,.34,.02,"#3a2a3a"],["b",0,1.12,-.06,1,.1,.9,s],...Kg(s),...t],ju={burg:()=>Hc("#e0304a",[["s",0,1.42,0,.62,.3,.62,"#d99a4a"],["b",0,1.36,0,.64,.06,.64,"#5cae4a"],["b",0,1.3,0,.6,.08,.6,"#7a4022"],["b",0,1.24,0,.6,.07,.6,"#d99a4a"]]),drink:()=>Hc("#4a8aff",[[Yt(10,1.25),0,1.4,0,.34,.5,.34,"#ff5a7a"],[Yt(10),0,1.67,0,.48,.05,.48,"#ffffff"],[Yt(4),.1,1.85,0,.04,.4,.04,"#ffe95a",0,0,-.25]]),ice:()=>Hc("#ff8ac0",[[Sn(8),0,1.38,0,.34,.5,.34,"#d9a566",Math.PI],["s",0,1.66,0,.4,.36,.4,"#fff6e0"],["s",0,1.88,0,.28,.26,.28,"#ff8ac0"]]),popc:()=>[["b",0,.42,0,.72,.5,.5,"#e0304a"],["b",0,.84,0,.66,.36,.44,"#ffe9a8"],["b",0,1.06,0,.8,.08,.6,"#e0304a"],[Sn(4),0,1.24,0,.7,.3,.6,"#fff6e0",0,Math.PI/4],[Yt(10),-.28,.16,.28,.3,.05,.3,"#3a2a1e",Math.PI/2],[Yt(10),.28,.16,.28,.3,.05,.3,"#3a2a1e",Math.PI/2]],toy:()=>[["b",0,.6,-.05,1.9,1.1,.8,"#c8a8ff"],["b",0,1.2,-.05,2,.14,.94,"#8a5ad8"],["b",-.45,.6,.36,.7,.5,.03,"#2a3050"],["b",.5,.5,.36,.4,.8,.03,"#5a3a8a"],["s",-.6,1.55,0,.3,.36,.3,"#e0304a"],["s",-.3,1.62,.1,.3,.36,.3,"#ffd35c"],["s",0,1.52,-.05,.3,.36,.3,"#4a8aff"],["b",.6,1.4,0,.5,.3,.3,"#ffd35c"]],wc:()=>[["b",0,.6,-.02,1.86,1.15,.82,"#e8eef6"],["b",0,1.24,-.02,2,.14,.96,"#3a8a9a"],["b",-.5,.5,.4,.4,.82,.03,"#4a8aff"],["b",.5,.5,.4,.4,.82,.03,"#ff8ac0"],["b",0,.95,.4,.3,.24,.03,"#ffffff"],["b",0,.95,.42,.07,.18,.02,"#1c2440"]],aid:()=>[["b",0,.55,0,.88,1.05,.82,"#ffffff"],["b",0,1.12,0,.98,.12,.92,"#3fae4a"],["b",0,1.38,.1,.14,.42,.1,"#3fae4a"],["b",0,1.38,.1,.42,.14,.1,"#3fae4a"],["b",0,.42,.42,.36,.7,.03,"#8ac8f0"]],tree:()=>[[Yt(6),0,.35,0,.18,.7,.18,"#7a5230"],["s",0,1.05,0,.95,.85,.95,"#3f9a3a"],["s",.18,1.32,.1,.6,.55,.6,"#55b048"]],pine:()=>[[Yt(5),0,.2,0,.16,.4,.16,"#6a4428"],[Sn(7),0,.75,0,.95,.8,.95,"#2a6a3a"],[Sn(7),0,1.2,0,.74,.72,.74,"#327a42"],[Sn(7),0,1.65,0,.5,.62,.5,"#3c8a4c"]],palm:()=>[[Yt(5),.03,.55,0,.13,1.1,.13,"#a8804a",0,0,.06],[Yt(5),-.02,1.3,0,.11,.6,.11,"#b8905a",0,0,.16],...[0,1,2,3,4,5].map(s=>["b",-.08+Math.cos(s*1.047)*.3,1.6,Math.sin(s*1.047)*.3,.66,.05,.18,s%2?"#4ab04a":"#3a9a42",0,-s*1.047,-.3]),["s",-.03,1.5,.08,.14,.14,.14,"#7a4a2a"]],cher:()=>[[Yt(6),0,.32,0,.15,.64,.15,"#6a3a30"],["s",0,1,0,.95,.75,.95,"#ff9ac0"],["s",-.18,1.24,.1,.55,.5,.55,"#ffc0d8"],["s",.24,.92,.2,.4,.36,.4,"#ffd8e8"]],bush:()=>[["b",0,.24,0,.94,.46,.94,"#3a8a3a"],["b",0,.48,0,.84,.06,.84,"#4fa84a"]],flow:()=>[["b",0,.05,0,.92,.1,.92,"#7a4a2a"],...Array.from({length:12},(s,t)=>["b",-.33+t%4*.22,.19,-.27+Math.floor(t/4)*.27,.12,.12,.12,["#ff5a7a","#ffe95a","#ffffff","#c86ae0"][t*7%4]]),...Array.from({length:12},(s,t)=>["b",-.33+t%4*.22,.1,-.27+Math.floor(t/4)*.27,.16,.08,.16,"#3a9a42"])],rock:()=>[["s",0,.2,0,.7,.5,.6,"#8a94a8"],["s",.26,.12,.2,.34,.28,.34,"#a8b2c4"],["s",-.28,.1,.14,.28,.22,.3,"#747e92"]],bench:()=>[["b",0,.24,0,.8,.06,.26,"#a8703c"],["b",0,.42,-.13,.8,.16,.05,"#a8703c"],["b",-.32,.12,0,.06,.24,.24,"#3a4058"],["b",.32,.12,0,.06,.24,.24,"#3a4058"]],bin:()=>[[Yt(8),0,.2,0,.32,.4,.32,"#3aa08a"],[Yt(8),0,.43,0,.38,.07,.38,"#2a6a5a"]],lamp:()=>[[Yt(5),0,.65,0,.07,1.3,.07,"#2a3050"],[Yt(6),0,.05,0,.22,.1,.22,"#2a3050"],["s",0,1.42,0,.26,.26,.26,"#fff2b0"],["b",0,1.57,0,.2,.05,.2,"#2a3050"]],flag:()=>[[Yt(5),0,1.05,0,.06,2.1,.06,"#dfe3ea"],["s",0,2.14,0,.11,.11,.11,"#ffd35c"],["b",.27,1.86,0,.5,.34,.03,"#e0304a"],["b",.27,1.86,0,.5,.1,.04,"#ffffff"]],arch:()=>[["b",0,.06,0,.2,.12,.2,"#ffd35c"],...["#e0304a","#ffd35c","#4a8aff","#3fae4a","#ff8ac0","#8a5ad8","#ffffff"].flatMap((s,t)=>{let e=t*.9,n=t?Math.cos(e)*.26:0,i=t?Math.sin(e)*.26:0,r=1.45+t%3*.17;return[["s",n,r,i,.3,.36,.3,s],["b",n/2,r/2,i/2,.012,r,.012,"#ffffff",i*.35/.5,0,-n*.35/.5]]})],fount:()=>[[Yt(14),0,.14,0,1.86,.28,1.86,"#c8ccd8"],[Yt(14),0,.29,0,1.6,.02,1.6,"#5ab8f0"],[Yt(8,.7),0,.5,0,.4,.5,.4,"#d8dce8"],[Yt(12),0,.76,0,.95,.08,.95,"#c8ccd8"],[Yt(12),0,.81,0,.8,.02,.8,"#7accf8"],[Yt(6),0,.98,0,.14,.4,.14,"#e8f8ff"],["s",0,1.2,0,.24,.2,.24,"#e8f8ff"],...[0,1,2,3,4,5].map(s=>["s",Math.cos(s*1.047)*.6,.5,Math.sin(s*1.047)*.6,.1,.36,.1,"#dff4ff"])],stat:()=>[["b",0,.2,0,1.6,.4,1.6,"#8a94a8"],["b",0,.5,0,1.2,.3,1.2,"#b8c0d0"],["b",0,.5,.61,.7,.14,.02,"#ffd35c"],[Yt(8),0,.72,0,.7,.14,.7,"#e0a020"],[Yt(8),0,.98,0,.16,.4,.16,"#ffc43a"],[Yt(10,1.5),0,1.5,0,.66,.72,.66,"#ffd35c"],[Yt(10),0,1.88,0,1.04,.08,1.04,"#ffe98a"],["b",.62,1.55,0,.1,.44,.1,"#ffc43a"],["b",-.62,1.55,0,.1,.44,.1,"#ffc43a"],["b",.52,1.75,0,.24,.1,.1,"#ffc43a"],["b",-.52,1.75,0,.24,.1,.1,"#ffc43a"],["s",0,2.14,0,.3,.3,.3,"#fff2b0"]]},jr=s=>ju[s]?Ci(ju[s]()):null;function al(s,t,e,n){let i=[],r=[],a=[],o=[],l=0,h=(S,p)=>{Zi.set(p);let b=[[0,1,3,2],[5,4,6,7],[4,0,2,6],[1,5,7,3],[2,3,7,6],[4,5,1,0]];for(let P of b){let A=S[P[0]],U=S[P[1]],F=S[P[3]],D=U[0]-A[0],k=U[1]-A[1],q=U[2]-A[2],J=F[0]-A[0],W=F[1]-A[1],Q=F[2]-A[2],$=k*Q-q*W,nt=q*J-D*Q,xt=D*W-k*J,At=Math.hypot($,nt,xt)||1;for(let Gt of P)i.push(...S[Gt]),a.push($/At,nt/At,xt/At),r.push(Zi.r,Zi.g,Zi.b);o.push(l,l+1,l+2,l,l+2,l+3),l+=4}},u=(S,p,b,P,A)=>{let U=[];for(let[F,D]of[[-P,-A],[P,-A],[-P,A],[P,A]])U.push([S.x+S.r[0]*(p+F)+S.u[0]*(b+D),S.y+S.r[1]*(p+F)+S.u[1]*(b+D),S.z+S.r[2]*(p+F)+S.u[2]*(b+D)]);return U},f=(S,p,b,P,A,U,F)=>{let D=u(S,b,P,A,U),k=u(p,b,P,A,U);h([D[0],D[1],D[2],D[3],k[0],k[1],k[2],k[3]],F)},c=(S,p,b,P,A,U)=>h([[S-A,p,P-A],[S+A,p,P-A],[S-A,b,P-A],[S+A,b,P-A],[S-A,p,P+A],[S+A,p,P+A],[S-A,b,P+A],[S+A,b,P+A]],U),d=s.o,m=d.length,M=3,g=S=>s.cl?d[S%m]:d[Math.min(m-1,S)],x=n===0?"#9aa4b8":t[0],v=n===0?"#c8d0dc":t[1];for(let S=0;S<m;S+=M){let p=g(S),b=g(S+M);if(p===b)break;if(f(p,b,-.19,0,.03,.035,x),f(p,b,.19,0,.03,.035,x),e||f(p,b,0,-.15,.05,.05,x),p.f==="c"&&f(p,b,0,-.03,.03,.015,"#2a2a34"),p.f==="b"&&f(p,b,0,-.03,.09,.02,"#5ad8ff"),p.f==="k"&&f(p,b,0,-.02,.05,.03,"#e0304a"),S%(e?3:6)===0){let P=g(S+1),A={...P},U=u(P,0,-.06,e?.3:.21,.02),F=.045;h([...U.map(D=>[D[0]-P.t[0]*F,D[1]-P.t[1]*F,D[2]-P.t[2]*F]),...U.map(D=>[D[0]+P.t[0]*F,D[1]+P.t[1]*F,D[2]+P.t[2]*F])],v)}}let E=-99,T=e?9:17;for(let S=0;S<m;S++){let p=d[S];if(S-E<T||p.u[1]<.35||p.y<.35||p.f==="t")continue;let b=0;for(let P=0;P<m;P+=2){let A=d[P];if(A.y<p.y-.5&&Math.hypot(A.x-p.x,A.z-p.z)<.42){b=1;break}}if(!b)if(E=S,e){for(let P of[-.27,.27]){let A=p.x+p.r[0]*P,U=p.z+p.r[2]*P;c(A,0,p.y-.06+p.r[1]*P,U,.028,v)}for(let P=.5;P<p.y-.2;P+=.75){let A=[p.x-p.r[0]*.27,P,p.z-p.r[2]*.27],U=[p.x+p.r[0]*.27,P,p.z+p.r[2]*.27],F=.02;h([[A[0]-F,P-F,A[2]-F],[U[0]-F,P-F,U[2]-F],[A[0]-F,P+F,A[2]-F],[U[0]-F,P+F,U[2]-F],[A[0]+F,P-F,A[2]+F],[U[0]+F,P-F,U[2]+F],[A[0]+F,P+F,A[2]+F],[U[0]+F,P+F,U[2]+F]],v)}}else c(p.x-p.u[0]*.15,0,p.y-.16,p.z-p.u[2]*.15,.05,v),c(p.x-p.u[0]*.15,0,.08,p.z-p.u[2]*.15,.13,"#8a94a8")}let I=new dn;return I.setAttribute("position",new Re(i,3)),I.setAttribute("normal",new Re(a,3)),I.setAttribute("color",new Re(r,3)),I.setIndex(o),I}var Wc=s=>Ci([["b",-.43,.2,0,.12,.4,3.96,"#d8cdb8"],["b",.43,.2,0,.12,.4,3.96,"#d8cdb8"],["b",0,.06,0,.9,.1,3.96,"#8a94a8"],...[-1.8,0,1.8].flatMap(t=>[["b",-.45,1,t,.07,1.5,.07,"#fff6e0"],["b",.45,1,t,.07,1.5,.07,"#fff6e0"]]),["b",0,1.78,0,1.16,.1,4.1,s[0]],["b",0,1.9,0,.8,.16,3.9,s[1]],["b",0,2.04,0,.3,.12,3.7,s[0]]]),ef=(s,t)=>Ci([["b",0,.1,0,.4,.12,.66,"#2a3050"],["b",0,.2,0,.44,.16,.62,s[0]],["b",0,.3,-.24,.44,.22,.1,s[1]],["b",-.21,.3,.02,.04,.1,.5,s[1]],["b",.21,.3,.02,.04,.1,.5,s[1]],...t?[["b",0,.2,.38,.34,.18,.16,s[0]],["b",0,.18,.48,.2,.12,.1,s[1]],["b",-.1,.3,.42,.08,.06,.06,"#fff6c8"],["b",.1,.3,.42,.08,.06,.06,"#fff6c8"]]:[]]),nf=s=>Ci([...gn(-.1,.2,0,s),...gn(.1,.2,0,s+3)]),sf=()=>Ci([["b",-1.25,1.1,0,.5,2.2,.5,"#e0304a"],["b",1.25,1.1,0,.5,2.2,.5,"#e0304a"],["b",-1.25,2.28,0,.62,.14,.62,"#ffd35c"],["b",1.25,2.28,0,.62,.14,.62,"#ffd35c"],[Sn(8),-1.25,2.7,0,.6,.7,.6,"#4a8aff"],[Sn(8),1.25,2.7,0,.6,.7,.6,"#4a8aff"],["b",0,2.1,0,2.2,.5,.16,"#1c2440"],["b",0,2.38,0,2.3,.08,.2,"#ffd35c"],["b",0,1.82,0,2.3,.08,.2,"#ffd35c"],["b",-2.1,.45,0,1.1,.9,.5,"#fff2dc"],["b",2.1,.45,0,1.1,.9,.5,"#fff2dc"],["b",-2.1,.95,0,1.24,.12,.64,"#e0304a"],["b",2.1,.95,0,1.24,.12,.64,"#e0304a"]]);var gs=Math.PI/2,ol=(s,t,e)=>Math.max(t,Math.min(e,s)),ve=new an,ll=new jt,cl=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d")),n},Rn=(s,t)=>{let e=Math.sin(s*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},xs=class s{constructor(t,e,n){this.p=e,this.o=n;let i=this.R=new il({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n.sim});i.shadowMap.enabled=!0,i.shadowMap.type=Kl,this.s=new qs,this.s.background=new jt("#8fd0f4"),this.s.fog=new Tr("#a8dcf4",60,130),this.cam=new sn(32,1,.05,260),this.tx=30,this.tz=49,this.yaw=.62,this.pit=.82,this.dist=27,this.mode="top",this.t=0,this.mdl=new Map,this.trk=new Map;let r=new js("#fff2d8",2.3);r.castShadow=!0,r.shadow.mapSize.set(1024,1024);let a=r.shadow.camera;a.left=a.bottom=-26,a.right=a.top=26,a.near=1,a.far=120,r.shadow.bias=-.002,this.sun=r,this.s.add(r,r.target,new Js("#dff2ff","#6a8a4a",1.5)),this.gcv=cl(480,480,()=>{}),this.gtx=new us(this.gcv),this.gtx.colorSpace=qe,this.gtx.magFilter=Ce,this.gtx.minFilter=Si;let o=new ue(new oi(60,60),new Dn({map:this.gtx}));o.rotation.x=-gs,o.position.set(60/2,0,60/2),o.receiveShadow=!0,this.s.add(o);let l=new ue(new oi(400,400),new Dn({color:"#4f9a48"}));l.rotation.x=-gs,l.position.set(60/2,-.03,60/2),this.s.add(l);let h=new ue(new oi(400,5),new Dn({color:"#6a7080"}));h.rotation.x=-gs,h.position.set(30,-.02,62.6),this.s.add(h);let u=new us(cl(16,16,d=>{d.fillStyle="#d8c9a8",d.fillRect(0,0,16,16),d.fillStyle="#c6b592";for(let[m,M]of[[0,0],[8,8]])d.fillRect(m,M,8,8);d.fillStyle="#b8a684",d.fillRect(0,0,16,1),d.fillRect(0,0,1,16)}));u.colorSpace=qe,u.magFilter=Ce,this.pm=new ai(new Mn(1,.06,1),[0,0,1,0,0,0].map(d=>new Dn(d?{map:u}:{color:"#a8946e"})),3600),this.pm.receiveShadow=!0,this.pm.frustumCulled=!1,this.s.add(this.pm),this.lm=new ai(new Mn(.13,.05,.1),new Dn({color:"#fff"}),400),this.lm.frustumCulled=!1,this.s.add(this.lm);let f=(d,m)=>{let M=new ai(d,new Dn({flatShading:!0}),m);return M.castShadow=!0,M.frustumCulled=!1,M.setColorAt(0,ll.set("#fff")),this.s.add(M),M},c=(d,m,M,g)=>{let x=new Mn(d,m,M);return x.translate(0,g,0),x};this.gm=[f(c(.17,.2,.11,.3),170),f(c(.14,.2,.1,.1),170),f(c(.14,.14,.14,.47),170),f(c(.155,.06,.155,.555),170)],this.trees(),this.gate=new ue(sf(),xn),this.gate.castShadow=!0,this.gate.position.set(30,0,57.3),this.s.add(this.gate),this.sign(),this.hl=new ai(new Mn(.96,.05,.96),new Yn({transparent:!0,opacity:.6,color:"#fff"}),900),this.hl.frustumCulled=!1,this.hl.count=0,this.hl.renderOrder=3,this.s.add(this.hl),this.gh=new rn,this.s.add(this.gh),this.arrow=new ue(Ci([[new Vi(.34,.7,6).toNonIndexed(),0,0,.35,1,1,1,"#ffe95a",gs]]),tf),this.arrow.visible=!1,this.s.add(this.arrow),this.mark=new ue(new Vi(.3,.8,6),new Yn({color:"#ff3a4a"})),this.mark.rotation.x=Math.PI,this.mark.visible=!1,this.s.add(this.mark),this.sm=[],this.land()}trees(){let t=[],e=[];for(let n=0;n<420;n++){let i=-22+Rn(n,1)*104,r=-22+Rn(2,n)*82;Cn(2,Math.floor(i),Math.floor(r))||r>58.5||(Rn(n,5)<.55?t:e).push([i,r,.9+Rn(n,9)*.9])}for(let[n,i]of[[t,"tree"],[e,"pine"]]){let r=new ai(jr(i),xn,n.length);n.forEach(([a,o,l],h)=>{ve.position.set(a,0,o),ve.rotation.set(0,h,0),ve.scale.setScalar(l),ve.updateMatrix(),r.setMatrixAt(h,ve.matrix)}),r.frustumCulled=!1,this.s.add(r)}}sign(){let t=cl(256,48,n=>{n.fillStyle="#1c2440",n.fillRect(0,0,256,48),n.fillStyle="#ffd35c",n.textAlign="center",n.textBaseline="middle";let i=34;do n.font=`bold ${i}px Pix,sans-serif`,i-=2;while(n.measureText(this.p.name).width>244&&i>12);n.fillText(this.p.name,128,26)}),e=new us(t);e.colorSpace=qe,this.sg||(this.sg=new ue(new oi(2.1,.42),new Yn),this.sg.position.set(30,2.1,57.39),this.s.add(this.sg),this.sg2=new ue(this.sg.geometry,this.sg.material),this.sg2.position.set(30,2.1,57.21),this.sg2.rotation.y=Math.PI,this.s.add(this.sg2)),this.sg.material.map?.dispose(),this.sg.material.map=e,this.sg.material.needsUpdate=!0}land(){let t=this.gcv.getContext("2d"),e=this.p.land;for(let h=0;h<60;h++)for(let u=0;u<60;u++){let f=Cn(e,u,h),c=(u+h)%2;t.fillStyle=f?c?"#6cbf58":"#66b852":c?"#55a04c":"#519a48",t.fillRect(u*8,h*8,8,8),t.fillStyle=f?"#5aa848":"#488c42";for(let d=0;d<2;d++)Rn(u+d*3,h)>.4&&t.fillRect(u*8+Math.floor(Rn(u,h+d)*7),h*8+Math.floor(Rn(h+d,u)*6),1,2)}this.gtx.needsUpdate=!0,this.fn&&(this.s.remove(this.fn),this.fn.geometry.dispose());let n=Di[e][0],i=30-n/2,r=30+n/2,a=57-n,o=[],l=(h,u,f)=>{for(let c of[-.25,.25])o.push(["b",h+(f?0:c),.2,u+(f?c:0),.07,.4,.07,"#fff6e0"]);o.push(["b",h,.28,u,f?.05:1,.05,f?1:.05,"#fff6e0"])};for(let h=0;h<n;h++)l(i+h+.5,a,0),Math.abs(i+h+.5-30)>2.7&&l(i+h+.5,57,0),l(i,a+h+.5,1),l(r,a+h+.5,1);this.fn=new ue(Ci(o),xn),this.s.add(this.fn)}sync(){let t=this.p,e=0;for(let r=0;r<3600;r++)t.cell[r]===1&&(ve.position.set(r%60+.5,.015,(r/60|0)+.5),ve.rotation.set(0,0,0),ve.scale.setScalar(1),ve.updateMatrix(),this.pm.setMatrixAt(e++,ve.matrix));this.pm.count=e,this.pm.instanceMatrix.needsUpdate=!0;let n={};for(let r of t.objs)r.g!=="r"&&(n[r.k]||(n[r.k]=[])).push(r);this.pr||(this.pr={});for(let r of new Set([...Object.keys(n),...Object.keys(this.pr)])){let a=n[r]||[],o=this.pr[r];(!o||o.cp<a.length)&&(o&&(this.s.remove(o),o.dispose()),o=this.pr[r]=new ai(o?o.geometry:jr(r),xn,Math.max(16,a.length*2)),o.cp=Math.max(16,a.length*2),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.s.add(o)),a.forEach((l,h)=>{this.put(ve,l.k,l.x,l.z,l.r),l.g==="s"&&/tree|pine|palm|cher/.test(l.k)&&(ve.rotation.y=Rn(l.x,l.z)*6,ve.scale.setScalar(.85+Rn(l.z,l.x)*.35)),ve.updateMatrix(),o.setMatrixAt(h,ve.matrix),ve.scale.setScalar(1)}),o.count=a.length,o.instanceMatrix.needsUpdate=!0}let i=new Set(t.objs.filter(r=>r.g==="r").map(r=>r.id));for(let[r,a]of this.mdl)i.has(r)||(this.s.remove(a.g),this.junk(a.g),this.mdl.delete(r));for(let r of t.objs)if(r.g==="r"){if(r.k==="coaster")this.coaster(r);else if(!this.mdl.has(r.id)){let a=new rn,o=or[r.k](a);this.put(a,r.k,r.x,r.z,r.r),this.s.add(a),this.mdl.set(r.id,{g:a,m:o,t:Rn(r.id,3)*20,v:0})}}}junk(t){t.traverse(e=>{e.isMesh&&e.geometry.dispose()})}put(t,e,n,i,r){let a=ee[e],o=r&1?a.d:a.w,l=r&1?a.w:a.d;t.position.set(n+o/2,0,i+l/2),t.rotation.set(0,-r*gs,0)}coaster(t){let e=t.t+"|"+t.col.join()+"|"+t.wd+"|"+(t.S?1:0)+[t.s.x,t.s.z,t.s.d],n=this.mdl.get(t.id);if(n&&n.key===e)return;n&&(this.s.remove(n.g),this.junk(n.g));let i=new rn,r=Ss(t.s,t.t),a=new ue(al(r,t.col,t.wd,t.S||kn(t.s,t.t)?1:0),xn);a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a);let[o,l]=ke[t.s.d],h=new ue(Wc(t.col),xn);h.position.set(t.s.x+o*2,0,t.s.z+l*2),h.rotation.y=t.s.d&1?gs:0,h.castShadow=!0,i.add(h);let u=[];for(let f=0;f<Ms;f++){let c=new rn,d=new ue(ef(t.col,f===0),xn),m=new ue(nf(f*2+t.id),xn);d.castShadow=!0,c.add(d,m),c.rid=m,c.matrixAutoUpdate=!1,i.add(c),u.push(c)}this.s.add(i),this.mdl.set(t.id,{g:i,cu:r,cars:u,key:e,c:1,s:3.2})}train(t,e,n){let{cu:i,cars:r}=t,a=i.o.length;r.forEach((o,l)=>{let h=(e-l*fr)/i.d;i.cl?h=(h%a+a)%a:h=ol(h,0,a-1.01);let u=Math.floor(h),f=h-u,c=i.o[u],d=i.o[i.cl?(u+1)%a:Math.min(a-1,u+1)],m=o.matrix.elements,M=(E,T)=>E+(T-E)*f,g=c.t.map((E,T)=>M(E,d.t[T])),x=c.u.map((E,T)=>M(E,d.u[T])),v=[x[1]*g[2]-x[2]*g[1],x[2]*g[0]-x[0]*g[2],x[0]*g[1]-x[1]*g[0]];m[0]=v[0],m[1]=v[1],m[2]=v[2],m[3]=0,m[4]=x[0],m[5]=x[1],m[6]=x[2],m[7]=0,m[8]=g[0],m[9]=g[1],m[10]=g[2],m[11]=0,m[12]=M(c.x,d.x),m[13]=M(c.y,d.y)+.03,m[14]=M(c.z,d.z),m[15]=1,o.matrixWorldNeedsUpdate=!0,o.rid.visible=!!n}),t.s=e}static at(t,e){let n=ol(e*20,0,t.length-1),i=Math.floor(n);return i>=t.length-1?t[t.length-1]:t[i]+(t[i+1]-t[i])*(n-i)}frame(t,e){let n=this.p;this.t+=t,n.dirty&&(n.dirty=0,this.sync());for(let r of n.objs){if(r.g!=="r")continue;let a=this.mdl.get(r.id);if(!a)continue;let o=this.rd&&this.rd.o===r;if(a.c){o&&r.S?this.train(a,s.at(r.S.tl,this.rd.t),1):this.ts&&this.ts.o===r&&this.ts.tl?(this.ts.t+=t,this.train(a,s.at(this.ts.tl,this.ts.t),0),this.ts.t*20>this.ts.tl.length+10&&(this.ts=null)):r.S&&r.st?this.train(a,s.at(r.S.tl,r.tt),r.on):this.train(a,3.2,0);continue}let l=o?this.rd.t<this.rd.dur:r.st&&!r.brk,h=ee[r.k].dur,u=o?this.rd.t:r.tt,f=l?Math.min(1,u/2.5,Math.max(0,(h-u)/2.5)):0,c=o?t:e;a.v+=(f-a.v)*Math.min(1,c*4),a.t+=c*a.v,a.m.f(a.t,a.v,this.t,l?u/h:0);for(let d of a.m.R)d.visible=o||!!(r.st&&r.on)}this.people(),this.smoke(t);let i=0;for(let r=0;r<3600&&i<396;r++){let a=n.lit[r];if(a<.1)continue;let o=Math.min(4,Math.ceil(a*1.6));for(let l=0;l<o&&i<396;l++)ve.position.set(r%60+.2+Rn(r,l)*.6,.07,(r/60|0)+.2+Rn(l,r)*.6),ve.rotation.set(0,Rn(r,l+7)*6,0),ve.scale.setScalar(1),ve.updateMatrix(),this.lm.setMatrixAt(i,ve.matrix),this.lm.setColorAt(i,ll.set(["#ffffff","#e0304a","#8ab04a","#ffd35c"][(r+l)%4])),i++}this.lm.count=i,i&&(this.lm.instanceMatrix.needsUpdate=!0,this.lm.instanceColor.needsUpdate=!0),this.camera(t)}qpos(t){let e=t.o,n=e.q.indexOf(t);if(e.qv!==this.p.pv){e.qv=this.p.pv;let r=this.p.field(e),a=[];for(let o=0;o<3600;o++)r[o]<7&&a.push([r[o],o]);e.qt=a.sort((o,l)=>o[0]-l[0]).map(o=>o[1])}let i=e.qt?.[Math.min(e.qt.length-1,Math.floor(n/4))];return i===void 0?null:[i%60+.5+((n&1)-.5)*.5,(i/60|0)+.5+((n>>1&1)-.5)*.5]}people(){let t=this.p,e=0,n=(r,a,o,l,h,u,f,c)=>{let d=c?Math.abs(Math.sin(this.t*9+e))*.035:0;ve.position.set(r,.045+d,a),ve.rotation.set(0,o,0),ve.scale.setScalar(1),ve.updateMatrix(),[h,u,l,f].forEach((m,M)=>{this.gm[M].setMatrixAt(e,ve.matrix),this.gm[M].setColorAt(e,ll.set(m))}),e++},i=["#3a2a1e","#8a5a2a","#1c1c24","#d8b060","#a83a2a"];for(let r of t.gs){if(r.st==="ride"||e>160)continue;let a=r.x,o=r.z,l=r.dir,h=r.st==="walk";if(r.st==="queue"){let u=this.qpos(r);if(u){r.vx=(r.vx??a)+(u[0]-(r.vx??a))*.08,r.vz=(r.vz??o)+(u[1]-(r.vz??o))*.08,a=r.vx,o=r.vz;let f=r.o.k==="coaster"?[r.o.s.x+ke[r.o.s.d][0]*2,r.o.s.z+ke[r.o.s.d][1]*2]:[r.o.x+1.5,r.o.z+1.5];l=Math.atan2(f[0]-a,f[1]-o)}}else r.vx=r.vz=void 0;r.sx=a,r.sz=o,n(a,o,l,ar[r.sk],Nn[r.col],"#3a4464",r.toy?"#ffd35c":i[(r.col+r.sk)%5],h)}for(let r of t.men){let a={jan:["#3aa08a","#2a6a5a"],mec:["#ff8a2a","#3a4058"],ent:["#ff5ac0","#ffe95a"]}[r.k];r.sx=r.x,r.sz=r.z,n(r.x,r.z,r.dir,ar[r.k.length%4],a[0],a[1],a[1],r.w<=0)}for(let r of this.gm)r.count=e,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}smoke(t){for(let e of this.p.objs)if(e.brk&&Math.random()<t*6){let n=e.k==="coaster"?[e.s.x,1.6,e.s.z]:(i=>[i.x,2,i.z])(this.mdl.get(e.id).g.position);this.puff(n[0],n[1],n[2],"#4a4a58",1)}for(let e=this.sm.length;e--;){let n=this.sm[e];n.t+=t,n.m.position.x+=n.v[0]*t,n.m.position.y+=n.v[1]*t,n.m.position.z+=n.v[2]*t,n.g&&(n.v[1]-=t*9),n.m.scale.setScalar(Math.max(.01,n.s*(1-n.t/n.l))),n.t>n.l&&(this.s.remove(n.m),n.m.material.dispose(),this.sm.splice(e,1))}}puff(t,e,n,i,r){if(this.sm.length>90)return;let a=new ue(this.pg||(this.pg=new Mn(1,1,1)),new Yn({color:i}));a.position.set(t,e,n),this.s.add(a),this.sm.push({m:a,t:0,l:r?1.6:.9+Math.random()*.6,s:r?.3:.13,g:!r,v:r?[(Math.random()-.5)*.4,1.1,(Math.random()-.5)*.4]:[(Math.random()-.5)*5,3+Math.random()*4,(Math.random()-.5)*5]})}burst(t,e,n,i=26){for(let r=0;r<i;r++)this.puff(t,e,n,Nn[r%8])}size(t,e,n){this.W=t,this.H=e,this.q=n,this.R.setPixelRatio(n),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}camera(t){let e=this.cam,n=this.sun;if(n.position.set(this.tx+18,38,this.tz+12),n.target.position.set(this.tx,0,this.tz),this.rd){let u=this.rd.o,f=this.mdl.get(u.id);if(e.fov!==78&&(e.fov=78,e.updateProjectionMatrix()),f.c){let c=f.cars[0].matrix.elements,d=c[12]+c[4]*.6+c[8]*.3,m=c[13]+c[5]*.6+c[9]*.3,M=c[14]+c[6]*.6+c[10]*.3;e.position.set(d,m,M),e.up.set(c[4],c[5],c[6]),e.lookAt(d+c[8],m+c[9]-.06,M+c[10]),f.cars[0].rid.visible=!1}else{let c=f.m.seat;c.updateWorldMatrix(!0,!1),c.getWorldPosition(e.position),c.getWorldQuaternion(e.quaternion),e.rotateY(Math.PI)}n.position.set(e.position.x+18,38,e.position.z+12),n.target.position.set(e.position.x,0,e.position.z);return}if(this.wk){let u=this.wk;e.fov!==66&&(e.fov=66,e.updateProjectionMatrix()),e.up.set(0,1,0),e.position.set(u.x,.62,u.z),e.lookAt(u.x+Math.sin(u.a)*Math.cos(u.b),.62+Math.sin(u.b),u.z+Math.cos(u.a)*Math.cos(u.b)),n.position.set(u.x+18,38,u.z+12),n.target.position.set(u.x,0,u.z);return}if(e.fov!==32&&(e.fov=32,e.updateProjectionMatrix()),e.up.set(0,1,0),this.goto9){let u=this.goto9,f=Math.min(1,t*5);this.tx+=(u[0]-this.tx)*f,this.tz+=(u[1]-this.tz)*f,Math.hypot(u[0]-this.tx,u[1]-this.tz)<.1&&(this.goto9=null)}this.tx=ol(this.tx,2,58),this.tz=ol(this.tz,2,60);let i=this.dist*(this.W<this.H?1.25:1),r=Math.cos(this.pit)*i,a=this.ofs||0,o=this.ly=(this.ly||0)+((this.lh||0)-(this.ly||0))*Math.min(1,t*5),l=this.tx+Math.sin(this.yaw)*r,h=this.tz+Math.cos(this.yaw)*r;if(e.position.set(l,o+Math.sin(this.pit)*i,h),e.lookAt(this.tx,o,this.tz),a){let u=new z(0,-1,0).applyQuaternion(e.quaternion).multiplyScalar(a*i*.16);e.position.add(u)}}ray(t,e){let n=this.rc||(this.rc=new Br);return this.cam.updateMatrixWorld(),n.setFromCamera(new Kt(t/this.W*2-1,1-e/this.H*2),this.cam),n.ray}ground(t,e){let n=this.ray(t,e);if(n.direction.y>-.02)return null;let i=-n.origin.y/n.direction.y;return[n.origin.x+n.direction.x*i,n.origin.z+n.direction.z*i]}pick(t,e){let n=this.ray(t,e),i=new yn,r=new z,a=null,o=1e9;for(let l of this.p.objs)if(l.g!=="s"){if(l.k==="coaster"){let[h,u]=ke[l.s.d];i.min.set(Math.min(l.s.x,l.s.x+h*4)-.5,0,Math.min(l.s.z,l.s.z+u*4)-.5),i.max.set(Math.max(l.s.x,l.s.x+h*4)+.5,2.1,Math.max(l.s.z,l.s.z+u*4)+.5)}else{let h=ee[l.k],u=l.r&1?h.d:h.w,f=l.r&1?h.w:h.d;i.min.set(l.x,0,l.z),i.max.set(l.x+u,h.h*.92,l.z+f)}if(n.intersectBox(i,r)){let h=r.distanceTo(n.origin);h<o&&(o=h,a={o:l})}}for(let l of this.p.gs){if(l.st==="ride"||l.sx===void 0)continue;r.set(l.sx,.35,l.sz);let h=n.distanceToPoint(r),u=r.distanceTo(n.origin);h<.32&&u<o+.4&&(o=u,a={g:l})}if(!a){let l=this.scr||(this.scr=new z),h=16;for(let u of this.p.objs)if(u.k==="coaster"&&this.mdl.get(u.id)?.cu)for(let f=0;f<this.mdl.get(u.id).cu.o.length;f+=4){let c=this.mdl.get(u.id).cu.o[f];if(l.set(c.x,c.y,c.z).project(this.cam),l.z>1)continue;let d=Math.hypot((l.x+1)/2*this.W-t,(1-l.y)/2*this.H-e);d<h&&(h=d,a={o:u})}}return a}hitBox(t,e,n,i,r,a){let o=new yn(new z(e,0,n),new z(i,a,r));return t.intersectsBox(o)}tiles(t,e){this.hlT=t.map(n=>[n]),t.forEach(([n,i,r,a],o)=>{o>898||(ve.position.set(n+.5,(r||0)+.07,i+.5),ve.rotation.set(0,0,0),ve.scale.setScalar(1),ve.updateMatrix(),this.hl.setMatrixAt(o,ve.matrix),this.hl.setColorAt(o,ll.set(a||(e?"#7affa0":"#ff4a5a"))))}),this.hl.count=Math.min(899,t.length),t.length&&(this.hl.instanceMatrix.needsUpdate=!0,this.hl.instanceColor.needsUpdate=!0)}ghost(t,e,n,i){if(!t){this.gk&&(this.gh.clear(),this.gk="");return}if(this.gk!==t){if(this.gh.clear(),this.gk=t,this.gi=new rn,t==="coaster"){let r=new ue(Wc(["#e0304a","#ffffff"]),xn);this.gi.add(r)}else if(or[t]){let r=or[t](this.gi);r.f(0,0,0,0);for(let a of r.R)a.visible=!1}else this.gi.add(new ue(jr(t),xn));this.gh.add(this.gi)}if(t==="coaster"){let[r,a]=ke[i];this.gi.position.set(e+r*2,0,n+a*2),this.gi.rotation.y=i&1?gs:0}else this.put(this.gi,t,e,n,i)}ghostTrack(t,e,n,i){this.gt&&(this.s.remove(this.gt),this.gt.geometry.dispose(),this.gt=null),t&&(this.gt=new ue(al(Ss(e,t),n,i,1),xn),this.gt.frustumCulled=!1,this.s.add(this.gt))}head(t){if(this.arrow.visible=!!t,!t)return;let[e,n]=ke[t.d];this.arrow.position.set(t.x+e*.15,t.h+.1,t.z+n*.15),this.arrow.rotation.set(-Math.atan(es[t.s]),Math.atan2(e,n),0,"YXZ")}thumb(t,e){let n=new qs,i=new rn;n.add(new Js("#fff","#8a9a7a",2.2));let r=new js("#fff",2.2);r.position.set(3,6,4),n.add(r,i);let a=1,o=1;if(e){let m={x:0,z:0,d:0},M=Ss(m,e[1]),g=new ue(al(M,e[2],e[3],1),xn);i.add(g),g.geometry.computeBoundingBox()}else or[t]?or[t](i).f(1.2,t==="ship"||t==="tilt"||t==="swing"?.8:0,1,.3):i.add(new ue(jr(t),xn));let l=new yn().setFromObject(i),h=l.getCenter(new z),u=l.getSize(new z).length()*.5,f=new sn(28,4/3,.1,400);f.position.set(h.x+u*(e?1.5:2.15),h.y+u*(e?1.5:1.6),h.z+u*(e?1.7:2.4)),f.lookAt(h),this.R.setPixelRatio(1),this.R.setSize(144,108,!1);let c=this.R.shadowMap.enabled;this.R.setClearColor("#cfe6f2"),this.R.render(n,f);let d=cl(144,108,m=>m.drawImage(this.R.domElement,0,0));return this.junk(i),this.size(this.W,this.H,this.q),d.toDataURL()}render(){this.R.render(this.s,this.cam)}end(){this.s.traverse(t=>{t.geometry?.dispose?.()}),this.R.dispose(),this.R.forceContextLoss?.()}};var pi=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),$e=s=>(s<0?"-$":"$")+Math.abs(Math.round(s)).toLocaleString("en-US"),Ve=(s,t,e)=>Math.max(t,Math.min(e,s)),jg=`#tp{position:fixed;inset:0;z-index:20;background:#8fd0f4;color:#1c2440;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font:inherit}#tp canvas.v{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated}
#tp button{font:inherit;cursor:pointer;touch-action:manipulation;border:2px solid #10152a;border-radius:9px;background:#f4ead2;color:#1c2440;min-height:42px;padding:4px 10px;font-weight:700}#tp button.p{background:#ffd35c}#tp button.g{background:#5fd07a}#tp button.r{background:#e0505c;color:#fff}#tp button:disabled{opacity:.42}#tp button.on{background:#1c2440;color:#ffd35c}
#tp .top{position:absolute;left:calc(6px + env(safe-area-inset-left));right:calc(6px + env(safe-area-inset-right));top:calc(6px + env(safe-area-inset-top));display:flex;gap:5px;align-items:stretch}#tp .st{flex:1;min-width:0;background:#10152aee;color:#fff;border:2px solid #b9852b;border-radius:9px;display:flex;align-items:center;justify-content:space-around;gap:4px;padding:2px 6px;text-align:center;font-size:17px;line-height:1.05;cursor:pointer}#tp .st small{display:block;font-size:12px;color:#b9c4ea;font-weight:400}#tp .st b.neg{color:#ff9a9a}
#tp .bar{position:absolute;left:calc(6px + env(safe-area-inset-left));right:calc(6px + env(safe-area-inset-right));bottom:calc(7px + env(safe-area-inset-bottom));display:flex;gap:5px;justify-content:center}#tp .bar button{flex:1;max-width:120px;min-width:0;padding:4px 3px;font-size:16px;min-height:48px;box-shadow:0 2px 0 #10152a}
#tp .cam{position:absolute;right:calc(8px + env(safe-area-inset-right));top:calc(62px + env(safe-area-inset-top));display:grid;gap:6px}#tp .cam button{width:42px;height:42px;padding:0;font-size:24px;line-height:1;background:#10152ae0;color:#fff;border-color:#b9852b}
#tp .pan{position:absolute;left:50%;transform:translateX(-50%);width:min(560px,calc(100% - 12px));bottom:calc(6px + env(safe-area-inset-bottom));max-height:min(58%,520px);background:#f4ead2;border:3px solid #b9852b;border-radius:12px;box-shadow:0 0 0 2px #10152a;display:flex;flex-direction:column;z-index:3}#tp .pan>header{display:flex;align-items:center;gap:8px;padding:7px 8px 7px 13px;border-bottom:2px solid #e2d8bd}#tp .pan>header b{flex:1;font-size:21px;line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#tp .pan .bd{overflow-y:auto;padding:9px 12px 12px;touch-action:pan-y;font-size:17px;line-height:1.3;-webkit-overflow-scrolling:touch}#tp .pan h3{margin:13px 0 5px;font-size:18px}#tp .pan h3:first-child{margin-top:0}#tp .pan p{margin:0 0 9px}
#tp .tabs{display:flex;gap:5px;overflow-x:auto;padding-bottom:8px;touch-action:pan-x}#tp .tabs button{flex:1;white-space:nowrap;min-height:38px;font-size:16px}#tp .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:7px}#tp .gr button{display:flex;flex-direction:column;align-items:center;padding:3px 3px 5px;font-size:14px;line-height:1.1;background:#fffaf0;min-height:104px}#tp .gr img{width:84px;height:63px;object-fit:contain;image-rendering:pixelated;background:#cfe6f2;border-radius:6px;margin-bottom:3px}#tp .gr em{font-style:normal;color:#1f7a44;margin-top:auto}#tp .gr .no em{color:#b3303a}#tp .gr small{font-weight:400;font-size:12px;color:#5a6284}
#tp .rw{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #e2d8bd}#tp .rw span{flex:1;min-width:0}#tp .rw small{display:block;color:#5a6284;font-size:14px;line-height:1.15}#tp .rw button{min-width:42px;min-height:38px}#tp .rw .v{min-width:46px;text-align:center;font-weight:700;flex:none}#tp .bt{display:flex;flex-wrap:wrap;gap:7px;margin-top:11px}#tp .bt button{flex:1 1 auto}
#tp .mt{display:grid;grid-template-columns:92px 1fr auto;gap:3px 8px;align-items:center;font-size:16px}#tp .mt i{height:11px;border-radius:6px;background:#dccfae;overflow:hidden}#tp .mt i u{display:block;height:100%;border-radius:6px}#tp .ht{position:absolute;left:10px;right:58px;top:calc(62px + env(safe-area-inset-top));pointer-events:none;font-size:16px;line-height:1.25}#tp .ht span{display:inline-block;background:#10152ae8;color:#fff;border-radius:9px;padding:5px 10px}
#tp .ts{position:absolute;left:50%;transform:translateX(-50%);top:calc(108px + env(safe-area-inset-top));z-index:5;background:#10152af2;color:#fff;border:2px solid #ffd35c;border-radius:10px;padding:7px 13px;font-size:17px;line-height:1.2;max-width:calc(100% - 120px);text-align:center;pointer-events:none}#tp .bl{display:grid;gap:5px;padding:7px}#tp .bl>div{display:flex;gap:5px}#tp .bl button{flex:1;min-width:0;padding:2px;min-height:44px;font-size:15px;line-height:1.05;display:flex;align-items:center;justify-content:center}#tp .bl svg{width:30px;height:30px}#tp .bl .x{flex:1.5}
#tp .hud{position:absolute;left:0;right:0;bottom:calc(14px + env(safe-area-inset-bottom));display:flex;justify-content:center;align-items:flex-end;gap:10px;pointer-events:none}#tp .hud div{background:#10152ad8;color:#fff;border:2px solid #ffd35c;border-radius:10px;padding:5px 13px;text-align:center;font-size:25px;line-height:1;font-weight:700}#tp .hud small{display:block;font-size:12px;font-weight:400;color:#b9c4ea;margin-top:3px}#tp .hud button{pointer-events:auto}#tp input{font:inherit;width:100%;box-sizing:border-box;border:2px solid #1c2440;border-radius:8px;padding:7px 9px;background:#fff;color:#1c2440;user-select:text;-webkit-user-select:text}#tp .cl{display:flex;flex-wrap:wrap;gap:6px}#tp .cl button{width:38px;min-height:38px;padding:0}
#tp [hidden]{display:none!important}@media (max-height:480px){#tp .pan{left:auto;right:calc(6px + env(safe-area-inset-right));transform:none;width:min(360px,48vw);max-height:calc(100% - 66px)}#tp .cam{right:auto;left:calc(8px + env(safe-area-inset-left))}#tp .ht{left:60px;right:auto;max-width:40vw}#tp .ts{left:30%;max-width:40%}#tp .bl button{min-height:38px}}`,Qg='<canvas class="v"></canvas><div class="top"><div class="st" data-k="money"></div><button data-k="snd" aria-label="Sound"></button><button data-k="quit">Leave</button></div><div class="cam"><button data-k="yl" aria-label="Turn left">&#8634;</button><button data-k="yr" aria-label="Turn right">&#8635;</button><button data-k="zi" aria-label="Zoom in">+</button><button data-k="zo" aria-label="Zoom out">\u2212</button><button data-k="tilt" aria-label="Tilt the view">&#8693;</button></div><div class="ht"></div><div class="bar"></div><div class="ts" hidden></div><div class="hud" hidden></div>';var Xc=["#e0304a","#ff8a2a","#ffd35c","#3fae4a","#3aa08a","#4a8aff","#7a4ac8","#ff8ac0","#ffffff","#c98a4a","#58616e","#1c2440"],Un=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,rf={l:Un('<path d="M17 21c0-9-2-12-11-12M10 4 5 9l5 5"/>'),r:Un('<path d="M7 21c0-9 2-12 11-12M14 4l5 5-5 5"/>'),L:Un('<path d="M20 21C20 10 14 7 5 7M9 3 4 7l5 4"/><path d="M12 21h2" opacity=".5"/>'),R:Un('<path d="M4 21C4 10 10 7 19 7M15 3l5 4-5 4"/><path d="M10 21h2" opacity=".5"/>'),s:Un('<path d="M12 21V4M6 10l6-6 6 6"/>'),0:Un('<path d="M7 3v13l6 5M17 12v9h-9" />'),1:Un('<path d="M4 7l15 9M19 9v7h-7"/>'),2:Un('<path d="M3 12h17M14 6l6 6-6 6"/>'),3:Un('<path d="M4 17l15-9M12 8h7v7"/>'),4:Un('<path d="M6 21 15 5M8 5h8v8"/>'),o:Un('<path d="M3 20h9a7 7 0 1 0-5-12M12 20h9"/>'),b:Un('<path d="M3 15c5 0 4-8 9-8s4 10 9 10M3 9c3 0 4 3 5 5"/>')};function tx(s){let t=null,e=s,n=null,i=null,r=()=>{if(e)return null;if(!t)try{t=new(self.AudioContext||self.webkitAudioContext)}catch{return null}return t.state==="suspended"&&t.resume().catch(()=>{}),t},a=(o,l,h,u,f="square",c=0)=>{let d=r();if(!d)return;let m=d.createOscillator(),M=d.createGain(),g=d.currentTime+c;m.type=f,m.frequency.setValueAtTime(o,g),m.frequency.exponentialRampToValueAtTime(Math.max(20,l),g+h),M.gain.setValueAtTime(u,g),M.gain.exponentialRampToValueAtTime(8e-4,g+h),m.connect(M).connect(d.destination),m.start(g),m.stop(g+h+.02)};return{get off(){return e},mute(o){e=o,o&&t&&(t.close().catch(()=>{}),t=null,n=null)},wake:r,put(){a(240,120,.1,.12),a(520,520,.05,.05,"square",.05)},no(){a(170,110,.16,.1,"sawtooth")},tick(){a(700,500,.03,.04)},cash(){a(988,988,.07,.06),a(1319,1319,.16,.06,"square",.07)},win(){[523,659,784,1047].forEach((o,l)=>a(o,o,.16,.08,"square",l*.11))},clack(){a(320,140,.03,.05)},scream(){let o=620+Math.random()*420;a(o,o*1.5,.18,.03,"triangle"),a(o*1.5,o*.8,.5,.03,"triangle",.18)},wind(o){let l=e?null:r();if(l){if(!n){let h=l.createBuffer(1,l.sampleRate*2,l.sampleRate),u=h.getChannelData(0);for(let c=0;c<u.length;c++)u[c]=Math.random()*2-1;n=l.createBufferSource(),n.buffer=h,n.loop=!0;let f=n.f=l.createBiquadFilter();f.type="bandpass",f.Q.value=.6,i=l.createGain(),i.gain.value=0,n.connect(f).connect(i).connect(l.destination),n.start()}n.f.frequency.value=250+o*130,i.gain.value=Math.min(.16,o*o*.0016)}}}}function zy(s){let t=document.createElement("div");t.id="tp",t.innerHTML=`<style>${jg}</style>${Qg}`,document.body.append(t);let e=_=>t.querySelector(_),n=new ws(s.save||gl().save()),i=new xs(e("canvas.v"),n,s),r=tx(s.mute),a=!!s.ro;s.save||(n.name=s.name||"My Park",i.sign()),a&&(n.onGoal=null);let o=0,l=0,h=performance.now(),u=1,f=0,c=null,d=null,m="r",M={},g=0,x=0,v=0,E=0,T=null,I=[],S=null,p={park:n,view:i,inp:{x:0,y:0,rx:0,ry:0}},b=(_,R)=>{if(i.rd)return;let N=e(".ts");N.textContent=_,N.hidden=!1,g=2.6,R&&r.no()},P=_=>{let R=e(".ht"),N=_?`<span>${_}</span>`:"";R._h!==N&&(R._h=N,R.innerHTML=N)},A=_=>{a||c?.mv||(_||E<=0)&&(E=12,s.onSave?.(n.save(),{r:n.rating,g:n.in,n:n.name,c:n.objs.filter(R=>R.k==="coaster"&&R.S).length}))},U=_=>(_&&_!==" "&&b(_,1),!_);a||(n.onGoal=_=>{let R=Ni[_];b(`Goal done: ${R[0]}!${s.onGoal?.(_)||""}`),r.win(),g=4.2,A(1)});let F=()=>{i.ofs=d&&i.W<i.H?.85:c?.t==="lay"&&i.W<i.H?.55:0};function D(){d?.el.remove(),d=null,F()}function k(_,R,N,G,it){let bt=d?.id===_?d.el.querySelector(".bd").scrollTop:0;d?.el.remove();let gt=document.createElement("div");gt.className="pan",gt.innerHTML=`<header>${it?'<button data-k="back" aria-label="Back">&#9664;</button>':""}<b>${R}</b><button data-k="x" aria-label="Close">\xD7</button></header><div class="bd">${N}</div>`,t.append(gt),d={id:_,el:gt,back:it,wire:G},bt&&(gt.querySelector(".bd").scrollTop=bt),F(),dt()}let q=(_,R)=>M[_]||(M[_]=i.thumb(_,R));function J(_){_&&(m=_),ot(null);let N=`<div class="tabs">${[["r","Rides"],["c","Coasters"],["f","Food and shops"],["s","Scenery"]].map(([G,it])=>`<button data-k="tab" data-v="${G}" class="${G===m?"on":""}">${it}</button>`).join("")}</div>`;m==="c"?N+=`<div class="bt" style="margin:0 0 11px"><button class="g" data-k="own">Build my own coaster</button></div><h3>Ready to go</h3><div class="gr">${Object.entries(dl).map(([G,it])=>{let bt=Li(it[1])+800;return`<button data-k="pre" data-v="${G}" class="${n.cash<bt?"no":""}"><img src="${q("c_"+G,it)}" alt="">${it[0]}<em>${$e(bt)}</em></button>`}).join("")}</div>`:N+=`<div class="gr">${Kc[m].map(G=>{let it=ee[G];return`<button data-k="pick" data-v="${G}" class="${n.cash<it.c?"no":""}"><img src="${q(G)}" alt="">${it.n}${it.g==="r"?`<small>Fun ${it.E.toFixed(1)}</small>`:""}<em>${$e(it.c)}</em></button>`}).join("")}</div>`,k("build","Build",N)}let W=_=>`<div class="mt">${[["Excitement",_.E,"#3fae4a"],["Intensity",_.I,_.I>10?"#e0304a":"#ff8a2a"],["Nausea",_.N,"#8a9a2a"]].map(([R,N,G])=>`<span>${R}</span><i><u style="width:${Math.min(100,N*10)}%;background:${G}"></u></i><b>${N.toFixed(2)}</b>`).join("")}</div>`;function Q(_){if(!n.by.has(_.id))return D();if(_.g==="s"){let zt=d?.sure;k("info",ee[_.k].n,`<div class="bt" style="margin-top:0"><button class="p" data-k="move">Move it</button><button data-k="turn">Turn it</button><button class="r" data-k="sell">${zt===_.id?"Tap again to remove":"Remove"}</button></div>`),d.o=_,d.sure=zt;return}let R=ee[_.k],N=_.k==="coaster",G=N?_.S:_,it=N?pi(_.name):R.n,bt=_.g==="r"||R.p>0,Rt=`<p><b>${_.open?_.brk?"Broken down":_.g==="r"&&!n.reach(_)?"Guests cannot get here yet. It needs a path":_.g==="r"?`${_.st?`${_.on} riding`:"Loading"}, ${_.q.length} waiting`:n.reach(_)?"Open":"Guests cannot get here yet. It needs a path":"Closed"}</b>${R?.t?". "+R.t+".":""}</p>`;_.g==="r"&&(Rt+=G?W(G):"<p>This track is not finished yet. Join it back up to the station and test it.</p>"),N&&G&&(Rt+=`<p style="margin-top:9px">${G.mph} mph top speed, ${G.hi} ft high, ${G.drop} ft biggest drop, ${G.len.toLocaleString()} ft long${G.inv?`, upside down ${G.inv} time${G.inv>1?"s":""}`:""}${G.air>.3?`, ${G.air.toFixed(1)} seconds of airtime`:""}.</p>`),_.g==="r"&&_.brk&&!n.staff.mec&&(Rt+="<p><b>Hire a mechanic</b> to fix it, or pay for a repair now.</p>"),!a&&bt&&(Rt+=`<div class="rw" style="margin-top:8px"><span>Price<small>${_.g==="r"?`Guests think about ${$e(Math.max(1,(_.E||0)*1.45+1.6))} is fair`:`Usually ${$e(R.p)}`}</small></span><button data-k="pr" data-v="-1" aria-label="Lower price">\u2212</button><div class="v">${_.p?"$"+_.p:"Free"}</div><button data-k="pr" data-v="1" aria-label="Raise price">+</button></div>`),Rt+=`<p style="margin-top:9px">${_.n.toLocaleString()} ${_.g==="r"?"riders":"customers"} so far, ${$e(_.inc)} earned.</p><div class="bt">${_.g==="r"&&(!N||G)?'<button class="p" data-k="ride">Ride it</button>':""}${a?"":`${(!N||G)&&!n.reach(_)?'<button class="g" data-k="lk">Build a path to it</button>':""}${!N||G?`<button data-k="tog">${_.open?"Close it":"Open it"}</button>`:""}${_.brk?'<button class="g" data-k="fix">Repair for $250</button>':""}${N?'<button data-k="edit">Change the track</button><button data-k="paint">Name and colors</button>':""}<button data-k="move">Move it</button><button class="r" data-k="sell">${d?.sure===_.id?"Tap again to remove":"Remove"}</button>`}</div>`;let Ot=d?.sure;k("info",it,Rt),d.o=_,d.sure=Ot}function $(_){k("paint",pi(_.name),`<h3>Name</h3><input maxlength="22" value="${pi(_.name)}" aria-label="Coaster name"><h3>Track</h3><div class="cl">${Xc.map(N=>`<button data-k="c0" data-v="${N}" style="background:${N}" aria-label="Track color ${N}">${_.col[0]===N?"\u2713":""}</button>`).join("")}</div><h3>Supports and seats</h3><div class="cl">${Xc.map(N=>`<button data-k="c1" data-v="${N}" style="background:${N}" aria-label="Support color ${N}">${_.col[1]===N?"\u2713":""}</button>`).join("")}</div><div class="bt"><button data-k="wood">${_.wd?"Change to steel":"Change to wood"}</button><button class="p" data-k="back">Done</button></div>`,null,()=>Q(_)),d.o=_;let R=d.el.querySelector("input");R.addEventListener("input",()=>{_.name=R.value.trim()||"New Coaster"})}function nt(){let _=Di[n.land+1],R=Ni.filter((G,it)=>n.gbits>>it&1).length;k("park",pi(n.name),`<div class="tabs"><button data-k="goals">Goals ${R}/${Ni.length}</button><button data-k="staff">Staff</button><button data-k="walk">Walk around</button></div>${a?"":`<h3>Park name</h3><input maxlength="20" value="${pi(n.name)}" aria-label="Park name">`}<div class="rw" style="margin-top:8px"><span>Entry fee<small>Too high and fewer people come</small></span>${a?"":'<button data-k="fee" data-v="-1" aria-label="Lower the fee">\u2212</button>'}<div class="v">${n.fee?"$"+n.fee:"Free"}</div>${a?"":'<button data-k="fee" data-v="1" aria-label="Raise the fee">+</button>'}</div>
  ${a?"":`<div class="rw"><span>More land<small>${_?`${_[0]} by ${_[0]} tiles`:"You own all of it"}</small></span>${_?`<button class="g" data-k="land" ${n.cash<_[1]?"disabled":""}>${$e(_[1])}</button>`:""}</div>`}<h3>How it is going</h3><div class="mt">${[["Happiness",(n.hap||70)/10,"#3fae4a"],["Clean",10-Math.min(10,(n.dirt||0)*16),"#4a8aff"],["Scenery",Math.min(10,n.beauty/13),"#ff8ac0"]].map(([G,it,bt])=>`<span>${G}</span><i><u style="width:${it*10}%;background:${bt}"></u></i><b>${Math.round(it*10)}%</b>`).join("")}</div><p style="margin-top:9px">${n.total.toLocaleString()} guests so far. ${$e(n.earned)} earned, ${$e(n.spent)} spent.</p>${xt()}${a?"":'<div class="bt"><button data-k="how">How to play</button><button data-k="reset">'+(d?.sure==="reset"?"Tap again to wipe this park":"Start over")+"</button></div>"}`);let N=d.el.querySelector("input");N?.addEventListener("input",()=>{n.name=N.value.trim()||"My Park",i.sign()})}let xt=()=>{let _={};for(let N of n.gs)_[N.th]=(_[N.th]||0)+1;let R=Object.entries(_).sort((N,G)=>G[1]-N[1]).slice(0,5);return R.length?`<h3>What guests are saying</h3>${R.map(([N,G])=>`<div class="rw"><span>${pi(N)}</span><div class="v">${G}</div></div>`).join("")}`:""};function At(){k("goals","Goals",`<p>Each goal pays Hall of Fame coins once.</p>${Ni.map((_,R)=>`<div class="rw"><span>${_[0]}</span><div class="v" style="${n.gbits>>R&1?"color:#1f7a44":""}">${n.gbits>>R&1?"Done":_[1]+" coins"}</div></div>`).join("")}`,null,nt)}function Gt(){k("staff","Staff",`${Object.entries(ml).map(([_,[R,N,G]])=>`<div class="rw"><span>${R}<small>${G}. $${N} a minute each</small></span><button data-k="hire" data-v="${_}" data-d="-1" ${n.staff[_]?"":"disabled"} aria-label="Let one ${R} go">\u2212</button><div class="v">${n.staff[_]}</div><button data-k="hire" data-v="${_}" data-d="1" ${n.staff[_]>7?"disabled":""} aria-label="Hire a ${R}">+</button></div>`).join("")}`,null,nt)}function Z(){k("how","How to play",`<p><b>Build rides next to a path.</b> Guests walk in at the gate and only find rides, food and restrooms that touch a path.</p><p><b>Look around.</b> ${s.touch?"Drag to move, pinch to zoom, twist to turn.":"Drag to move, scroll to zoom, hold the right mouse button to turn. W A S D works too."}</p><p><b>Coasters.</b> Put down a ready-made one, or build your own piece by piece. Start with a hill, and the train needs each hill after it to be lower. Press Finish and the track finds its own way home.</p><p><b>Keep guests happy.</b> They need food, drinks, restrooms, benches and trash cans. Janitors sweep up and mechanics fix broken rides.</p><p><b>Tap anything</b> to see how it is doing, change the price or ride it.</p><p>Park money stays in the park. Goals pay real Hall of Fame coins.</p>`,null,nt)}function ot(_){ce(),c=_,i.lh=0,i.ghost(null),i.tiles([],1),i.head(null),i.ghostTrack(null),i.mark.visible=!1,I=[],(!_||_.t!=="lay")&&(i.ts=null),F(),dt(),_&&D(),wt()}function dt(){let _=e(".bar"),R="";if(i.rd||i.wk){_.innerHTML="",_.hidden=!0;return}_.hidden=!!d||c?.t==="lay";let N=`<button data-k="spd">${["Paused","1x speed","2x speed","4x speed"][[0,1,2,4].indexOf(u)]}</button>`;if(a)R=`<button data-k="park">Park</button><button data-k="walk">Walk</button>${N}`;else if(!c)R=`<button class="p" data-k="build">Build</button><button data-k="path">Paths</button><button data-k="del">Erase</button><button data-k="park">Park</button>${N}`;else if(c.t==="path"||c.t==="del")R=`<button data-k="mv" class="${c.mv?"on":""}">${c.mv?"Moving view":"Move view"}</button>${c.t==="path"&&I.length?'<button data-k="un">Undo</button>':""}<button class="p" data-k="done">Done</button>`;else{let G=c.t==="put"&&ee[c.k].g==="s";R=`<button data-k="done">${G?"Done":"Cancel"}</button><button data-k="rot">Turn it</button>${G?"":`<button class="g" data-k="ok" ${c.bad?"disabled":""}>Put it here</button>`}`}_.innerHTML=R,c?.t==="lay"&&!(d&&d.id!=="lay")&&Le()}function wt(){if(!c)return P(a&&!i.rd&&!i.wk?`Visiting <b>${pi(n.name)}</b>. Tap a ride to try it`:"");if(c.t==="path")return P(c.mv?"Drag to move the view":`Drag to draw a path. $${rs} a tile`);if(c.t==="del")return P("Tap a path or an object to remove it. You get half the money back");if(c.t==="lay")return;if(c.t==="put"){let G=ee[c.k],it=c.r&1?G.d:G.w,bt=c.r&1?G.w:G.d,gt=Math.round(c.x-it/2),Rt=Math.round(c.z-bt/2);c.ax=gt,c.az=Rt;let Ot=n.no(c.k,gt,Rt,c.r)||(!c.mv&&n.cash<G.c?"Not enough money":"");i.ghost(c.k,gt,Rt,c.r),i.tiles(n.foot(c.k,gt,Rt,c.r).map(([qt,ge])=>[qt,ge]),!Ot);let zt=!Ot&&G.g!=="s"&&!Bt(c.k,gt,Rt,c.r);P(Ot?Ot+(Ot==="Not enough money"?"":". Drag it somewhere clear"):c.mv?"Drag it where you want it, then tap Put it here":G.g==="s"?`Tap to place: ${G.n}, ${$e(G.c)}`:zt?"Not next to a path yet. Drag it beside one, or add a path after":`${G.n}, ${$e(G.c)}. Drag it to move it`),c.bad!==Ot&&(c.bad=Ot,dt());return}let _=ft();c.s=_;let R="",N=[];if(c.t==="pre"){let G=Qe(_,c.d[1]),it=Xe(Bn+c.d[1]),bt=new Map;it.forEach((Ot,zt)=>{for(let[qt,ge]of On(G[zt],Ot)){let Ue=bt.get(qt);bt.set(qt,Ue?[Math.min(Ue[0],ge[0]),Math.max(Ue[1],ge[1])]:[ge[0],ge[1]])}}),R=n.noStation(_);for(let[Ot,zt]of bt){let qt=n.freeTrack(new Map([[Ot,zt]]),-1),[ge,Ue]=Ot.split(",").map(Number);qt&&!R&&(R=qt),N.push([ge,Ue,0,qt?"#ff4a5a":zt[0]<1.15?"#7affa0":"#c8f0ff"])}for(let[Ot,zt]of n.stTiles(_))N.push([Ot,zt,0,R?"#ffb0b0":"#ffe95a"]);let gt=c.mv?0:Li(c.d[1])+800;!R&&n.cash<gt&&(R="Not enough money");let Rt=[_.x,_.z,_.d].join();c.gk!==Rt&&(c.gk=Rt,i.ghostTrack(c.d[1],_,c.d[2],c.d[3])),P(R?R+". Drag it somewhere clear":`${pi(c.d[0])}${gt?", "+$e(gt):""}. Drag it to move it`)}else{R=n.noStation(_)||(n.cash<800?"Not enough money":"");for(let[G,it]of n.stTiles(_))N.push([G,it]);P(R?R+". Drag it somewhere clear":"This is the station, $800. Drag it to move it. The track starts at the arrow")}i.ghost("coaster",_.x,_.z,_.d),i.head({...bs(_),x:_.x+ke[_.d][0]*4,z:_.z+ke[_.d][1]*4}),i.tiles(N,!R),c.bad!==R&&(c.bad=R,dt())}let ft=()=>{let[_,R]=ke[c.r],N=Math.floor(c.x-_*2),G=Math.floor(c.z-R*2);return{x:_?N+(_<0?1:0):N+.5,z:R?G+(R<0?1:0):G+.5,d:c.r}},Bt=(_,R,N,G)=>n.foot(_,R,N,G).some(([it,bt])=>[[0,1],[1,0],[0,-1],[-1,0]].some(([gt,Rt])=>n.at(it+gt,bt+Rt)===1));function re(){if(!c||c.bad){c&&b(c.bad,1);return}if(c.t==="put"){let _=c.k;if(U(n.add(_,c.ax,c.az,c.r,!!c.mv))){r.put();let R=n.last;if(c.mv){Ut(R,c.mv),R.open=c.mv.open,R.p=c.mv.p,c.mv=null,ot(null),Q(R),A(1);return}if(ee[_].g==="s"){wt();return}i.burst(R.x+1,1,R.z+1,14),ot(null),Q(R),A(1)}}else if(c.t==="stn"){let _=c.s,R=n.objs.filter(N=>N.k==="coaster").length+1;U(n.station(_,"Coaster "+R,[Xc[R*5%8],"#ffffff"]))&&(r.put(),Qt(n.last))}else if(c.t==="pre"){let _=c.d,R=c.s,N=c.mv;if(!U(n.station(R,_[0],_[2],!!N)))return;let G=n.last;G.wd=_[3]?1:0,G.own=0;let it=_[1]?n.lay(G,Xe(_[1]),!!N):"";if(it){n.del(G.id,1),N||(n.cash+=800),b(it,1);return}N&&Ut(G,N),kn(G.s,G.t)&&n.test(G),N?(G.p=N.p,G.open=G.S?N.open:0,c.mv=null):G.open=1,r.win(),i.burst(R.x,2,R.z,40),ot(null),Q(G),A(1)}}let Ut=(_,R)=>{for(let N of["n","inc","age","brk","pset","own","runs"])_[N]=R[N];R.k==="coaster"&&(_.name=R.name)};function ce(){let _=c,R=_?.mv;if(!R)return;_.mv=null;let N="";if(R.k==="coaster"){if(N=n.station(R.s,R.name,R.col,1),!N){let G=n.last;G.wd=R.wd,R.t&&n.lay(G,Xe(R.t),1),Ut(G,R),kn(G.s,G.t)&&n.test(G),G.p=R.p,G.open=G.S?R.open:0}}else N=n.add(R.k,R.x,R.z,R.r,1),N||(Ut(n.last,R),n.last.p=R.p,n.last.open=R.open);n.pv++}function me(){let _=c.x,R=c.z,N=c.t==="put"?ee[c.k]:null,G=null,it=null;if(c.t==="pre"){let gt=ft(),Rt=Qe(gt,c.d[1]),Ot=new Map;Xe(Bn+c.d[1]).forEach((zt,qt)=>{for(let[ge,Ue]of On(Rt[qt],zt)){let Ji=Ot.get(ge);Ot.set(ge,Ji?[Math.min(Ji[0],Ue[0]),Math.max(Ji[1],Ue[1])]:[...Ue])}}),it={s:gt,L:[...Ot].map(([zt,qt])=>[...zt.split(",").map(Number),qt])}}let bt=(gt,Rt)=>{if(c.x=gt,c.z=Rt,N){let zt=c.r&1?N.d:N.w,qt=c.r&1?N.w:N.d,ge=Math.round(gt-zt/2),Ue=Math.round(Rt-qt/2);return n.no(c.k,ge,Ue,c.r)?0:Bt(c.k,ge,Ue,c.r)?2:1}let Ot=ft();if(n.noStation(Ot))return 0;if(it){let zt=Math.round(Ot.x-it.s.x),qt=Math.round(Ot.z-it.s.z);if(n.freeTrack(new Map(it.L.map(([ge,Ue,Ji])=>[ge+zt+","+(Ue+qt),Ji])),-1))return 0}return n.stTiles(Ot).some(([zt,qt])=>[[0,1],[1,0],[0,-1],[-1,0]].some(([ge,Ue])=>n.at(zt+ge,qt+Ue)===1))?2:1};for(let gt=0;gt<26;gt++){for(let Rt=-gt;Rt<=gt;Rt++)for(let[Ot,zt]of gt?[[Rt,-gt],[Rt,gt],[-gt,Rt],[gt,Rt]]:[[0,0]]){let qt=bt(_+Ot,R+zt);if(qt===2||qt&&gt>9&&!G){if(G=[_+Ot,R+zt],qt===2){i.goto9=G;return}}else qt&&!G&&(G=[_+Ot,R+zt])}if(G&&gt>14)break}G?([c.x,c.z]=G,i.goto9=G):(c.x=_,c.z=R)}function Qt(_){ot({t:"lay",o:_,sl:3,sp:"-",hist:[]});let R=Qe(_.s,_.t),N=R[R.length-1];c.sl=_.t?N.s:3,de()}let Se=()=>{let _=Qe(c.o.s,c.o.t);return _[_.length-1]};function de(){if(c?.t!=="lay")return;let _=c.o,R=kn(_.s,_.t),N=Se();i.head(R?null:N),R||(i.goto9=[N.x,N.z]),i.lh=R?0:N.h*.9,i.tiles(n.stTiles(_.s).map(([G,it])=>[G,it,0,"#ffe95a"]),1),R&&!_.S?P("The track joins up. Now test it"):R||P(_.t?`${Math.round(N.h*ys)} ft high${N.h>=dr-1?". That is as high as it goes":""}`:"Build a hill first. Pick a slope, then a direction"),Le()}function Le(){if(c?.t!=="lay")return;let _=c.o,R=kn(_.s,_.t),N=(gt,Rt)=>`<button data-k="sl" data-v="${gt}" class="${c.sl===gt?"on":""}" aria-label="${Rt}">${rf[gt]}</button>`,G=(gt,Rt)=>`<button data-k="ly" data-v="${gt}" class="p" aria-label="${Rt}">${rf[gt]}</button>`,it=(gt,Rt)=>`<button data-k="sp" data-v="${gt}" class="${c.sp===gt?"on":""}">${Rt}</button>`;d?.el.remove();let bt=document.createElement("div");bt.className="pan",bt.innerHTML=`<div class="bl">${R?"":`<div>${N(0,"Steep down")}${N(1,"Down")}${N(2,"Level")}${N(3,"Up")}${N(4,"Steep up")}</div><div>${G("L","Wide left turn")}${G("l","Left turn")}${G("s","Straight")}${G("r","Right turn")}${G("R","Wide right turn")}${G("o","Loop")}${G("b","Corkscrew")}</div><div>${it("c","Chain lift")}${it("b","Boost")}${it("k","Brakes")}</div>`}<div><button data-k="tu" ${_.t?"":"disabled"}>Undo</button>${R?`<button class="x g" data-k="tt">${_.S?"Ratings":"Test it"}</button>`:`<button class="x g" data-k="tf" ${_.t.length<12?"disabled":""}>Finish it for me</button>`}<button data-k="te">${R&&_.S?"Done":"Later"}</button></div></div>`,t.append(bt),d={id:"lay",el:bt,keep:1},i.ofs=i.W<i.H?.5:0}function he(_){let R=c.o,N=Se();if((_==="s"||is(_))&&is(_)&&(c.sl===0||c.sl===4))return b("Turns only work level or on a gentle slope",1);let G=ul(N,_,c.sl);if(!G)return b(N.h<1.2&&c.sl<2?"It is too close to the ground":N.h>dr-1.4?"That is as high as it goes":"It cannot go that way from here",1);let it=N.s>2||c.sl>2,bt=c.sp!=="-"?c.sp:it&&He(R)?"c":"-",gt=G.map(Ot=>Ot[0]==="o"||Ot[0]==="b"?Ot:Ot.slice(0,2)+bt),Rt=n.lay(R,gt);if(Rt)return b(Rt,1);c.hist.push(gt.length),(_==="o"||_==="b"||is(_)&&c.sl!==Se().s)&&(c.sl=Se().s),r.put(),i.ts=null,de()}let He=_=>{let R=Qe(_.s,_.t);return!R.some((N,G)=>G&&N.h<R[G-1].h-.01)&&!/b$|..b/.test(Xe(_.t).filter(N=>N[2]==="b").join(""))};function Oe(){let _=c.o;b("Looking for a way home..."),setTimeout(()=>{if(c?.o!==_)return;let R=fl(_.s,_.t,G=>!n.freeTrack(G,_.id));if(R===null)return b("No way home from here. Undo a few pieces, or turn back toward the station",1);let N=n.lay(_,Xe(R));if(N)return b(N,1);c.hist.push(R.length/3),r.put(),de(),Ye()},40)}function Ye(){let _=c.o;if(_.S)return Ze(_);let R=n.test(_);if(!R.ok)return i.mark.visible=!!R.where,R.where&&(i.mark.position.set(R.where.x,R.where.y+1,R.where.z),i.goto9=[R.where.x,R.where.z]),P(`<b>${R.why}</b> ${R.hint||""}`),r.no(),Le();i.mark.visible=!1,i.ts={o:_,tl:R.tl,t:0},r.win(),Ze(_)}function Ze(_){let R=_.S;k("card",`${pi(_.name)}: tested`,`${W(R)}<p style="margin-top:9px">${R.E>=8?"This one will have a line out the gate.":R.E>=6?"Guests are going to love it.":R.E>=4?"A solid ride.":"It works, but it is a little dull. Try more speed, drops and turns."} ${R.I>10?"<b>It is too intense, so most guests will be scared to ride it.</b> Make the turns wider or the drops smaller.":""}</p><p>${R.mph} mph, ${R.hi} ft high, ${R.drop} ft drop, ${R.len.toLocaleString()} ft long${R.inv?`, upside down ${R.inv} time${R.inv>1?"s":""}`:""}. Strongest force ${R.maxG.toFixed(1)} G.</p><div class="bt"><button class="p" data-k="cr">Ride it first</button><button class="g" data-k="co">Open to guests</button><button data-k="ck">Change it</button></div>`),d.o=_}function Ke(_){if(i.rd)return;let R=_.k==="coaster";D(),e(".ts").hidden=!0;let N=c;i.rd={o:_,t:0,dur:R?_.S.time+.4:ee[_.k].dur,t0:N,cs:R},e(".cam").hidden=e(".top").hidden=!0,e(".ht").hidden=!0,e(".hud").hidden=!1,e(".hud").innerHTML=`${R?'<div id="mh">0<small>mph</small></div><div id="gf">1.0<small>G</small></div>':""}<button class="p" data-k="off">Get off</button>`,i.arrow.visible=!1,i.hl.count=0,dt(),R&&!a&&(n.flag.rode=1),R&&s.onRide?.()}function B(){let _=i.rd;i.wk&&(i.wk=null),i.rd=null,r.wind(0),e(".cam").hidden=e(".top").hidden=e(".ht").hidden=!1,e(".hud").hidden=!0,dt(),_&&(_.t0?.t==="lay"?(de(),_.o.S&&Ze(_.o)):Q(_.o)),wt()}function _n(){D(),ot(null),i.wk={x:30,z:55.4,a:Math.PI,b:0},e(".cam").hidden=e(".top").hidden=!0,e(".ht").hidden=!1,P(s.touch?"Left thumb walks, right thumb looks":"W A S D or arrows to walk, drag to look"),e(".hud").hidden=!1,e(".hud").innerHTML='<button class="p" data-k="off">Stop walking</button>',dt()}function Ae(_){let R=i.wk,N=0,G=0;C&&(N=Ve((C.x-C.x0)/46,-1,1),G=Ve((C.y0-C.y)/46,-1,1)),N+=(K.d||K.ArrowRight?1:0)-(K.a||K.ArrowLeft?1:0)+p.inp.x,G+=(K.w||K.ArrowUp?1:0)-(K.s||K.ArrowDown?1:0)-p.inp.y,R.a-=p.inp.rx*_*2.4,R.b=Ve(R.b-p.inp.ry*_*1.6,-.9,1.1);let it=Math.hypot(N,G);if(it>.08){let bt=2.7*Math.min(1,it)*_/Math.max(1,it),gt=(Math.sin(R.a)*G-Math.cos(R.a)*N)*bt,Rt=(Math.cos(R.a)*G+Math.sin(R.a)*N)*bt,Ot=(zt,qt)=>{if(!Cn(n.land,Math.floor(zt),Math.floor(qt)))return 0;if(n.at(Math.floor(zt),Math.floor(qt))!==2)return 1;let Ue=n.by.get(n.oid[Math.floor(qt)*60+Math.floor(zt)]);return Ue&&/flow|lamp|flag/.test(Ue.k)};Ot(R.x+gt*3,R.z)&&(R.x+=gt),Ot(R.x,R.z+Rt*3)&&(R.z+=Rt)}}let ie={build(){J()},tab(_){J(_)},x(){if(d?.id==="card"&&c)return d.el.remove(),d=null,de();if(c?.t==="lay")return ie.te();D(),dt()},back(){let _=d?.back;d?.id==="paint"&&(n.dirty=1,A()),_?_():D()},pick(_){ot({t:"put",k:_,x:i.tx,z:i.tz,r:0}),ee[_].g!=="s"&&me(),wt()},move(){let _=d.o,R=_.k==="coaster",N=R?[_.s.x+ke[_.s.d][0]*2,_.s.z+ke[_.s.d][1]*2]:(bt=>[bt.reduce((gt,Rt)=>gt+Rt[0]+.5,0)/bt.length,bt.reduce((gt,Rt)=>gt+Rt[1]+.5,0)/bt.length])(n.foot(_.k,_.x,_.z,_.r)),G={..._,rd:[]},it=n.cash;n.del(_.id,1),n.cash=it,ot(R?{t:"pre",d:[_.name,_.t,_.col,_.wd],x:N[0],z:N[1],r:_.s.d,mv:G}:{t:"put",k:_.k,x:N[0],z:N[1],r:_.r,mv:G}),wt()},own(){ot({t:"stn",x:i.tx,z:i.tz,r:0}),me(),wt()},pre(_){ot({t:"pre",d:dl[_],x:i.tx,z:i.tz,r:0}),me(),wt()},path(){ot({t:"path"}),wt()},del(){ot({t:"del"}),wt()},mv(){c.mv=!c.mv,dt(),wt()},done(){ot(null),wt(),A(1)},rot(){c&&c.r!==void 0&&(c.r=c.r+1&3,c.gk="",r.tick(),wt())},ok(){re()},un(){let _=I.pop();if(_)for(let[R,N]of _)n.path(R,N,0)===""&&(n.cash+=rs-2);dt()},park(){d?.id==="park"&&!d.el||nt()},goals(){At()},staff(){Gt()},walk(){_n()},how(){Z()},money(){nt()},spd(){u=[1,2,4,0][[0,1,2,4].indexOf(u)],dt()},quit(){p.stop(),s.onQuit?.()},snd(){let _=!r.off;r.mute(_),s.onMute?.(_),De(1)},yl(){i.yaw-=Math.PI/4},yr(){i.yaw+=Math.PI/4},zi(){i.dist=Ve(i.dist*.8,7,70)},zo(){i.dist=Ve(i.dist*1.25,7,70)},tilt(){i.pit=i.pit>1.1?.42:i.pit<.6?.82:1.35},fee(_){n.fee=Ve(n.fee+ +_,0,60),r.tick(),nt()},land(){let _=Di[n.land+1];!_||n.cash<_[1]||(n.pay(_[1]),n.land++,i.land(),n.pv++,n.dirty=1,r.win(),nt(),A(1))},hire(_,R){n.staff[_]=Ve(n.staff[_]+ +R.dataset.d,0,8),r.tick(),Gt(),A()},reset(){if(d.sure!=="reset"){d.sure="reset";let G=d;nt(),d.sure="reset";return}let _=n.gbits,R=n.name,N=new ws(gl().save());for(let G of Object.keys(N))n[G]=N[G];n.gbits=_,n.name=R,n.dirty=1,i.land(),D(),b("A fresh start"),A(1),dt()},pr(_){let R=d.o;R.p=Ve(R.p+ +_,0,50),R.pset=1,r.tick(),Q(R)},tog(){let _=d.o;_.open=_.open?0:1,n.pv++,Q(_),A(1)},turn(){let _=d.o;ee[_.k].w===ee[_.k].d&&(_.r=_.r+1&3),n.dirty=1,r.tick()},lk(){let _=d.o,R=n.link(_);if(!R)return b("There is no room for a path. Clear some space first",1);let N=R.length*rs;if(n.cash<N)return b(`That path costs ${$e(N)}`,1);for(let[G,it]of R)n.path(G,it,1);r.put(),b(`Path built for ${$e(N)}`),Q(_),A(1)},fix(){let _=d.o;if(n.cash<250)return b("Not enough money",1);n.pay(250),_.brk=0,_.age=0,r.cash(),Q(_)},sell(){let _=d.o;if(d.sure!==_.id)return d.sure=_.id,Q(_);n.del(_.id),r.cash(),D(),dt(),A(1)},ride(){Ke(d.o)},edit(){let _=d.o;_.open=0,Qt(_)},paint(){$(d.o)},c0(_){let R=d.o;R.col=[_,R.col[1]],n.dirty=1,$(R)},c1(_){let R=d.o;R.col=[R.col[0],_],n.dirty=1,$(R)},wood(){let _=d.o;_.wd=_.wd?0:1,n.dirty=1,$(_)},sl(_){c.sl=+_,r.tick(),Le()},sp(_){c.sp=c.sp===_?"-":_,r.tick(),Le()},ly(_){he(_)},tu(){let _=c.o,R=c.hist.pop()||1;for(let N=0;N<R;N++)n.undo(_);c.sl=_.t?Se().s:3,i.mark.visible=!1,i.ts=null,r.tick(),de()},tf(){Oe()},tt(){Ye()},te(){let _=c.o;if(!_.t){n.del(_.id,1),n.cash+=800,ot(null),D(),dt(),wt();return}d?.el.remove(),d=null,ot(null),_.S&&!_.open&&(_.open=1),Q(_),A(1)},cr(){Ke(d.o)},co(){let _=d.o;_.open=1,n.pv++,i.burst(_.s.x,2,_.s.z,40),r.win(),ot(null),Q(_),A(1)},ck(){d.el.remove(),d=null,de()},off(){B()}};t.addEventListener("click",_=>{let R=_.target.closest("[data-k]");!R||R.disabled||(r.wake(),ie[R.dataset.k]?.(R.dataset.v,R))}),t.addEventListener("contextmenu",_=>_.preventDefault());let lt=new Map,be=null,Ft=null,It=null,C=null,y=null,V=0,st=0,K={},ut=e("canvas.v"),ht=_=>[_.clientX,_.clientY],tt=(_,R)=>{let N=i.ground(_,R);return N&&[Math.floor(N[0]),Math.floor(N[1])]},et=(_,R)=>{let N=tt(_,R);if(!N)return;let G=T.l||N,it=Math.max(1,Math.abs(N[0]-G[0])+Math.abs(N[1]-G[1])),[bt,gt]=G,Rt=(Ot,zt)=>{let qt=Ot+","+zt;if(!T.s.has(qt)){if(T.s.add(qt),c.t==="path"){let ge=n.path(Ot,zt,1);ge===""?(T.L.push([Ot,zt]),r.tick()):ge!==" "&&!T.w&&(T.w=1,b(ge,1))}else if(n.at(Ot,zt)===1){let ge=n.path(Ot,zt,0);ge===""?r.tick():ge!==" "&&b(ge,1)}}};Rt(bt,gt);for(let Ot=0;Ot<it;Ot++)bt!==N[0]&&(gt===N[1]||Math.abs(N[0]-bt)>=Math.abs(N[1]-gt))?bt+=Math.sign(N[0]-bt):gt!==N[1]&&(gt+=Math.sign(N[1]-gt)),Rt(bt,gt);T.l=N},pt=_=>{if(!o&&(r.wake(),ut.setPointerCapture?.(_.pointerId),lt.set(_.pointerId,[...ht(_),_.button]),d&&!d.keep&&!c&&(D(),dt()),!i.rd)){if(i.wk){let R={id:_.pointerId,x0:_.clientX,y0:_.clientY,x:_.clientX,y:_.clientY};_.pointerType!=="mouse"&&_.clientX<i.W*.5&&!C?C=R:y=R;return}if(V=0,lt.size===2){st=1,T=null,be=null;let[R,N]=[...lt.values()];It={d:Math.hypot(R[0]-N[0],R[1]-N[1]),a:Math.atan2(N[1]-R[1],N[0]-R[0]),z:i.dist,y:i.yaw,p:i.pit,cy:(R[1]+N[1])/2,g:i.ground((R[0]+N[0])/2,(R[1]+N[1])/2)};return}st=0,It={x:_.clientX,y:_.clientY,g:i.ground(...ht(_)),b:_.button},be=!_.button&&It.g&&rt(...ht(_))?[c.x-It.g[0],c.z-It.g[1]]:null,be&&(i.goto9=null),c&&(c.t==="path"||c.t==="del")&&!c.mv&&!_.button&&(T={s:new Set,L:[],l:null},c.t==="path"&&et(...ht(_)))}},Ct=_=>{if(o||i.rd)return;let R=lt.get(_.pointerId);if(i.wk){C?.id===_.pointerId&&(C.x=_.clientX,C.y=_.clientY),y?.id===_.pointerId&&(i.wk.a-=(_.clientX-y.x)*.006,i.wk.b=Ve(i.wk.b-(_.clientY-y.y)*.005,-.9,1.1),y.x=_.clientX,y.y=_.clientY);return}if(!R){if(_.pointerType==="mouse"&&c&&c.r!==void 0&&c.t!=="lay"&&_.target===ut){let it=i.ground(...ht(_));it&&(c.x=it[0],c.z=it[1],wt())}return}let N=_.clientX-R[0],G=_.clientY-R[1];if(R[0]=_.clientX,R[1]=_.clientY,V+=Math.abs(N)+Math.abs(G),lt.size===2&&It?.d){let[it,bt]=[...lt.values()],gt=Math.hypot(it[0]-bt[0],it[1]-bt[1]),Rt=Math.atan2(bt[1]-it[1],bt[0]-it[0]);i.dist=Ve(It.z*It.d/Math.max(30,gt),7,70),i.yaw=It.y+(Rt-It.a),L((it[0]+bt[0])/2,(it[1]+bt[1])/2);return}if(!(!It||lt.size>1)){if(It.b===2||It.b===1){i.yaw-=N*.008,i.pit=Ve(i.pit+G*.005,.25,1.45);return}if(T){(V>5||c.t==="path")&&et(_.clientX,_.clientY);return}if(!(st||V<7)){if(be){let it=i.ground(...ht(_));if(it){c.x=Ve(it[0]+be[0],1,59),c.z=Ve(it[1]+be[1],1,59),wt();let bt=_.clientX<34?-1:_.clientX>i.W-34?1:0,gt=_.clientY<80?1:_.clientY>i.H-90?-1:0;Ft=bt||gt?[bt,gt]:null}return}L(_.clientX,_.clientY)}}},L=(_,R)=>{i.goto9=null,i.camera(0);let N=i.ground(_,R);N&&It.g&&(i.tx+=Ve(It.g[0]-N[0],-6,6),i.tz+=Ve(It.g[1]-N[1],-6,6),i.camera(0))},j=_=>{if(C?.id===_.pointerId&&(C=null),y?.id===_.pointerId&&(y=null),!lt.delete(_.pointerId)||o||i.rd||i.wk)return;if(lt.size){let[it]=[...lt.values()];It={x:it[0],y:it[1],g:i.ground(it[0],it[1]),b:0},T=null;return}let N=V<9&&!st&&!_.button,G=be;if(be=null,Ft=null,!(G&&!N)){if(T){c.t==="path"&&T.L.length?(I.push(T.L),dt()):c.t==="del"&&N?ct(...ht(_)):c.t==="del"&&!N&&A(),T=null;return}!N||_.type==="pointercancel"||mt(...ht(_),_.pointerType==="mouse")}},rt=(_,R)=>{if(!c||c.r===void 0||c.t==="lay"||a)return 0;let N=i.ray(_,R),G=i.ground(_,R),it,bt,gt,Rt,Ot=2;if(c.t==="put"){let zt=ee[c.k];if(zt.g==="s"&&!c.mv)return 0;let qt=c.r&1?zt.d:zt.w,ge=c.r&1?zt.w:zt.d;it=c.ax-.5,bt=c.az-.5,gt=it+qt+1,Rt=bt+ge+1,Ot=zt.h}else{let zt=n.stTiles(c.s);if(it=Math.min(...zt.map(qt=>qt[0]))-.8,bt=Math.min(...zt.map(qt=>qt[1]))-.8,gt=Math.max(...zt.map(qt=>qt[0]))+1.8,Rt=Math.max(...zt.map(qt=>qt[1]))+1.8,G&&c.t==="pre"){for(let[qt]of i.hlT||[])if(Math.abs(qt[0]+.5-G[0])<1&&Math.abs(qt[1]+.5-G[1])<1)return 1}}return i.hitBox(N,it,bt,gt,Rt,Ot)};function ct(_,R){let N=tt(_,R),it=i.pick(_,R)?.o;if(!it&&N&&(it=n.by.get(n.oid[N[1]*60+N[0]])),it){if(it.g!=="s"&&c.sure!==it.id)return c.sure=it.id,b(`Tap ${it.k==="coaster"?it.name:ee[it.k].n} again to remove it`);n.del(it.id),r.cash();return}if(N){let bt=n.path(N[0],N[1],0);bt===""?r.tick():bt!==" "&&b(bt,1)}}function mt(_,R,N){if(c?.t==="lay")return;if(c&&c.r!==void 0){let it=i.ground(_,R);if(!it)return;c.x=it[0],c.z=it[1],wt(),(N||c.t==="put"&&ee[c.k].g==="s")&&re();return}if(c)return;let G=i.pick(_,R);if(G?.o){Q(G.o);return}if(!G&&!a){let it=tt(_,R),bt=it&&n.by.get(n.oid[it[1]*60+it[0]]);if(bt&&bt.g==="s"){Q(bt);return}}if(G?.g){let it=G.g;k("guest",it.n,`<p>\u201C${pi(it.th)}\u201D</p><div class="mt">${[["Happy",it.hap,"#3fae4a"],["Hungry",it.hun,"#ff8a2a"],["Thirsty",it.thi,"#4a8aff"],["Restroom",it.wc,"#ffd35c"],["Queasy",it.nau,"#8a9a2a"]].map(([bt,gt,Rt])=>`<span>${bt}</span><i><u style="width:${gt}%;background:${Rt}"></u></i><b>${Math.round(gt)}%</b>`).join("")}</div><p style="margin-top:9px">${$e(it.cash)} left to spend. ${it.done.length?`Went on ${it.done.length} ride${it.done.length>1?"s":""}.`:"Has not been on a ride yet."}</p>`)}}let Zt=[[ut,"pointerdown",pt],[window,"pointermove",Ct],[window,"pointerup",j],[window,"pointercancel",j],[t,"wheel",_=>{_.target.closest(".pan")||(_.preventDefault(),i.dist=Ve(i.dist*(_.deltaY>0?1.12:.89),7,70))},{passive:!1}],[window,"keydown",_=>{if(/INPUT|TEXTAREA/.test(_.target?.tagName||"")||_.ctrlKey||_.metaKey||_.altKey)return;let R=_.key.length===1?_.key.toLowerCase():_.key;/^(Arrow| )/.test(R)&&_.preventDefault(),_.stopImmediatePropagation(),_.repeat||(R==="Escape"?p.back():R==="r"?ie.rot():R==="Enter"&&c&&c.r!==void 0?re():R==="q"?ie.yl():R==="e"?ie.yr():R==="b"&&!a&&!c&&!i.wk&&!i.rd?J():R===" "?ie.spd():R==="f"?p.go():R==="+"||R==="="?ie.zi():R==="-"&&ie.zo()),K[R]=1},!0],[window,"keyup",_=>{let R=_.key.length===1?_.key.toLowerCase():_.key;K[R]=0},!0]];for(let[_,R,N,G]of Zt)_.addEventListener(R,N,G);let Dt=[1,.8,.62,.5],_t=()=>{let _=t.clientWidth||innerWidth,R=t.clientHeight||innerHeight,N=devicePixelRatio||1;i.size(_,R,(N>=2?1.35:1)*Dt[v]),F()};window.addEventListener("resize",_t);let Jt="";function De(_){let R=`<div><b class="${n.cash<0?"neg":""}">${$e(n.cash)}</b><small>${n.inc>=0?"+":""}${$e(n.inc)}/min</small></div><div><b>${n.in}</b><small>guests</small></div><div><b>${n.rating}</b><small>rating</small></div>`;(R!==Jt||_)&&(Jt=R,e(".st").innerHTML=R,e("[data-k=snd]").textContent=r.off?"\u{1F507}":"\u{1F50A}")}let ln=0,_s=0,Ki=0,Qr=_=>{let R=i.rd?_:f||c?.t==="lay"&&!1?0:_*u;if(R){let N=R;for(;N>0;){let G=Math.min(.1,N);n.step(G),N-=G}}if(g>0&&(g-=_)<=0&&(e(".ts").hidden=!0),n.ev.length){let N=n.ev.shift();!a&&!i.rd&&b(N[0])}if(E-=_,!a&&E<-28&&A(1),i.rd){let N=i.rd;if(N.t+=_,N.cs){let G=N.o.S.tl,it=xs.at(G,N.t),bt=Math.max(0,(xs.at(G,N.t+.05)-xs.at(G,N.t-.05))/.1),gt=i.mdl.get(N.o.id).cu,Rt=gt.o[Math.round(it/gt.d)%gt.o.length],Ot=bt*bt*.4/ur,zt=Rt.k[0]*Ot*Rt.u[0]+(Rt.k[1]*Ot+1)*Rt.u[1]+Rt.k[2]*Ot*Rt.u[2];N.g=(N.g??1)+(zt-(N.g??1))*Math.min(1,_*8),ln-=_,ln<0&&(ln=.1,e("#mh").innerHTML=Math.round(bt*na)+"<small>mph</small>",e("#gf").innerHTML=N.g.toFixed(1)+"<small>G</small>"),r.wind(bt),_s-=_*bt,Rt.f==="c"&&_s<0&&(_s=.34,r.clack()),Ki-=_,Rt.t[1]<-.55&&bt>4.5&&Ki<0&&(Ki=1.6,r.scream())}N.t>N.dur+(N.cs?1.2:1)&&(N.t=0)}if(Ft&&be){i.goto9=null;let N=i.dist*.42*_,G=(Math.cos(i.yaw)*Ft[0]-Math.sin(i.yaw)*Ft[1])*N,it=(-Math.sin(i.yaw)*Ft[0]-Math.cos(i.yaw)*Ft[1])*N;i.tx+=G,i.tz+=it,c.x=Ve(c.x+G,1,59),c.z=Ve(c.z+it,1,59),wt()}if(i.wk)Ae(_);else if(!i.rd){let N=(K.d||K.ArrowRight?1:0)-(K.a||K.ArrowLeft?1:0)+p.inp.x,G=(K.w||K.ArrowUp?1:0)-(K.s||K.ArrowDown?1:0)-p.inp.y;if(N||G){i.goto9=null;let it=i.dist*.75*_;i.tx+=(Math.cos(i.yaw)*N-Math.sin(i.yaw)*G)*it,i.tz+=(-Math.sin(i.yaw)*N-Math.cos(i.yaw)*G)*it,p.pad&&c&&c.r!==void 0&&(c.x=i.tx,c.z=i.tz,wt())}p.inp.rx&&(i.yaw-=p.inp.rx*_*1.8),p.inp.ry&&(i.pit=Ve(i.pit+p.inp.ry*_,.25,1.45))}i.frame(_,R),vs-=_,vs<0&&(vs=.5,De(),d?.id==="info"&&!a&&!d.sure&&Q(d.o))},vs=0,lr=_=>{if(o)return;l=requestAnimationFrame(lr);let R=_-h;h=_,!(document.hidden||f)&&(R<120&&(x=x*.96+R*.04,x>30&&v<3&&_-p.t0>5e3&&(v++,p.t0=_,x=16,v>1&&(i.R.shadowMap.enabled=!1,i.s.traverse(N=>{if(N.material)for(let G of[].concat(N.material))G.needsUpdate=!0})),_t())),s.sim||(Qr(Math.min(.1,R/1e3)),i.render()))};if(p.t0=performance.now(),p.ride9=_=>Ke(_),p.step=(_=1)=>{for(let R=0;R<_*30;R++)Qr(1/30);i.render()},p.act=(_,R,N)=>ie[_](R,N),p.tool=()=>c,p.pan=()=>d,p.pause=_=>{f=_?1:0,h=performance.now()},p.tap=(_,R)=>mt(_??i.W/2,R??i.H/2),p.back=()=>i.rd||i.wk?B():c?.t==="lay"?d?.id==="card"?ie.x():ie.te():d?d.back?ie.back():(D(),dt()):c?ie.done():ie.quit(),p.go=()=>{if(p.pad=1,!(i.rd||i.wk)){if(c?.t==="path"){let _=[Math.floor(i.tx),Math.floor(i.tz)],R=n.path(_[0],_[1],1);R===""?r.tick():R!==" "&&b(R,1);return}if(c?.t==="del")return ct(i.W/2,i.H/2);if(c&&c.r!==void 0)return re();c||mt(i.W/2,i.H*(i.ofs?.4:.5))}},p.stop=()=>{if(!o){ce(),A(1),o=1,cancelAnimationFrame(l);for(let[_,R,N,G]of Zt)_.removeEventListener(R,N,G);window.removeEventListener("resize",_t),r.mute(!0),i.end(),t.remove()}},!a&&s.away>5&&n.inc>0){let _=Math.min(480,s.away),R=Math.round(n.inc*.25*_);R>20&&(n.take(R),n.acc=0,setTimeout(()=>{o||(b(`Your park made ${$e(R)} while you were away`),g=4,r.cash())},900))}for(let _=0;_<(s.save?40:0)*10;_++)n.step(.1);return n.ev=[],E=12,_t(),dt(),De(),wt(),s.help&&!a&&(Z(),s.onHelp?.()),i.frame(0,0),l=requestAnimationFrame(lr),p}export{dl as DESIGN,Ni as GOALS,ia as K,ws as Park,zy as start,gl as starter};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
