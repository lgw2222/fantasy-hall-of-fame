var af=Object.defineProperty;var of=(s,t)=>{for(var e in t)af(s,e,{get:t[e],enumerable:!0})};var jr={};of(jr,{CARS:()=>xs,CGAP:()=>lr,Cells:()=>ts,DIR:()=>He,FT:()=>gs,GAP:()=>ar,GR:()=>or,MAXH:()=>cr,MPH:()=>Jr,PC:()=>ji,SL:()=>Qi,STN:()=>Jn,ST_H:()=>Xc,closed:()=>di,cost:()=>Li,cover:()=>Kn,curve:()=>vs,finish:()=>ol,isTurn:()=>es,next:()=>ns,plan:()=>al,ride:()=>Pi,same:()=>Kr,sample:()=>rl,split:()=>sn,stStart:()=>_s,walk:()=>rn});var He=[[0,-1],[1,0],[0,1],[-1,0]],Qi=[-1.25,-.5,0,.5,1.25],Xc=.5,cr=14,ji=3,rr={l:[1.5,-1],r:[1.5,1],L:[2.5,-1],R:[2.5,1]},Wc=s=>s*s*(3-2*s),es=s=>!!rr[s];function ns(s,t){let e=t[0],n=+t[1],[i,r]=He[s.d],a=-r,o=i,l=1,h=0,u=s.d,f=0;if(e==="s"){if(Math.abs(n-s.s)>1)return null;f=(Qi[s.s]+Qi[n])/2}else if(rr[e]){if(n!==s.s||n<1||n>3)return null;let[d,m]=rr[e];l=d,h=d*m,u=(s.d+m+4)%4,f=(n-2)*(d===1.5?1:2)}else if(e==="o"){if(s.s!==2||n!==2)return null;l=1,h=1}else if(e==="b"){if(s.s!==2||n!==2)return null;l=3}else return null;let c=s.h+f;return c<.25||c>cr?null:{x:s.x+i*l+a*h,z:s.z+r*l+o*h,h:Math.round(c*1e3)/1e3,d:u,s:n}}function rl(s,t,e){let n=t[0],i=ns(s,t),[r,a]=He[s.d],o=-a,l=r,h=[];e=e||{o:44,b:22,L:20,R:20,l:12,r:12}[n]||6;let u=(f,c,d,m,M,g)=>h.push([s.x+r*f+o*d,c,s.z+a*f+l*d,r*m+o*g,M,a*m+l*g]);for(let f=0;f<=e;f++){let c=f/e;if(n==="s"){let d=Qi[s.s],m=Qi[i.s],M=s.h+d*c+(m-d)*c*c/2,g=d+(m-d)*c,x=Math.hypot(1,g);u(c,M,0,-g/x,1/x,0)}else if(rr[n]){let[d,m]=rr[n],M=c*Math.PI/2,g=(s.s-2)*.5,x=d*Math.PI/2,v=s.h,E=i.h,T=c*c,R=T*c,S=v*(2*R-3*T+1)+E*(3*T-2*R)+g*x*(R-2*T+c)+g*x*(R-T),p=Math.sin(Math.min(1,Math.min(c,1-c)*3.2)*Math.PI/2)*(d===1.5?.72:.6),b=d*Math.sin(M),I=m*d*(1-Math.cos(M)),A=-Math.sin(M),N=m*Math.cos(M);u(b,S,I,A*Math.sin(p),Math.cos(p),N*Math.sin(p))}else if(n==="o"){let m=c*Math.PI*2;u(1.7*Math.sin(m)+c,s.h+1.7*(1-Math.cos(m)),Wc(c),-Math.sin(m),Math.cos(m),0)}else{let d=Wc(c)*Math.PI*2,m=.34;u(c*3,s.h+m*(1-Math.cos(d)),m*Math.sin(d),0,Math.cos(d),-Math.sin(d))}}return h}var _s=s=>({x:s.x,z:s.z,h:Xc,d:s.d,s:2}),sn=s=>{let t=[];for(let e=0;e+ji<=s.length;e+=ji)t.push(s.slice(e,e+ji));return t},Jn="s2-s2-s2-s2-";function rn(s,t){let e=[_s(s)];for(let n of sn(Jn+t)){let i=ns(e[e.length-1],n);if(!i)return null;e.push(i)}return e}var Kr=(s,t)=>Math.abs(s.x-t.x)<.01&&Math.abs(s.z-t.z)<.01&&Math.abs(s.h-t.h)<.01&&s.d===t.d&&s.s===t.s,di=(s,t)=>{let e=rn(s,t);return!!e&&t.length>0&&Kr(e[e.length-1],e[0])};function Kn(s,t){let e=new Map,n=rl(s,t),i=n.length;for(let r=0;r<i;r++){let a=n[r];if((r===0||r===i-1)&&i>2)continue;let o=Math.floor(a[0])+","+Math.floor(a[2]),l=e.get(o);l?(l[0]=Math.min(l[0],a[1]),l[1]=Math.max(l[1],a[1])):e.set(o,[a[1],a[1]])}return e}var ar=.85,ts=class{constructor(){this.m=new Map}add(t,e){for(let[n,i]of t){let r=this.m.get(n);r||this.m.set(n,r=[]),r.push([i[0],i[1],e])}}hit(t,e){for(let[n,i]of t)for(let r of this.m.get(n)||[])if(r[2]!==e&&i[0]<r[1]+ar&&i[1]+ar>r[0])return!0;return!1}};function al(s,t,e){let n=[],i={...s},r=l=>{let h=ns(i,l);return h?(n.push(l),i=h,1):0};if(t==="s"){let l=i.s===e?e:i.s+Math.sign(e-i.s);return r("s"+l+"-")?n:null}let a=es(t)?Math.max(1,Math.min(3,e)):2,o=0;for(;i.s!==a&&o++<5;)if(!r("s"+(i.s+Math.sign(a-i.s))+"-"))return null;return r(t+a+"-")?n:null}function ol(s,t,e,n=7e4){let i=rn(s,t);if(!i)return null;let r=i[0],a=i[i.length-1];if(Kr(a,r))return"";let o=new ts;sn(Jn+t).forEach((v,E)=>o.add(Kn(i[E],v),E));let h=v=>v.x+","+v.z+","+v.h+","+v.d+","+v.s,u=v=>{let[E,T]=He[r.d],R=r.x-v.x,S=r.z-v.z,p=R*E+S*T,b=Math.abs(R*T-S*E),I=Math.abs(R)+Math.abs(S),A=(r.d-v.d+4)%4;return I+=A===2?4:A?1:0,p<-.1&&(I+=5),A===0&&b>.1&&(I+=3),Math.max(I,Math.abs(v.h-r.h)*1.1)+Math.abs(v.s-2)*.4},f=["s","l","r","L","R"],c=[],d=v=>{let E=c.length;for(c.push(v);E;){let T=E-1>>1;if(c[T].f<=v.f)break;c[E]=c[T],E=T}c[E]=v},m=()=>{let v=c[0],E=c.pop();if(c.length){let T=0;for(;;){let R=T*2+1;if(R>=c.length||(R+1<c.length&&c[R+1].f<c[R].f&&R++,c[R].f>=E.f))break;c[T]=c[R],T=R}c[T]=E}return v},M=new Map;d({a,g:0,f:u(a)*1.6,p:null,q:""}),M.set(h(a),0);let g=0,x=Math.max(a.h,2.5)+.5;for(;c.length&&g++<n;){let v=m();if(Kr(v.a,r)){let E=[];for(let T=v;T.p;T=T.p)E.push(T.q);return E.reverse().join("")}if(!(v.g>M.get(h(v.a))+.001))for(let E of f)for(let T of E==="s"?[v.a.s-1,v.a.s,v.a.s+1]:[v.a.s]){if(T<0||T>4)continue;let R=E==="s"&&v.a.s>2||T>2,S=E+T+(R?"c":"-"),p=ns(v.a,S);if(!p||p.h>x)continue;let b=Kn(v.a,S);if(!e(b)||o.hit(b,-1))continue;let I=0,A=0;for(let D=v;D.p&&A<26;D=D.p,A++){let k=D.cv;for(let[X,Z]of b){let H=k.get(X);if(H&&Z[0]<H[1]+ar&&Z[1]+ar>H[0]){I=1;break}}if(I)break}if(I)continue;let N=v.g+(E==="s"?1+(R?1.2:0):E==="L"||E==="R"?3.8:2.6),U=h(p);N<(M.get(U)??1e9)&&(M.set(U,N),d({a:p,g:N,f:N+u(p)*1.6,p:v,q:S,cv:b}))}}return null}function vs(s,t){let e=sn(Jn+t),n=rn(s,t),i=[],r=[];e.forEach((m,M)=>{let g=rl(n[M],m);for(let x=M?1:0;x<g.length;x++)i.push(g[x]),r.push(m[2]==="-"&&M<4?"t":m[2])});let a=[0];for(let m=1;m<i.length;m++)a.push(a[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1],i[m][2]-i[m-1][2]));let o=a[a.length-1],l=Math.max(8,Math.round(o/.1)),h=o/l,u=[],f=1;for(let m=0;m<l;m++){let M=m*h;for(;f<i.length-1&&a[f]<M;)f++;let g=(M-a[f-1])/Math.max(1e-6,a[f]-a[f-1]),x=i[f-1],v=i[f],E=[0,1,2,3,4,5].map(R=>x[R]+(v[R]-x[R])*g),T=Math.hypot(E[3],E[4],E[5])||1;u.push({x:E[0],y:E[1],z:E[2],u:[E[3]/T,E[4]/T,E[5]/T],f:r[f]})}let c=di(s,t),d=m=>c?u[(m%l+l)%l]:u[Math.max(0,Math.min(l-1,m))];for(let m=0;m<l;m++){let M=d(m-2),g=d(m+2),x=g.x-M.x,v=g.y-M.y,E=g.z-M.z,T=Math.hypot(x,v,E)||1;u[m].t=[x/T,v/T,E/T]}for(let m=0;m<l;m++){let M=d(m-4).t,g=d(m+4).t;u[m].k=[(g[0]-M[0])/(8*h),(g[1]-M[1])/(8*h),(g[2]-M[2])/(8*h)];let x=u[m].t,v=u[m].u,E=v[0]*x[0]+v[1]*x[1]+v[2]*x[2],T=[v[0]-x[0]*E,v[1]-x[1]*E,v[2]-x[2]*E],R=Math.hypot(...T)||1;u[m].u=T.map(p=>p/R);let S=u[m].u;u[m].r=[x[1]*S[2]-x[2]*S[1],x[2]*S[0]-x[0]*S[2],x[0]*S[1]-x[1]*S[0]]}return{o:u,d:h,len:o,n:l,cl:c}}var or=7,Jr=6.6,gs=17,xs=4,lr=.78;function Pi(s,t){Pi.b=0;let e=vs(s,t),{o:n,d:i,n:r,len:a}=e;if(!e.cl)return{ok:0,why:"The track does not connect to the station yet.",C:e};let o=Y=>n[(Math.round(Y/i)%r+r)%r],l=[],h=1/60,u=3.2,f=0,c=0,d=0,m=0,M=0,g=0,x=0,v=0,E=0,T=0,R=0,S=1,p=0,b=0,I=null,A=0,N=0,U=null,D=a+3.2;for(;c<400;){let Y=0,at=0,ft=0,wt=0,dt=0;for(let re=0;re<xs;re++){let Ue=o(u-re*lr);Y+=Ue.t[1]/xs,Ue.f==="c"&&(at=1),Ue.f==="b"&&(ft=1),Ue.f==="k"&&(wt=1)}u<4.2&&(dt=1),u>a-.5&&(dt=2);let Ot=-or*Y-Math.sign(f)*(.05+.0034*f*f);if(dt===1&&f<2.6&&(Ot=3),dt===2){let re=(f*f-.04)/(2*Math.max(.05,D-u));Ot=f>.5?-re:.8-f}if(at&&f<2.6&&(Ot=Math.max(Ot,(2.6-f)*12)),ft&&f<11&&(Ot+=15),wt&&f>3.2&&(Ot-=9),f+=Ot*h,f<=.02&&!at&&dt!==1&&dt!==2){if(N+=h,f<-.3||N>.6)return{ok:0,why:"The train did not have enough speed and rolled back.",where:o(u),s:u,C:e,hint:"Lower that hill, make the first hill taller, or put a chain or boost on it."}}else N=0;if(u+=f*h,u<0&&(u=0),d%3===0&&l.push(u),d++,c+=h,u>=D-.02||dt===2&&f<.15&&u>D-.3)break;m=Math.max(m,f),A+=f*h;let ie=o(u-xs*lr/2),Nt=f*f*.4/or,te=ie.k[0]*Nt,ce=ie.k[1]*Nt+1,Xt=ie.k[2]*Nt,Re=te*ie.u[0]+ce*ie.u[1]+Xt*ie.u[2],Me=Math.abs(te*ie.r[0]+ce*ie.r[1]+Xt*ie.r[2]);u>4.5&&u<a-1&&(Re>R&&(R=Re,U=ie),S=Math.min(S,Re),p=Math.max(p,Me),Re<.25&&ie.u[1]>0&&(M+=h,g=1));let Ne=o(u).y;if(T=Math.max(T,Ne),I===null&&(I=Ne),Y<-.15)v=Math.max(v,Ne),E||(E=Ne);else if(E){let re=E-Ne;re>1.2&&x++,Pi.b=Math.max(Pi.b||0,re),E=0}}let k=Pi.b||0;if(Pi.b=0,c>=399)return{ok:0,why:"The ride takes far too long.",C:e};let X=sn(t),Z=X.filter(Y=>Y[0]==="o"||Y[0]==="b").length,H=X.filter(Y=>es(Y[0])).length,Q=X.filter(Y=>Y[2]==="b").length,q=(Y,at)=>Math.min(at,Math.max(0,Y)),et=.6+m*.24+Math.max(0,R-1)*.72+p*1+Z*.38+Math.max(0,-S)*1.1+q(H*.03,.6),gt=.6+q(a/45,2)+q(m/5.2,2.1)+q(k*.3,2)+q(x*.24,1.2)+q(Z*.42,1.5)+q(M*.5,1.2)+q(H*.06,.7)+q(Q*.1,.3),St=.3+et*.34+Z*.28+q(H*.07,1.2)+q(M*.3,.8);et>10&&(gt*=Math.max(.35,1-(et-10)*.18)),a<22&&(gt*=.6);let kt=Y=>Math.round(Y*100)/100;return{ok:1,C:e,tl:l,time:c,maxv:m,mph:Math.round(m*Jr),hi:Math.round(T*gs),drop:Math.round(k*gs),drops:x,len:Math.round(a*gs),air:kt(M),maxG:kt(R),minG:kt(S),lat:kt(p),inv:Z,E:kt(gt),I:kt(et),N:kt(St)}}var Li=s=>sn(s).reduce((t,e)=>t+{s:55,l:110,r:110,L:170,R:170,o:600,b:420}[e[0]]+(e[2]==="c"?25:e[2]==="b"?160:e[2]==="k"?60:0),0);var On=[30,56],Di=[[34,0],[44,12e3],[54,3e4]],En=(s,t,e)=>{let n=Di[s][0];return t>=30-n/2&&t<30+n/2&&e>=57-n&&e<57},Fn=(s,t,e,n,i,r,a,o,l,h,u,f,c,d={})=>({n:s,w:t,d:e,h:n,c:i,E:r,I:a,N:o,cap:l,dur:h,p:u,up:f,t:c,g:"r",...d}),he={carou:Fn("Carousel",3,3,2.6,900,2.6,1.1,1,14,22,3,10,"Gentle and loved by everyone"),wheel:Fn("Ferris Wheel",4,2,6.2,1500,3.3,1,.9,16,34,4,14,"A great view of the whole park"),cups:Fn("Spinning Cups",3,3,1.3,1100,3,2.6,3.6,12,20,4,12,"Spins fast. Some guests feel it later"),bump:Fn("Bumper Cars",4,3,1.9,1400,3.6,1.8,1.2,14,26,4,14,"Everyone wants another go"),swing:Fn("Wave Swinger",3,3,3.9,1900,4.2,3.2,2.8,16,24,5,16,"Chairs flying round a tower"),ship:Fn("Pirate Ship",4,2,3.4,2200,4.6,4.2,4,18,22,6,18,"Swings higher and higher"),haunt:Fn("Haunted House",4,3,3,2400,4.4,3,1.2,14,30,6,16,"Ghosts, bats and screaming"),flume:Fn("Splash Falls",5,3,3.6,3200,5.3,3.6,2,14,28,7,22,"A log ride with a big splash"),drop:Fn("Drop Tower",2,2,7.6,3400,5.9,6.4,4.2,12,20,7,24,"Straight up. Then straight down"),tilt:Fn("Star Spinner",3,3,3.6,3e3,5.4,6,5.2,16,22,7,22,"Tips over while it spins"),loopr:Fn("Big Hammer",3,3,6.2,4200,6.4,7.2,5.8,14,22,8,28,"Swings riders all the way over"),burg:{n:"Burger Stall",w:1,d:1,h:1.5,c:300,p:4,up:5,g:"f",f:"hun",t:"Hungry guests stop here"},drink:{n:"Drink Stall",w:1,d:1,h:1.5,c:250,p:2,up:4,g:"f",f:"thi",t:"Cold drinks"},ice:{n:"Ice Cream Stall",w:1,d:1,h:1.5,c:280,p:3,up:4,g:"f",f:"hun",t:"Good for hungry and hot guests",j:1},popc:{n:"Popcorn Cart",w:1,d:1,h:1.4,c:220,p:3,up:3,g:"f",f:"hun",t:"A small snack that makes them thirsty"},toy:{n:"Gift Shop",w:2,d:1,h:1.7,c:650,p:8,up:8,g:"f",f:"toy",t:"Happy guests buy balloons and hats"},wc:{n:"Restroom",w:2,d:1,h:1.5,c:350,p:0,up:4,g:"f",f:"wc",t:"You will need one. Trust me"},aid:{n:"First Aid",w:1,d:1,h:1.5,c:400,p:0,up:5,g:"f",f:"aid",t:"Helps guests who feel sick"},tree:{n:"Oak Tree",w:1,d:1,h:1.7,c:20,g:"s",b:1},pine:{n:"Pine Tree",w:1,d:1,h:2.1,c:20,g:"s",b:1},palm:{n:"Palm Tree",w:1,d:1,h:2,c:30,g:"s",b:1.2},cher:{n:"Cherry Tree",w:1,d:1,h:1.6,c:40,g:"s",b:1.6},bush:{n:"Hedge",w:1,d:1,h:.5,c:12,g:"s",b:.6},flow:{n:"Flower Bed",w:1,d:1,h:.3,c:18,g:"s",b:1.2},rock:{n:"Rocks",w:1,d:1,h:.6,c:15,g:"s",b:.6},bench:{n:"Bench",w:1,d:1,h:.5,c:30,g:"s",b:.8,k:"bench"},bin:{n:"Trash Can",w:1,d:1,h:.5,c:20,g:"s",b:.1,k:"bin"},lamp:{n:"Lamp",w:1,d:1,h:1.6,c:25,g:"s",b:.8},flag:{n:"Flag Pole",w:1,d:1,h:2.2,c:40,g:"s",b:1},fount:{n:"Fountain",w:2,d:2,h:1.3,c:350,g:"s",b:7},stat:{n:"Golden Trophy",w:2,d:2,h:2.4,c:900,g:"s",b:12},arch:{n:"Balloon Cluster",w:1,d:1,h:1.9,c:60,g:"s",b:1.8}},qc={r:["carou","wheel","cups","bump","swing","ship","haunt","flume","drop","tilt","loopr"],f:["burg","drink","ice","popc","toy","wc","aid"],s:["tree","pine","palm","cher","bush","flow","rock","bench","bin","lamp","flag","arch","fount","stat"]},is=8,jn={dip:["Little Dipper","l2-s3cs4cs4cs3cs2cs1-s0-s1-s2-l2-l2-s2-s2-r2-s3cs3cs2cl2-s1-s0-s1-s2-l2-s2-s2-",["#ffb52e","#3aa08a"]],tim:["Timber Fury","l2-s3cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s1-s2-l2-L2-s3-s4-s3-s2-s1-s0-s1-s2-l2-l2-L2-s1-s2-s3cl3cs2cs1-s0-s1-s2-l2-s2-",["#c98a4a","#8a5636"],1],vip:["Viper Coil","s3cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s0-s1-s2-R2-o2-o2-s3-s3-s3-s3-s3-s3-s3-s3-s2-s1-R1-s2-b2-R2-s2-s2-s2-s2-s2-s2-s2-s2-s2-s2-s2-L2-s2-s2-s2-l2-R2-R2-s1-r1-s2-",["#3fae4a","#ffe95a"]],roc:["Rocket Run","s2bs2bs2bs2bs3-s4-s4-s3-s2-s1-s0-s0-s1-s2-L2-s3-s4-s4-s3-s2-l2-L2-s2-s2-s2-R2-s2-s2-s2-s2-s2-s2-s2-s2-s2-s2-l2-s1-R1-r1-s2-r2-",["#4a8aff","#ffffff"]],tit:["Titan Drop","s3cs4cs4cs4cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s0-s0-s1-s2-L2-s3-s3-s3-s3-s3-s3-s3-s3-s2-s1-L1-s2-s3-s3-s3-s3-s3-s2-s1-s0-s0-s0-s0-s1-s2-s3-s4-s4-s3-s2-L2-r2-l2-s2-s2-s1-s1-s1-s1-s1-s1-l1-s2-",["#e0304a","#ffffff"]],tem:["Tempest","s3cs4cs4cs4cs4cs4cs3cs2cs1-s0-s0-s0-s0-s1-s2-s1-s2-r2-o2-o2-s3-s4-s3-s2-s1-s0-s1-s2-r2-R2-s2-s2-s2-s2-s2-s2-s2-L2-s2-s2-s2-s2-s2-s1-s2-s3cs4cs3cs2cr2-s2-l2-s1-l1-l1-s2-",["#7a4ac8","#7affd0"]]},Ni=[["Open 3 rides",20,s=>s.rides().length>2],["Build a restroom",20,s=>s.objs.some(t=>t.k==="wc"&&t.open)],["Have 20 guests in the park",20,s=>s.in>=20],["Open your first coaster",50,s=>s.coasters().length>0],["Ride one of your own coasters",20,s=>s.flag.rode],["Have 50 guests in the park",50,s=>s.in>=50],["Reach a park rating of 500",50,s=>s.rating>=500],["Run 6 different rides",50,s=>new Set(s.rides().map(t=>t.k==="coaster"?"c"+t.id:t.k)).size>=6],["Build your own coaster with excitement of 6 or more",100,s=>s.coasters().some(t=>t.own&&t.S.E>=6)],["Earn $50,000 in total",75,s=>s.earned>=5e4],["Have 90 guests in the park",75,s=>s.in>=90],["Open a coaster with excitement of 9 or more",100,s=>s.coasters().some(t=>t.S.E>=9)],["Reach a park rating of 800",100,s=>s.rating>=800],["Have 130 guests in the park",100,s=>s.in>=130],["Earn $250,000 in total",150,s=>s.earned>=25e4]];var de=(s,t)=>t*60+s,xn=[[0,-1],[1,0],[0,1],[-1,0]],Ze=(s,t,e)=>Math.max(t,Math.min(e,s)),ll=s=>s[Math.floor(Math.random()*s.length)],$c=150,cl={jan:["Janitor",14,"Sweeps up litter and sick"],mec:["Mechanic",20,"Fixes rides that break down"],ent:["Entertainer",16,"Cheers up guests who wait"]},lf=["Ava","Ben","Cleo","Dex","Ella","Finn","Gus","Hana","Ivy","Jack","Kai","Lena","Milo","Nora","Otis","Pia","Quinn","Ray","Sky","Tess","Uma","Vic","Wes","Zoe"],ys=class{constructor(t){this.cell=new Uint8Array(3600),this.oid=new Int32Array(3600).fill(-1),this.lit=new Float32Array(3600),this.objs=[],this.by=new Map,this.tr=new ts,this.nid=1,this.cash=15e3,this.fee=8,this.name="My Park",this.land=0,this.earned=0,this.spent=0,this.flag={},this.gbits=0,this.staff={jan:0,mec:0,ent:0},this.men=[],this.gs=[],this.in=0,this.rating=0,this.t=0,this.pv=1,this.day=1,this.inc=0,this.hist=[],this.ev=[],this.sp=0,this.acc=0,this.beauty=0,this.sumH=70,this.total=0;for(let e=0;e<3;e++)for(let n of[29,30])this.cell[de(n,On[1]-e)]=1;t&&this.load(t)}rides(){return this.objs.filter(t=>t.g==="r"&&t.open)}coasters(){return this.objs.filter(t=>t.k==="coaster"&&t.open)}say(t,e){this.ev.push([t,e]),this.ev.length>20&&this.ev.shift()}pay(t,e){this.cash-=t,this.spent+=t}take(t,e){this.cash+=t,this.earned+=t,this.acc+=t,e&&(e.inc=(e.inc||0)+t)}foot(t,e,n,i){let r=t==="coaster"?{w:1,d:4}:he[t],a=i&1?r.d:r.w,o=i&1?r.w:r.d,l=[];for(let h=0;h<o;h++)for(let u=0;u<a;u++)l.push([e+u,n+h]);return l}at(t,e){return t<0||e<0||t>=60||e>=60?9:this.cell[de(t,e)]}clear(t,e){return En(this.land,t,e)&&!(t>=29&&t<=30&&e>=On[1]-2)}lowTrack(t,e){let n=99;for(let i of this.tr.m.get(t+","+e)||[])n=Math.min(n,i[0]);return n}no(t,e,n,i){let r=he[t];for(let[a,o]of this.foot(t,e,n,i)){if(!En(this.land,a,o))return"That is outside your land";let l=this.at(a,o);if(l===1)return"There is a path in the way";if(l===2){let h=this.by.get(this.oid[de(a,o)]);if(!(h&&h.g==="s"&&r.g!=="s"))return"Something is already there"}if(this.lowTrack(a,o)<r.h+.3)return"A coaster track is in the way"}return""}add(t,e,n,i=0,r){let a=he[t],o=this.no(t,e,n,i);if(o)return o;if(!r){if(this.cash<a.c)return"Not enough money";this.pay(a.c)}for(let[h,u]of this.foot(t,e,n,i)){let f=this.by.get(this.oid[de(h,u)]);f&&this.del(f.id,1)}let l={id:this.nid++,k:t,g:a.g,x:e,z:n,r:i,p:a.p??0,open:1,n:0,inc:0,q:[],on:0,st:0,tt:0,brk:0,age:0,E:a.E,I:a.I,N:a.N};this.objs.push(l),this.by.set(l.id,l);for(let[h,u]of this.foot(t,e,n,i))this.cell[de(h,u)]=2,this.oid[de(h,u)]=l.id;return this.pv++,this.dirty=1,this.last=l,""}path(t,e,n,i){if(!En(this.land,t,e)||t<0)return"That is outside your land";let r=de(t,e);if(n){if(this.cell[r]===1)return" ";let a=this.by.get(this.oid[r]);if(this.cell[r]===2)if(a&&a.g==="s")this.del(a.id);else return"Something is already there";if(this.lowTrack(t,e)<1.15)return"A coaster track is in the way";if(!i){if(this.cash<is)return"Not enough money";this.pay(is)}this.cell[r]=1}else{if(this.cell[r]!==1)return" ";if(!this.clear(t,e))return"The entrance has to stay";this.cell[r]=0,this.cash+=2,this.lit[r]=0}return this.pv++,this.dirty=1,""}del(t,e){let n=this.by.get(t);if(n){for(let i of n.q)this.free(i);for(let i of this.gs)i.o===n&&this.free(i);if(n.k==="coaster"){let i=_s(n.s);if(rn(n.s,n.t))for(let a of this.tr.m.values())for(let o=a.length;o--;)a[o][2]===n.id&&a.splice(o,1)}for(let[i,r]of n.k==="coaster"?this.stTiles(n.s):this.foot(n.k,n.x,n.z,n.r))this.cell[de(i,r)]=0,this.oid[de(i,r)]=-1;this.objs=this.objs.filter(i=>i!==n),this.by.delete(t),e||(this.cash+=Math.round((n.k==="coaster"?Li(n.t)+800:he[n.k].c)*.5)),this.pv++,this.dirty=1}}free(t){t.st="walk",t.goal=null,t.o=null,t.tx=Ze(Math.floor(t.x),0,59),t.tz=Ze(Math.floor(t.z),0,59)}stTiles(t){let[e,n]=He[t.d],i=[];for(let r=0;r<4;r++)i.push([Math.floor(t.x+e*(r+.5)),Math.floor(t.z+n*(r+.5))]);return i}freeTrack(t,e){for(let[n,i]of t){let[r,a]=n.split(",").map(Number);if(!En(this.land,r,a))return"That is outside your land";let o=this.at(r,a);if(o===1&&i[0]<1.15)return"The track is too low over that path";if(o===2){let l=this.by.get(this.oid[de(r,a)]);if(l&&l.id!==e){if(l.g==="s"){if(he[l.k].h>i[0]+.1&&(l.k==="fount"||l.k==="stat"))return"Something tall is in the way"}else if(l.k==="coaster"?i[0]<2:i[0]<he[l.k].h+.3)return"A building is in the way"}}}return this.tr.hit(t,e)?"Another track is in the way":""}noStation(t){for(let[e,n]of this.stTiles(t)){if(!En(this.land,e,n))return"That is outside your land";let i=this.at(e,n);if(i===1)return"There is a path in the way";if(i===2){let r=this.by.get(this.oid[de(e,n)]);if(!r||r.g!=="s")return"Something is already there"}if(this.lowTrack(e,n)<2)return"Another track is in the way"}return""}station(t,e,n,i){let r=this.noStation(t);if(r)return r;if(!i){if(this.cash<800)return"Not enough money";this.pay(800)}for(let[o,l]of this.stTiles(t)){let h=this.by.get(this.oid[de(o,l)]);h&&this.del(h.id,1)}let a={id:this.nid++,k:"coaster",g:"r",s:{...t},t:"",name:e||"New Coaster",col:n||["#e0304a","#ffffff"],wd:0,p:6,open:0,n:0,inc:0,q:[],on:0,st:0,tt:0,brk:0,age:0,S:null,own:1,E:0,I:0,N:0};this.objs.push(a),this.by.set(a.id,a);for(let[o,l]of this.stTiles(t))this.cell[de(o,l)]=2,this.oid[de(o,l)]=a.id;return this.mark(a),this.pv++,this.dirty=1,this.last=a,""}mark(t){for(let n of this.tr.m.values())for(let i=n.length;i--;)n[i][2]===t.id&&n.splice(i,1);let e=rn(t.s,t.t);sn(Jn+t.t).forEach((n,i)=>this.tr.add(Kn(e[i],n),t.id))}tryLay(t,e,n){let i=rn(t.s,t.t),r=i[i.length-1],a="",o=0,l=sn(Jn+t.t),h=new ts;l.forEach((f,c)=>{c<l.length-1&&h.add(Kn(i[c],f),c)});let u=i[0];for(let f of e){let c=ns(r,f);if(!c)return"It cannot go that way from here";let d=Kn(r,f),m=this.freeTrack(d,t.id);if(m)return m;if(h.hit(d,-1))return"The track would hit itself";h.add(d,-9),r=c,a+=f}return o=Li(a),!n&&this.cash<o?"Not enough money":{add:a,c:o}}lay(t,e,n){let i=this.tryLay(t,e,n);return typeof i=="string"?i:(n||this.pay(i.c),t.t+=i.add,this.chop(t,i.add),t.S=null,t.open=0,this.mark(t),this.dirty=1,"")}chop(t){let e=rn(t.s,t.t);sn(Jn+t.t).forEach((n,i)=>{for(let[r,a]of Kn(e[i],n)){let[o,l]=r.split(",").map(Number),h=this.by.get(this.oid[de(o,l)]);h&&h.g==="s"&&he[h.k].h>a[0]-.1&&this.del(h.id)}})}undo(t){if(!t.t)return"";let e=t.t.slice(-ji);return t.t=t.t.slice(0,-ji),this.cash+=Li(e),t.S=null,t.open=0,this.mark(t),this.dirty=1,e}test(t){let e=Pi(t.s,t.t);if(e.ok){let n=0,i=new Set;for(let r of e.C.o){let a=Math.floor(r.x)+","+Math.floor(r.z);if(!i.has(a)){i.add(a);for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let h=this.by.get(this.oid[de(Ze(Math.floor(r.x)+l,0,59),Ze(Math.floor(r.z)+o,0,59))]);h&&h.g==="s"&&(n+=he[h.k].b*.05)}}}e.E=Math.round((e.E+Math.min(.9,n*.12))*100)/100,t.S=e,t.E=e.E,t.I=e.I,t.N=e.N,t.pset||(t.p=Math.max(4,Math.round(e.E*1.4)))}else t.S=null;return this.dirty=1,e}near(t){let e=new Set,n=t.k==="coaster"?this.stTiles(t.s):this.foot(t.k,t.x,t.z,t.r);for(let[i,r]of n)for(let[a,o]of xn)this.at(i+a,r+o)===1&&e.add(de(i+a,r+o));return[...e]}field(t){if(t.fv===this.pv)return t.f;let e=new Uint16Array(3600).fill(65535),n=t==="gate"?[]:this.near(t);for(let i of n)e[i]=0;for(let i=0;i<n.length;i++){let r=n[i],a=r%60,o=r/60|0;for(let[l,h]of xn)if(this.at(a+l,o+h)===1){let u=de(a+l,o+h);e[u]===65535&&(e[u]=e[r]+1,n.push(u))}}return t.fv=this.pv,t.f=e,e}gate(){this.g9||(this.g9={});let t=this.g9;if(t.fv===this.pv)return t.f;let e=new Uint16Array(3600).fill(65535),n=[de(30,On[1]),de(29,On[1])];for(let i of n)e[i]=0;for(let i=0;i<n.length;i++){let r=n[i],a=r%60,o=r/60|0;for(let[l,h]of xn)if(this.at(a+l,o+h)===1){let u=de(a+l,o+h);e[u]===65535&&(e[u]=e[r]+1,n.push(u))}}return t.fv=this.pv,t.f=e,e}reach(t){return this.near(t).some(e=>this.gate()[e]<65535)}link(t){let e=this.gate(),n=t.k==="coaster"?this.stTiles(t.s):this.foot(t.k,t.x,t.z,t.r),i=new Map,r=[],a=(o,l)=>{if(!En(this.land,o,l))return 0;let h=this.at(o,l);if(h===1)return 1;if(this.lowTrack(o,l)<1.15)return 0;if(h===0)return 1;let u=this.by.get(this.oid[de(o,l)]);return u&&u.g==="s"&&!/fount|stat/.test(u.k)};for(let[o,l]of n)for(let[h,u]of xn){let f=de(o+h,l+u);a(o+h,l+u)&&!i.has(f)&&!n.some(c=>c[0]===o+h&&c[1]===l+u)&&(i.set(f,-1),r.push(f))}for(let o=0;o<r.length;o++){let l=r[o],h=l%60,u=l/60|0;if(this.cell[l]===1&&e[l]<65535){let f=[];for(let c=l;c!==-1;c=i.get(c))this.cell[c]!==1&&f.push([c%60,c/60|0]);return f}for(let[f,c]of xn){let d=de(h+f,u+c);!i.has(d)&&a(h+f,u+c)&&(i.set(d,l),r.push(d))}}return null}spawn(){let t={x:29.3+Math.random()*1.4,z:On[1]+.9,tx:30-(Math.random()<.5),tz:On[1],ox:(Math.random()-.5)*.56,oz:(Math.random()-.5)*.56,st:"walk",goal:null,o:null,cash:55+Math.random()*95-this.fee,hap:68+Math.random()*16,hun:Math.random()*45,thi:Math.random()*45,wc:Math.random()*30,nau:0,en:100,lik:2.5+Math.random()*6.5,done:[],col:Math.floor(Math.random()*8),sk:Math.floor(Math.random()*4),n:ll(lf),th:"What a nice day for a park!",sp:.85+Math.random()*.4,t:0,dir:0};return this.take(this.fee),this.total++,this.gs.push(t),t}val(t,e){return e.E*1.45+1.6+(t.lik>=e.I-1.2?.6:-9)-Math.max(0,e.N-5)*.3}choose(t){let e=de(t.tx,t.tz),n=this.objs,i=(a,o,l,h)=>{if(o<62)return null;let u=null,f=999;for(let c of n)if(c.open&&he[c.k]?.f===a&&c.p<=t.cash){let d=this.field(c)[e];d<f&&(f=d,u=c)}return u&&f<60?u.p>he[u.k].p*2.2&&o<88?(t.th=`${he[u.k].n} costs too much`,t.hap-=1.5,null):(t.th=l,u):(Math.random()<.3&&(t.th=h,t.hap-=2.2),null)};if(t.hap<22||t.cash<2||t.en<4||t.t>520){t.leave=1,t.th=t.hap<22?"I want to go home":t.cash<2?"I spent all my money":"What a day! Time to go home";return}let r=t.nau>55&&i("aid",100,"I feel sick. I need first aid","")||i("wc",t.wc,"I need a restroom","There is no restroom here!")||i("thi",t.thi,"I am thirsty","I cannot find a drink")||i("hun",t.hun,"I am hungry","I cannot find anything to eat");if(!r&&t.hap>74&&!t.toy&&Math.random()<.25&&(r=i("toy",100,"I want a souvenir","")),!r&&t.nau<50){let a=null,o=.2;for(let l of n){if(!l.open||l.g!=="r"||l.brk)continue;let h=this.field(l)[e];if(h>120)continue;let u=this.val(t,l);if(u<0||l.q.length>22)continue;if(l.p>u*1.15||l.p>t.cash){Math.random()<.06&&(t.th=`I will not pay $${l.p} for ${this.nm(l)}`,t.hap-=.6);continue}let f=(u-l.p*.5)*(.45+Math.random()*.9)-h*.035-l.q.length*.09-t.done.filter(c=>c===l.id).length*1.1;f>o&&(o=f,a=l)}a?(r=a,t.th=`I want to go on ${this.nm(a)}`):Math.random()<.12&&(t.th=n.some(l=>l.g==="r"&&l.open)?"Nothing here for me right now":"There are no rides here!",t.hap-=1.4)}t.goal=r||null}nm(t){return t.k==="coaster"?t.name:"the "+he[t.k].n}move(t,e){let n=t.tx+.5+t.ox,i=t.tz+.5+t.oz,r=n-t.x,a=i-t.z,o=Math.hypot(r,a),l=t.sp*(t.slow?.6:1)*e;return o>l?(t.x+=r/o*l,t.z+=a/o*l,t.dir=Math.atan2(r,a),0):(t.x=n,t.z=i,1)}stepTo(t,e){let n=-1,i=e?e[de(t.tx,t.tz)]:0,r=[];for(let a=0;a<4;a++){let o=t.tx+xn[a][0],l=t.tz+xn[a][1];if(this.at(o,l)===1)if(e){let h=e[de(o,l)];h<i&&(!r.length||h<r[0][1]?r=[[a,h]]:h===r[0][1]&&r.push([a,h]))}else(!(t.ld!==void 0&&a===(t.ld+2)%4)||Math.random()<.04)&&r.push([a,0])}if(!r.length){if(e)return 0;if(t.ld!==void 0&&this.at(t.tx+xn[(t.ld+2)%4][0],t.tz+xn[(t.ld+2)%4][1])===1)r=[[(t.ld+2)%4,0]];else return 0}return n=ll(r)[0],t.ld=n,t.tx+=xn[n][0],t.tz+=xn[n][1],1}guest(t,e){if(t.t+=e,t.hun=Math.min(100,t.hun+e*.32),t.thi=Math.min(100,t.thi+e*.4),t.wc=Math.min(100,t.wc+e*.14),t.en=Math.max(0,t.en-e*.17),t.nau=Math.max(0,t.nau-e*1.1),t.hun>85&&(t.hap-=e*.28),t.thi>85&&(t.hap-=e*.34),t.wc>88&&(t.hap-=e*.4),t.hap=Ze(t.hap,0,100),t.st==="walk"){if(!this.move(t,e))return;let n=de(t.tx,t.tz);if(this.cell[n]!==1){for(let[i,r]of xn)if(this.at(t.tx+i,t.tz+r)===1){t.tx+=i,t.tz+=r;return}t.gone=1;return}if(this.lit[n]>.6&&(t.hap-=.5,Math.random()<.1&&(t.th="This path is filthy")),t.trash&&Math.random()<.16){let i=0;for(let r=-2;r<3&&!i;r++)for(let a=-2;a<3;a++){let o=this.by.get(this.oid[de(Ze(t.tx+a,0,59),Ze(t.tz+r,0,59))]);if(o&&o.k==="bin"){i=1;break}}i||(this.lit[n]=Math.min(3,this.lit[n]+.5)),t.trash=0}if(t.nau>72&&Math.random()<.12&&(this.lit[n]=Math.min(3,this.lit[n]+1),t.nau=20,t.hap-=6,t.th="I do not feel so good"),t.en<45&&Math.random()<.2)for(let[i,r]of xn){let a=this.by.get(this.oid[de(Ze(t.tx+i,0,59),Ze(t.tz+r,0,59))]);if(a&&a.k==="bench"){t.st="sit",t.w=6+Math.random()*6;return}}if(t.leave){let i=this.gate();if(i[n]===0){t.gone=1,this.out(t);return}this.stepTo(t,i)||(t.gone=1);return}if((!t.goal||!this.by.has(t.goal.id)||!t.goal.open||t.goal.brk)&&(t.goal=null,this.choose(t)),t.goal){let i=this.field(t.goal);if(i[n]===0){let r=t.goal;if(t.o=r,r.g==="f")t.st="buy",t.w=1.6;else{if(r.q.length>24){t.goal=null,t.hap-=1;return}r.q.push(t),t.st="queue",t.w=0,t.qx=t.x,t.qz=t.z}return}(i[n]===65535||!this.stepTo(t,i))&&(t.goal=null)}else this.stepTo(t,t.leave?this.gate():null)||(t.w9=(t.w9||0)+1,t.w9>6&&(t.leave=1))}else if(t.st==="sit")t.w-=e,t.en=Math.min(100,t.en+e*4),t.w<0&&(t.st="walk");else if(t.st==="buy"){if(t.w-=e,t.w>0)return;let n=t.o,i=he[n.k];if(t.st="walk",t.goal=null,t.o=null,n.p>t.cash)return;t.cash-=n.p,n.p&&this.take(n.p,n),n.n++,i.f==="hun"?(t.hun=Math.max(0,t.hun-(n.k==="burg"?75:48)),t.thi+=n.k==="popc"?16:n.k==="ice"?-22:6,t.wc+=14,t.hap+=5,t.trash=1):i.f==="thi"?(t.thi=0,t.wc+=22,t.hap+=4,t.trash=1):i.f==="wc"?(t.wc=0,t.hap+=4):i.f==="aid"?(t.nau=0,t.hap+=3):(t.toy=1,t.hap+=9),t.th=i.f==="wc"?"Much better":i.f==="aid"?"I feel better now":i.f==="toy"?"Look what I got!":"That was good";let r=i.c*0;this.cash-=i.f==="toy"?2:i.f==="wc"||i.f==="aid"?0:1}else if(t.st==="queue"&&(t.w+=e,t.w>35&&(t.hap-=e*.22*(this.staff.ent?Math.max(.3,1-.25*this.staff.ent):1)),t.w>110||t.o.brk||!t.o.open)){let n=t.o;n.q=n.q.filter(i=>i!==t),t.th=n.brk?`${this.nm(n)} broke down`:"I am tired of waiting",t.hap-=4,this.free(t)}}out(t){this.sumH+=(t.hap-this.sumH)*.06}ops(t,e){if(t.age+=e,t.brk){t.brk+=e;return}if(t.k==="coaster"&&!t.S)return;let n=t.k==="coaster"?16:he[t.k].cap,i=t.k==="coaster"?t.S.time+1:he[t.k].dur;if(t.st){if(t.tt+=e,t.tt>=i){t.st=0,t.tt=0,t.on=0;for(let r of t.rd||[]){if(r.st!=="ride")continue;let a=t.E;t.n++,r.done.push(t.id),r.done.length>12&&r.done.shift(),r.hap+=2+a*1.5-(t.I>r.lik+1?5:0),r.nau=Math.min(100,r.nau+t.N*(3.4+Math.random()*3.4)-5),r.en-=3,r.th=a>7?`${this.nm(t)} was amazing!`:a>4?`${this.nm(t)} was great`:`${this.nm(t)} was nice`,this.free(r);let o=this.near(t);if(o.length){let l=ll(o);r.tx=l%60,r.tz=l/60|0,r.x=r.tx+.5+r.ox,r.z=r.tz+.5+r.oz}}t.rd=[],t.age>140&&Math.random()<.012+Math.min(.03,t.age/4e4)&&(t.brk=.01,this.say(`${t.k==="coaster"?t.name:he[t.k].n} broke down`,t))}}else if(t.tt+=e,t.q.length&&(t.q.length>=n||t.tt>5)){let r=t.q.splice(0,n),a=0;t.rd=[];for(let o of r){if(o.cash<t.p){this.free(o);continue}o.cash-=t.p,t.p&&this.take(t.p,t),o.st="ride",t.rd.push(o),a++}a&&(t.st=1,t.tt=0,t.on=a,t.runs=(t.runs||0)+1)}else t.q.length||(t.tt=Math.min(t.tt,3))}staffers(t){let e=this.staff.jan+this.staff.mec+this.staff.ent;if(this.men.length!==e){this.men=[];for(let n in this.staff)for(let i=0;i<this.staff[n];i++)this.men.push({k:n,x:30,z:On[1]-.5,tx:30,tz:On[1]-1,ox:(Math.random()-.5)*.4,oz:(Math.random()-.5)*.4,sp:1.25,dir:0,w:0})}for(let n of this.men){if(n.w>0){if(n.w-=t,n.w<=0&&n.fix){let r=this.by.get(n.fix);r&&(r.brk=0,r.age=0),n.fix=0}continue}if(!this.move(n,t))continue;let i=de(n.tx,n.tz);if(this.cell[i]!==1){n.tx=30,n.tz=On[1]-1,n.x=30,n.z=On[1]-.5;continue}if(n.k==="jan"){if(this.lit[i]>.1){this.lit[i]=0,n.w=1.4;continue}let r=null;for(let[a,o]of xn)this.at(n.tx+a,n.tz+o)===1&&this.lit[de(n.tx+a,n.tz+o)]>.1&&(r=[a,o]);if(r){n.tx+=r[0],n.tz+=r[1];continue}}if(n.k==="mec"){let r=this.objs.find(a=>a.brk&&!this.men.some(o=>o!==n&&o.go===a.id));if(n.go=r?r.id:0,r){let a=this.field(r);if(a[i]===0){n.w=7,n.fix=r.id;continue}if(a[i]<65535){this.stepTo(n,a);continue}}}if(this.stepTo(n,null),n.k==="ent")for(let r of this.gs)Math.hypot(r.x-n.x,r.z-n.z)<2.4&&(r.hap=Math.min(100,r.hap+.7))}}step(t){if(this.t+=t,!this.stop)for(let e of this.objs)e.g==="r"&&(e.open||e.st)&&this.ops(e,t);for(let e of this.gs)this.guest(e,t);if(this.gs=this.gs.filter(e=>!e.gone),this.staffers(t),this.in=this.gs.length,this.sp-=t,this.sp<=0&&!this.shut){this.sp=.8;let e=this.cap(),n=Ze((e-this.in)/Math.max(14,e*.35),0,1);this.in<$c&&this.in<e&&Math.random()<.16+n*.5&&this.spawn()}this.m9=(this.m9||0)+t,this.m9>=5&&(this.m9-=5,this.slow())}cap(){let t=this.objs.filter(a=>a.g==="r"&&a.open&&!a.brk&&(a.fv===this.pv,1)&&this.reach(a)),e=0,n=new Set;for(let a of t)e+=(a.k==="coaster"?8+a.E*3.2:5+a.E*2.2)*(n.has(a.k)&&a.k!=="coaster"?.45:1),n.add(a.k);if(!t.length)return 6;let i=8+t.reduce((a,o)=>a+o.E*.8,0),r=Ze(1.5-this.fee/i,.05,1.05);return Math.min($c,(e+12)*r*(.6+this.rating/1e3*.85))}slow(){let t=0;for(let c of this.objs)c.g==="s"&&(t+=he[c.k].b);this.beauty=t;let e=0,n=0;for(let c=0;c<3600;c++)this.cell[c]===1&&(n++,e+=this.lit[c]);this.dirt=n?e/n:0;let i=this.gs.length>3?this.gs.reduce((c,d)=>c+d.hap,0)/this.gs.length:this.sumH,r=this.rides(),a=r.reduce((c,d)=>c+d.E,0),o=new Set(r.map(c=>c.k==="coaster"?"c"+c.id:c.k)).size,l=this.objs.filter(c=>c.brk).length;this.hap=i;let h=Ze(i*4.4+Math.min(230,a*4.2)+o*9+Math.min(120,t*.9)-this.dirt*420-l*35,0,999);this.rating=Math.round(this.rating+(h-this.rating)*.12);let u=0;for(let c of this.objs)he[c.k]?.up&&c.open?u+=he[c.k].up:c.k==="coaster"&&c.open&&(u+=26+c.t.length*.12);for(let c in this.staff)u+=this.staff[c]*cl[c][1];let f=u/12;this.cash-=f,this.spent+=f,this.hist.push(this.acc-f),this.hist.length>24&&this.hist.shift(),this.acc=0,this.inc=this.hist.reduce((c,d)=>c+d,0)/this.hist.length*12;for(let c=0;c<Ni.length;c++)!(this.gbits>>c&1)&&Ni[c][2](this)&&(this.gbits|=1<<c,this.onGoal?.(c))}save(){let t=[],e=0,n=0,i=[];for(let r=0;r<3600;r++){let a=this.cell[r]===1?1:0;a===n?e++:(i.push(e),e=1,n=a)}return i.push(e),{v:1,n:this.name,m:Math.round(this.cash),fee:this.fee,l:this.land,ea:Math.round(this.earned),sp:Math.round(this.spent),tot:this.total,g:this.gbits,f:this.flag,s:[this.staff.jan,this.staff.mec,this.staff.ent],r:this.rating,inc:Math.round(this.inc),pv:i.map(r=>r.toString(36)).join("."),o:this.objs.filter(r=>r.k!=="coaster").map(r=>[r.k,r.x,r.z,r.r,r.g==="s"?"":r.p,r.open?"":0,r.n||"",Math.round(r.inc)||""].join(",").replace(/,+$/,"")).join(";"),c:this.objs.filter(r=>r.k==="coaster").map(r=>({n:r.name,t:r.t,s:[r.s.x,r.s.z,r.s.d],c:r.col,w:r.wd?1:0,p:r.p,o:r.open?1:0,u:r.own?1:0,q:r.pset?1:0,k:r.n,i:Math.round(r.inc)}))}}load(t){this.name=String(t.n||"My Park").slice(0,24),this.cash=+t.m||0,this.fee=Ze(+t.fee||0,0,60),this.land=Ze(t.l|0,0,Di.length-1),this.earned=+t.ea||0,this.spent=+t.sp||0,this.total=t.tot|0,this.gbits=t.g|0,this.flag=t.f||{},[this.staff.jan,this.staff.mec,this.staff.ent]=(t.s||[0,0,0]).map(i=>Ze(i|0,0,9)),this.rating=Ze(t.r|0,0,999),this.inc=+t.inc||0;let e=0,n=0;for(let i of String(t.pv||"").split(".")){let r=parseInt(i,36)||0;if(n)for(let a=0;a<r&&e+a<3600;a++)this.cell[e+a]=1;e+=r,n^=1}for(let i of t.c||[]){let r={x:+i.s[0],z:+i.s[1],d:i.s[2]&3};if(this.station(r,String(i.n).slice(0,24),i.c,1))continue;let a=this.last;rn(r,String(i.t||""))&&(a.t=String(i.t||"")),a.wd=i.w,a.own=i.u,a.pset=i.q,a.p=+i.p||0,a.n=i.k|0,a.inc=+i.i||0,this.mark(a),a.t&&di(r,a.t)&&(this.test(a).ok&&(a.open=i.o),a.pset&&(a.p=+i.p||0))}for(let i of String(t.o||"").split(";")){if(!i)continue;let[r,a,o,l,h,u,f,c]=i.split(",");if(!he[r]||this.add(r,+a,+o,+l&3,1))continue;let m=this.last;h!==void 0&&h!==""&&(m.p=+h),u==="0"&&(m.open=0),m.n=+f||0,m.inc=+c||0}for(let i of this.objs)i.k==="coaster"&&i.t&&i.S&&this.test(i);this.pv++,this.dirty=1}};function hl(){let s=new ys,t=(i,r,a,o)=>s.add(i,r,a,o,1);for(let i=40;i<57;i++)for(let r of[29,30])s.path(r,i,1,1);for(let i=22;i<38;i++)for(let r of[46,47])s.path(i,r,1,1);t("carou",31,42,0),t("drink",28,50,1),t("burg",31,50,1);for(let[i,r]of[[28,54],[31,54],[28,52],[31,52],[28,48],[31,48]])t("lamp",i,r);for(let[i,r]of[[27,55],[26,55],[32,55],[33,55]])t("flow",i,r);for(let[i,r]of[[28,45],[31,45]])t("bin",i,r);for(let[i,r]of[[24,45],[35,45],[24,48],[35,48]])t("bench",i,r);let e=9,n=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<46;i++){let r=14+Math.floor(n()*32),a=24+Math.floor(n()*32);Math.abs(r-29.5)>3&&!(a>43&&a<50&&r>20&&r<39)&&!s.no("tree",r,a,0)&&t(n()<.5?"tree":n()<.7?"pine":"cher",r,a)}for(let i of s.objs)i.g==="f"&&(i.open=1);return s.cash=15e3,s.rating=350,s}var wh=0,Hl=1,Th=2;var Wl=0,Ur=1,Ah=2,Ks=3,qi=0,hn=1,li=2,hs=0,Js=1,Xl=2,ql=3,$l=4,Eh=5;var us=100,Rh=101,Ch=102,Ih=103,Ph=104,Lh=200,Dh=201,Nh=202,Uh=203,Yl=204,Zl=205,Fh=206,Oh=207,Bh=208,kh=209,zh=210,Gh=211,Vh=212,Hh=213,Wh=214,Ea=0,Ra=1,Ca=2,Fs=3,Ia=4,Pa=5,La=6,Da=7,ro=0,Xh=1,qh=2,ci=0,Kl=1,Jl=2,jl=3,Ql=4,tc=5,ec=6,nc=7;var ic=300,Mi=301,$i=302,Fr=303,Or=304,Na=1e3,ei=1001,Ua=1002,we=1003,ao=1004;var sc=1005;var on=1006,$h=1007;var bi=1008;var vn=1009,rc=1010,ac=1011,js=1012,oo=1013,Xn=1014,un=1015,qn=1016,lo=1017,co=1018,fs=1020,oc=35902,lc=35899,cc=1021,hc=1022,$n=1023,ii=1026,hi=1027,ho=1028,uo=1029,Yi=1030,fo=1031;var po=1033,Br=33776,kr=33777,zr=33778,Gr=33779,mo=35840,go=35841,xo=35842,_o=35843,vo=36196,yo=37492,Mo=37496,bo=37488,So=37489,Vr=37490,wo=37491,To=37808,Ao=37809,Eo=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,ko=36492,zo=36494,Go=36495,Vo=36283,Ho=36284,Hr=36285,Wo=36286;var gr=2300,Fa=2301,Ta=2302,Ul=2303,Fl=2400,Ol=2401,Bl=2402;var Yh=3200;var Xo=0,Zh=1,Si="",We="srgb",xr="srgb-linear",_r="linear",xe="srgb";var Aa=7680;var Kh=519,Jh=512,jh=513,Qh=514,uc=515,tu=516,eu=517,fc=518,dc=519,nu=35044;var pc="300 es",Cn=2e3,Os=2001;function cf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hf.Float16Array=Float16Array);function uf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function iu(){let s=vr("canvas");return s.style.display="block",s}var Yc={},Bs=null;function mc(...s){let t="THREE."+s.shift();Bs?Bs("log",t,...s):console.log(t,...s)}function su(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=su(s);let t="THREE."+s.shift();if(Bs)Bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=su(s);let t="THREE."+s.shift();if(Bs)Bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ni(...s){let t=s.join(" ");t in Yc||(Yc[t]=!0,Ht(...s))}function ru(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var au={[Ea]:Ea,[Ca]:La,[Ia]:Ia,[Fs]:Pa,[Ra]:Ra,[La]:Ca,[Da]:Da,[Pa]:Fs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Oa=180/Math.PI;function Wr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function ff(s,t){return(s%t+t)%t}function fl(s,t,e){return(1-e)*s+e*t}function qo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function gc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Mc=class Mc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mc.prototype.isVector2=!0;var Zt=Mc,In=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],u=n[i+2],f=n[i+3],c=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||l!==c||h!==d||u!==m){let g=l*c+h*d+u*m+f*M;g<0&&(c=-c,d=-d,m=-m,M=-M,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);x=Math.sin(x*v)/E,o=Math.sin(o*v)/E,l=l*x+c*o,h=h*x+d*o,u=u*x+m*o,f=f*x+M*o}else{l=l*x+c*o,h=h*x+d*o,u=u*x+m*o,f=f*x+M*o;let v=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=v,h*=v,u*=v,f*=v}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a],c=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-h*c,t[e+1]=l*m+u*c+h*f-o*d,t[e+2]=h*m+u*d+o*c-l*f,t[e+3]=u*m-o*f-l*c-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(i/2),f=o(r/2),c=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=c*u*f+h*d*m,this._y=h*d*f-c*u*m,this._z=h*u*m+c*d*f,this._w=h*u*f-c*d*m;break;case"YXZ":this._x=c*u*f+h*d*m,this._y=h*d*f-c*u*m,this._z=h*u*m-c*d*f,this._w=h*u*f+c*d*m;break;case"ZXY":this._x=c*u*f-h*d*m,this._y=h*d*f+c*u*m,this._z=h*u*m+c*d*f,this._w=h*u*f-c*d*m;break;case"ZYX":this._x=c*u*f-h*d*m,this._y=h*d*f+c*u*m,this._z=h*u*m-c*d*f,this._w=h*u*f+c*d*m;break;case"YZX":this._x=c*u*f+h*d*m,this._y=h*d*f+c*u*m,this._z=h*u*m-c*d*f,this._w=h*u*f-c*d*m;break;case"XZY":this._x=c*u*f-h*d*m,this._y=h*d*f-c*u*m,this._z=h*u*m+c*d*f,this._w=h*u*f+c*d*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],c=n+o+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+i*h-r*l,this._y=i*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-i*o,this._w=a*u-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bc=class bc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),u=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=i+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bc.prototype.isVector3=!0;var z=bc,dl=new z,Zc=new In,Sc=class Sc{constructor(t,e,n,i,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],c=n[2],d=n[5],m=n[8],M=i[0],g=i[3],x=i[6],v=i[1],E=i[4],T=i[7],R=i[2],S=i[5],p=i[8];return r[0]=a*M+o*v+l*R,r[3]=a*g+o*E+l*S,r[6]=a*x+o*T+l*p,r[1]=h*M+u*v+f*R,r[4]=h*g+u*E+f*S,r[7]=h*x+u*T+f*p,r[2]=c*M+d*v+m*R,r[5]=c*g+d*E+m*S,r[8]=c*x+d*T+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+i*r*h-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,c=o*l-u*r,d=h*r-a*l,m=e*f+n*c+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(i*h-u*n)*M,t[2]=(o*n-i*a)*M,t[3]=c*M,t[4]=(u*e-i*l)*M,t[5]=(i*r-o*e)*M,t[6]=d*M,t[7]=(n*l-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;var Wt=Sc,pl=new Wt,Kc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){let s={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?_r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}var oe=mf();function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ms,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=vr("canvas")),Ms.width=t.width,Ms.height=t.height;let i=Ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ml(i[a].image)):r.push(ml(i[a]))}else r=ml(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var xf=0,gl=new z,ln=class s extends si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ei,i=ei,r=on,a=bi,o=$n,l=vn,h=s.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Wr(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=ic;ln.DEFAULT_ANISOTROPY=1;var wc=class wc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],u=l[4],f=l[8],c=l[1],d=l[5],m=l[9],M=l[2],g=l[6],x=l[10];if(Math.abs(u-c)<.01&&Math.abs(f-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+M)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,T=(d+1)/2,R=(x+1)/2,S=(u+c)/4,p=(f+M)/4,b=(m+g)/4;return E>T&&E>R?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=S/n,r=p/n):T>R?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=S/i,r=b/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=p/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-M)*(f-M)+(c-u)*(c-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-M)/v,this.z=(c-u)/v,this.w=Math.acos((h+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;var ye=wc,ka=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=we,this.minFilter=we,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=we,this.minFilter=we,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var so=class so{constructor(t,e,n,i,r,a,o,l,h,u,f,c,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,u,f,c,d,m,M,g)}set(t,e,n,i,r,a,o,l,h,u,f,c,d,m,M,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=u,x[10]=f,x[14]=c,x[3]=d,x[7]=m,x[11]=M,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new so().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=a*u,d=a*f,m=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=c-M*h,e[9]=-o*l,e[2]=M-c*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,d=l*f,m=h*u,M=h*f;e[0]=c+M*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=M+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,d=l*f,m=h*u,M=h*f;e[0]=c-M*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=M-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,d=a*f,m=o*u,M=o*f;e[0]=l*u,e[4]=m*h-d,e[8]=c*h+M,e[1]=l*f,e[5]=M*h+c,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,d=a*h,m=o*l,M=o*h;e[0]=l*u,e[4]=M-c*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=d*f+m,e[10]=c-M*f}else if(t.order==="XZY"){let c=a*l,d=a*h,m=o*l,M=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=c*f+M,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=M*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_f,t,vf)}lookAt(t,e,n){let i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ui.crossVectors(n,Mn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ui.crossVectors(n,Mn)),Ui.normalize(),Qr.crossVectors(Mn,Ui),i[0]=Ui.x,i[4]=Qr.x,i[8]=Mn.x,i[1]=Ui.y,i[5]=Qr.y,i[9]=Mn.y,i[2]=Ui.z,i[6]=Qr.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],c=n[9],d=n[13],m=n[2],M=n[6],g=n[10],x=n[14],v=n[3],E=n[7],T=n[11],R=n[15],S=i[0],p=i[4],b=i[8],I=i[12],A=i[1],N=i[5],U=i[9],D=i[13],k=i[2],X=i[6],Z=i[10],H=i[14],Q=i[3],q=i[7],et=i[11],gt=i[15];return r[0]=a*S+o*A+l*k+h*Q,r[4]=a*p+o*N+l*X+h*q,r[8]=a*b+o*U+l*Z+h*et,r[12]=a*I+o*D+l*H+h*gt,r[1]=u*S+f*A+c*k+d*Q,r[5]=u*p+f*N+c*X+d*q,r[9]=u*b+f*U+c*Z+d*et,r[13]=u*I+f*D+c*H+d*gt,r[2]=m*S+M*A+g*k+x*Q,r[6]=m*p+M*N+g*X+x*q,r[10]=m*b+M*U+g*Z+x*et,r[14]=m*I+M*D+g*H+x*gt,r[3]=v*S+E*A+T*k+R*Q,r[7]=v*p+E*N+T*X+R*q,r[11]=v*b+E*U+T*Z+R*et,r[15]=v*I+E*D+T*H+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],c=t[10],d=t[14],m=t[3],M=t[7],g=t[11],x=t[15],v=l*d-h*c,E=o*d-h*f,T=o*c-l*f,R=a*d-h*u,S=a*c-l*u,p=a*f-o*u;return e*(M*v-g*E+x*T)-n*(m*v-g*R+x*S)+i*(m*E-M*R+x*p)-r*(m*T-M*S+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+i*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],c=t[10],d=t[11],m=t[12],M=t[13],g=t[14],x=t[15],v=e*o-n*a,E=e*l-i*a,T=e*h-r*a,R=n*l-i*o,S=n*h-r*o,p=i*h-r*l,b=u*M-f*m,I=u*g-c*m,A=u*x-d*m,N=f*g-c*M,U=f*x-d*M,D=c*x-d*g,k=v*D-E*U+T*N+R*A-S*I+p*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/k;return t[0]=(o*D-l*U+h*N)*X,t[1]=(i*U-n*D-r*N)*X,t[2]=(M*p-g*S+x*R)*X,t[3]=(c*S-f*p-d*R)*X,t[4]=(l*A-a*D-h*I)*X,t[5]=(e*D-i*A+r*I)*X,t[6]=(g*T-m*p-x*E)*X,t[7]=(u*p-c*T+d*E)*X,t[8]=(a*U-o*A+h*b)*X,t[9]=(n*A-e*U-r*b)*X,t[10]=(m*S-M*T+x*v)*X,t[11]=(f*T-u*S-d*v)*X,t[12]=(o*I-a*N-l*b)*X,t[13]=(e*N-n*I+i*b)*X,t[14]=(M*E-m*R-g*v)*X,t[15]=(u*R-f*E+c*v)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,u*o+n,u*l-i*a,0,h*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,c=r*h,d=r*u,m=r*f,M=a*u,g=a*f,x=o*f,v=l*h,E=l*u,T=l*f,R=n.x,S=n.y,p=n.z;return i[0]=(1-(M+x))*R,i[1]=(d+T)*R,i[2]=(m-E)*R,i[3]=0,i[4]=(d-T)*S,i[5]=(1-(c+x))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+E)*p,i[9]=(g-v)*p,i[10]=(1-(c+M))*p,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(i[0],i[1],i[2]).length(),o=bs.set(i[4],i[5],i[6]).length(),l=bs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Bn.copy(this);let h=1/a,u=1/o,f=1/l;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Cn,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(n-i),c=(e+t)/(e-t),d=(n+i)/(n-i),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Cn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Os)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Cn,l=!1){let h=this.elements,u=2/(e-t),f=2/(n-i),c=-(e+t)/(e-t),d=-(n+i)/(n-i),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Cn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Os)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};so.prototype.isMatrix4=!0;var _e=so,bs=new z,Bn=new _e,_f=new z(0,0,0),vf=new z(1,1,1),Ui=new z,Qr=new z,Mn=new z,jc=new _e,Qc=new In,Hn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],u=i[9],f=i[2],c=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yf=0,th=new z,Ss=new In,pi=new _e,ta=new z,hr=new z,Mf=new z,bf=new In,eh=new z(1,0,0),nh=new z(0,1,0),ih=new z(0,0,1),sh={type:"added"},Sf={type:"removed"},ws={type:"childadded",child:null},xl={type:"childremoved",child:null},_l=!0,vl=!0,tn=class s extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new Hn,n=new In,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Wt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=vl,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hr,ta,this.up):pi.lookAt(ta,hr,this.up),this.quaternion.setFromRotationMatrix(pi),i&&(pi.extractRotation(i.matrixWorld),Ss.setFromRotationMatrix(pi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),ws.child=t,this.dispatchEvent(ws),ws.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sf),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),c=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl=t}};tn.DEFAULT_UP=new z(0,1,0);var Qe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),x=this._getHandJoint(h,M);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=u.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&c>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function yl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=ff(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yl(a,r,t+1/3),this.g=yl(a,r,t),this.b=yl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return oe.workingToColorSpace(Je.copy(this),t),Math.round(le(Je.r*255,0,255))*65536+Math.round(le(Je.g*255,0,255))*256+Math.round(le(Je.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=We){oe.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(ss),kn.s===0&&(kn.h=ss.h),ss.s===0&&(ss.h=kn.h);let n=fl(kn.h,ss.h,e),i=fl(kn.s,ss.s,e),r=fl(kn.l,ss.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Kt;Kt.NAMES=ou;var Mr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new z,mi=new z,Ml=new z,gi=new z,Ts=new z,As=new z,rh=new z,bl=new z,Sl=new z,wl=new z,Tl=new ye,Al=new ye,El=new ye,br=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zn.subVectors(t,e),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){zn.subVectors(i,e),mi.subVectors(n,e),Ml.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(mi),l=zn.dot(Ml),h=mi.dot(mi),u=mi.dot(Ml),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(h*l-o*u)*c,m=(a*u-o*l)*c;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Tl.setScalar(0),Al.setScalar(0),El.setScalar(0),Tl.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,n),El.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(t,e,n,i){return zn.subVectors(n,e),mi.subVectors(t,e),zn.cross(mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ts.subVectors(i,n),As.subVectors(r,n),bl.subVectors(t,n);let l=Ts.dot(bl),h=As.dot(bl);if(l<=0&&h<=0)return e.copy(n);Sl.subVectors(t,i);let u=Ts.dot(Sl),f=As.dot(Sl);if(u>=0&&f<=u)return e.copy(i);let c=l*f-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ts,a);wl.subVectors(t,r);let d=Ts.dot(wl),m=As.dot(wl);if(m>=0&&d<=m)return e.copy(r);let M=d*h-l*m;if(M<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(As,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return rh.subVectors(r,i),o=(f-u)/(f-u+(d-m)),e.copy(i).addScaledVector(rh,o);let x=1/(g+M+c);return a=M*x,o=c*x,e.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),na.subVectors(this.max,ur),Es.subVectors(t.a,ur),Rs.subVectors(t.b,ur),Cs.subVectors(t.c,ur),!Rl(Tf,Es,Rs,Cs,na)))return!1;Fi.subVectors(Rs,Es),Oi.subVectors(Cs,Rs),rs.subVectors(Es,Cs);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return Rl(e,Es,Rs,Cs,na)?(ia.crossVectors(Fi,Oi),e=[ia.x,ia.y,ia.z],Rl(e,Es,Rs,Cs,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,ea=new wn,Es=new z,Rs=new z,Cs=new z,Fi=new z,Oi=new z,rs=new z,ur=new z,na=new z,ia=new z,as=new z,Tf=[1,0,0,0,1,0,0,0,1];function Rl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){as.fromArray(s,r);let o=i.x*Math.abs(as.x)+i.y*Math.abs(as.y)+i.z*Math.abs(as.z),l=t.dot(as),h=e.dot(as),u=n.dot(as);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Be=new z,sa=new Zt,Af=0,an=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var Hs=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ef=new wn,fr=new z,Cl=new z,ki=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ef.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Cl)),this.expandByPoint(fr.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rf=0,Rn=new _e,Il=new tn,Is=new z,bn=new wn,dr=new wn,Qn=new z,ra=new z,aa=new z,cn=class s extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?Ws:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,bn.min),aa.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ra.addVectors(bn.min,dr.min),aa.addVectors(bn.max,dr.max),bn.expandByPoint(ra),bn.expandByPoint(aa)):(bn.expandByPoint(dr.min),bn.expandByPoint(dr.max))}bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Qn.fromBufferAttribute(o,h),l&&(Is.fromBufferAttribute(t,h),Qn.add(Is)),i=Math.max(i,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,l[I]=new z;let u=new z,f=new z,c=new z,d=new Zt,m=new Zt,M=new Zt,g=new z,x=new z;function v(I,A,N){h[I]=h[A]=h[N]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,A),c.fromBufferAttribute(n,N),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,A),M.fromBufferAttribute(r,N),f.sub(u),c.sub(u),m.sub(d),M.sub(d);let U=1/(m.x*M.y-M.x*m.y);isFinite(U)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(c,-m.y).multiplyScalar(U),x.copy(c).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(U),o[I].add(g),o[A].add(g),o[N].add(g),l[I].add(x),l[A].add(x),l[N].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,A=E.length;I<A;++I){let N=E[I],U=N.start,D=N.count;for(let k=U,X=Math.min(t.count,U+D);k<X;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new z,R=new z,S=new z,p=new z;function b(I){S.fromBufferAttribute(i,I),p.copy(S);let A=o[I];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),R.crossVectors(p,A);let U=R.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,U)}for(let I=0,A=n.count;I<A;++I)h[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,h=new z,u=new z,f=new z;if(t)for(let c=0,d=t.count;c<d;c+=3){let m=t.getX(c+0),M=t.getX(c+1),g=t.getX(c+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,d=e.count;c<d;c+=3)i.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,c=new h.constructor(l.length*u),d=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let x=0;x<u;x++)c[m++]=h[d++]}return new an(c,u,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let c=h[u],d=t(c,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,c=h.length;f<c;f++){let d=h[f];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let u=i[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let c=0,d=f.length;c<d;c++)u.push(f[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pl=new z,Cf=new z,If=new Wt,Vn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pl.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Pl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||If.getNormalMatrix(t),i=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pf=0,zi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Js,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new z,Ll=new z,oa=new z,la=new z,Sr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ll.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(oa),o=la.dot(this.direction),l=-la.dot(oa),h=la.lengthSq(),u=Math.abs(1-a*a),f,c,d,m;if(u>0)if(f=a*l-o,c=a*o-l,m=r*u,f>=0)if(c>=-m)if(c<=m){let M=1/u;f*=M,c*=M,d=f*(f+a*c+2*o)+c*(a*f+c+2*l)+h}else c=r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;else c=-r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;else c<=-m?(f=Math.max(0,-(-a*r+o)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h):c<=m?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+h):(f=Math.max(0,-(a*r+o)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h);else c=a>0?-r:r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ll).addScaledVector(oa,c),d}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),i=_i.dot(_i)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,i=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,i=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(o=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,f=t.x-a.x,c=t.y-a.y,d=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,x=n.x-a.x,v=n.y-a.y,E=n.z-a.z,T=Math.abs(l),R=Math.abs(h),S=Math.abs(u),p,b,I,A,N,U,D,k,X,Z,H,Q;if(T>=R&&T>=S?(I=l,U=f,X=m,Q=x,l>=0?(p=h,b=u,A=c,N=d,D=M,k=g,Z=v,H=E):(p=u,b=h,A=d,N=c,D=g,k=M,Z=E,H=v)):R>=S?(I=h,U=c,X=M,Q=v,h>=0?(p=u,b=l,A=d,N=f,D=g,k=m,Z=E,H=x):(p=l,b=u,A=f,N=d,D=m,k=g,Z=x,H=E)):(I=u,U=d,X=g,Q=E,u>=0?(p=l,b=h,A=f,N=c,D=m,k=M,Z=x,H=v):(p=h,b=l,A=c,N=f,D=M,k=m,Z=v,H=x)),I===0)return null;let q=p/I,et=b/I,gt=1/I,St=A-q*U,kt=N-et*U,Y=D-q*X,at=k-et*X,ft=Z-q*Q,wt=H-et*Q,dt=ft*at-wt*Y,Ot=St*wt-kt*ft,ie=Y*kt-at*St;if(i){if(dt<0||Ot<0||ie<0)return null}else if((dt<0||Ot<0||ie<0)&&(dt>0||Ot>0||ie>0))return null;let Nt=dt+Ot+ie;if(Nt===0)return null;let te=gt*(dt*U+Ot*X+ie*Q);return(Nt>0?te<0:te>0)?null:this.at(te/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ah=new _e,os=new Sr,ca=new ki,oh=new z,ha=new z,ua=new z,fa=new z,lh=new z,ch=new z,hh=new z,da=new Zt,pa=new Zt,ma=new Zt,Dl=new ye,ga=new ye,uh=new z,xa=new z,ue=class extends tn{constructor(t=new cn,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ga.setScalar(0);for(let h=0,u=a.length;h<u;h++){let f=l[h];f!==0&&(Dl.fromBufferAttribute(a[h],e),o?ga.addScaledVector(Dl,f):ga.addScaledVector(Dl.sub(n),f))}n.add(ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(ca.containsPoint(os.origin)===!1&&(os.intersectSphere(ca,oh)===null||os.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(ah.copy(r).invert(),os.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=c.length;m<M;m++){let g=c[m],x=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let T=v,R=E;T<R;T+=3){let S=o.getX(T),p=o.getX(T+1),b=o.getX(T+2);i=_a(this,x,t,n,h,u,f,S,p,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let v=o.getX(g),E=o.getX(g+1),T=o.getX(g+2);i=_a(this,a,t,n,h,u,f,v,E,T),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=c.length;m<M;m++){let g=c[m],x=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let T=v,R=E;T<R;T+=3){let S=T,p=T+1,b=T+2;i=_a(this,x,t,n,h,u,f,S,p,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let v=g,E=g+1,T=g+2;i=_a(this,a,t,n,h,u,f,v,E,T),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Lf(s,t,e,n,i,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===qi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(xa);return h<e.near||h>e.far?null:{distance:h,point:xa.clone(),object:s}}function _a(s,t,e,n,i,r,a,o,l,h){s.getVertexAttribute("position",o,ha),s.getVertexAttribute("position",l,ua),s.getVertexAttribute("position",h,fa);let u=Lf(s,t,e,n,ha,ua,fa,uh);if(u){let f=new z;br.getBarycoord(uh,ha,ua,fa,f),i&&(s.getVertexAttribute("uv",o,da),s.getVertexAttribute("uv",l,pa),s.getVertexAttribute("uv",h,ma),u.uv=new Zt().addScaledVector(da,f.x).addScaledVector(pa,f.y).addScaledVector(ma,f.z)),r&&(s.getVertexAttribute("uv1",o,da),s.getVertexAttribute("uv1",l,pa),s.getVertexAttribute("uv1",h,ma),u.uv1=new Zt().addScaledVector(da,f.x).addScaledVector(pa,f.y).addScaledVector(ma,f.z)),a&&(s.getVertexAttribute("normal",o,lh),s.getVertexAttribute("normal",l,ch),s.getVertexAttribute("normal",h,hh),u.normal=new z().addScaledVector(lh,f.x).addScaledVector(ch,f.y).addScaledVector(hh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new z,materialIndex:0};br.getNormal(ha,ua,fa,c.normal),u.face=c,u.barycoord=f}return u}var wr=class extends ln{constructor(t=null,e=1,n=1,i,r,a,o,l,h=we,u=we,f,c){super(null,a,o,l,h,u,i,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends an{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new _e,fh=new _e,va=[],dh=new wn,Df=new _e,pr=new ue,mr=new ki,ri=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Df)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),dh.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),mr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ps),fh.multiplyMatrices(n,Ps),pr.matrixWorld=fh,pr.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let l=va[a];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(i*this.count),i,this.count,ho,un));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new ki,Nf=new Zt(.5,.5),ya=new z,Gi=class{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],c=r[6],d=r[7],m=r[8],M=r[9],g=r[10],x=r[11],v=r[12],E=r[13],T=r[14],R=r[15];if(i[0].setComponents(h-a,d-u,x-m,R-v).normalize(),i[1].setComponents(h+a,d+u,x+m,R+v).normalize(),i[2].setComponents(h+o,d+f,x+M,R+E).normalize(),i[3].setComponents(h-o,d-f,x-M,R-E).normalize(),n)i[4].setComponents(l,c,g,T).normalize(),i[5].setComponents(h-l,d-c,x-g,R-T).normalize();else if(i[4].setComponents(h-l,d-c,x-g,R-T).normalize(),e===Cn)i[5].setComponents(h+l,d+c,x+g,R+T).normalize();else if(e===Os)i[5].setComponents(l,c,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Nf.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ya.x=i.normal.x>0?t.max.x:t.min.x,ya.y=i.normal.y>0?t.max.y:t.min.y,ya.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new _e,Ga=class s{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Gi),n[i].setFromProjectionMatrix(ph,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Gi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Tr=class extends ln{constructor(t=[],e=Mi,n,i,r,a,o,l,h,u){super(t,e,n,i,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cs=class extends ln{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends ln{constructor(t,e,n=Xn,i,r,a,o=we,l=we,h,u=ii,f=1){if(u!==ii&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,i,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends yi{constructor(t,e=Xn,n=Mi,i,r,a=we,o=we,l,h=ii){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class s extends cn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],c=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function m(M,g,x,v,E,T,R,S,p,b,I){let A=T/p,N=R/b,U=T/2,D=R/2,k=S/2,X=p+1,Z=b+1,H=0,Q=0,q=new z;for(let et=0;et<Z;et++){let gt=et*N-D;for(let St=0;St<X;St++){let kt=St*A-U;q[M]=kt*v,q[g]=gt*E,q[x]=k,h.push(q.x,q.y,q.z),q[M]=0,q[g]=0,q[x]=S>0?1:-1,u.push(q.x,q.y,q.z),f.push(St/p),f.push(1-et/b),H+=1}}for(let et=0;et<b;et++)for(let gt=0;gt<p;gt++){let St=c+gt+X*et,kt=c+gt+X*(et+1),Y=c+(gt+1)+X*(et+1),at=c+(gt+1)+X*et;l.push(St,kt,at),l.push(kt,Y,at),Q+=6}o.addGroup(d,Q,I),d+=Q,c+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class s extends cn{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],c=[],d=[],m=0,M=[],g=n/2,x=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(d,2));function v(){let T=new z,R=new z,S=0,p=(e-t)/n;for(let b=0;b<=r;b++){let I=[],A=b/r,N=A*(e-t)+t;for(let U=0;U<=i;U++){let D=U/i,k=D*l+o,X=Math.sin(k),Z=Math.cos(k);R.x=N*X,R.y=-A*n+g,R.z=N*Z,f.push(R.x,R.y,R.z),T.set(X,p,Z).normalize(),c.push(T.x,T.y,T.z),d.push(D,1-A),I.push(m++)}M.push(I)}for(let b=0;b<i;b++)for(let I=0;I<r;I++){let A=M[I][b],N=M[I+1][b],U=M[I+1][b+1],D=M[I][b+1];(t>0||I!==0)&&(u.push(A,N,D),S+=3),(e>0||I!==r-1)&&(u.push(N,U,D),S+=3)}h.addGroup(x,S,0),x+=S}function E(T){let R=m,S=new Zt,p=new z,b=0,I=T===!0?t:e,A=T===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*A,0),c.push(0,A,0),d.push(.5,.5),m++;let N=m;for(let U=0;U<=i;U++){let k=U/i*l+o,X=Math.cos(k),Z=Math.sin(k);p.x=I*Z,p.y=g*A,p.z=I*X,f.push(p.x,p.y,p.z),c.push(0,A,0),S.x=X*.5+.5,S.y=Z*.5*A+.5,d.push(S.x,S.y),m++}for(let U=0;U<i;U++){let D=R+U,k=N+U;T===!0?u.push(k,k+1,D):u.push(k+1,k,D),b+=3}h.addGroup(x,b,T===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class s extends qs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class s extends cn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),h(n),u(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new z,T=new z,R=new z;for(let S=0;S<e.length;S+=3)d(e[S+0],E),d(e[S+1],T),d(e[S+2],R),l(E,T,R,v)}function l(v,E,T,R){let S=R+1,p=[];for(let b=0;b<=S;b++){p[b]=[];let I=v.clone().lerp(T,b/S),A=E.clone().lerp(T,b/S),N=S-b;for(let U=0;U<=N;U++)U===0&&b===S?p[b][U]=I:p[b][U]=I.clone().lerp(A,U/N)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let A=Math.floor(I/2);I%2===0?(c(p[b][A+1]),c(p[b+1][A]),c(p[b][A])):(c(p[b][A+1]),c(p[b+1][A+1]),c(p[b+1][A]))}}function h(v){let E=new z;for(let T=0;T<r.length;T+=3)E.x=r[T+0],E.y=r[T+1],E.z=r[T+2],E.normalize().multiplyScalar(v),r[T+0]=E.x,r[T+1]=E.y,r[T+2]=E.z}function u(){let v=new z;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let T=g(v)/2/Math.PI+.5,R=x(v)/Math.PI+.5;a.push(T,1-R)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let E=a[v+0],T=a[v+2],R=a[v+4],S=Math.max(E,T,R),p=Math.min(E,T,R);S>.9&&p<.1&&(E<.2&&(a[v+0]+=1),T<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function c(v){r.push(v.x,v.y,v.z)}function d(v,E){let T=v*3;E.x=t[T+0],E.y=t[T+1],E.z=t[T+2]}function m(){let v=new z,E=new z,T=new z,R=new z,S=new Zt,p=new Zt,b=new Zt;for(let I=0,A=0;I<r.length;I+=9,A+=6){v.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),S.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),R.copy(v).add(E).add(T).divideScalar(3);let N=g(R);M(S,A+0,v,N),M(p,A+2,E,N),M(b,A+4,T,N)}}function M(v,E,T,R){R<0&&v.x===1&&(a[E]=v.x-1),T.x===0&&T.z===0&&(a[E]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Rr=class s extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ai=class s extends cn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,u=l+1,f=t/o,c=e/l,d=[],m=[],M=[],g=[];for(let x=0;x<u;x++){let v=x*c-a;for(let E=0;E<h;E++){let T=E*f-r;m.push(T,-v,0),M.push(0,0,1),g.push(E/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let E=v+h*x,T=v+h*(x+1),R=v+1+h*(x+1),S=v+1+h*x;d.push(E,T,S),d.push(T,R,S)}this.setIndex(d),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cr=class s extends cn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],u=[],f=[],c=new z,d=new z,m=new z;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let x=0;x<=i;x++){let v=x/i*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),h.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),m.subVectors(d,c).normalize(),u.push(m.x,m.y,m.z),f.push(x/i),f.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=i;g++){let x=(i+1)*M+g-1,v=(i+1)*(M-1)+g-1,E=(i+1)*(M-1)+g,T=(i+1)*M+g;l.push(x,v,T),l.push(v,E,T)}this.setIndex(l),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(mh(i))i.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(mh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function en(s){let t={};for(let e=0;e<s.length;e++){let n=ds(s[e]);for(let i in n)t[i]=n[i]}return t}function mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var lu={clone:ds,merge:en},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pn=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ma(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Hi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Hi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,o=2*e-n;break;case Bl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,l=2*n-e;break;case Bl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),M=m*m,g=M*m,x=-c*g+2*c*M-c*m,v=(1+c)*g+(-1.5-2*c)*M+(-.5+c)*m+1,E=(-1-d)*g+(1.5+d)*M+.5*m,T=d*g-d*M;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+v*a[h+R]+E*a[l+R]+T*a[f+R];return r}},$a=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(i-e),f=1-u;for(let c=0;c!==o;++c)r[c]=a[h+c]*f+a[l+c]*u;return r}},Ya=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends Hi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-e)/(i-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[h+g]*M+a[l+g]*m;return r}let c=o*2,d=t-1;for(let m=0;m!==o;++m){let M=a[h+m],g=a[l+m],x=d*c+m*2,v=f[x],E=f[x+1],T=t*c+m*2,R=u[T],S=u[T+1],p=kf(n,e,v,R,i);r[m]=cu(p,M,E,S,g)}return r}};function cu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Bf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function kf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=cu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Bf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ma(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ma(this.settings)&&(gh(this.settings.inTangents,t),gh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ma(this.settings)&&(xh(this.settings.inTangents,t),xh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&uf(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){zt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(i)l=!0;else{let f=o*n,c=f-n,d=f+n;for(let m=0;m!==n;++m){let M=e[f+m];if(M!==e[c+m]||M!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,c=a*n;for(let d=0;d!==n;++d)e[c+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ma(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function gh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function xh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Fa;var Wi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=gr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};Ka.prototype.ValueTypeName="color";var Ja=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};Ja.prototype.ValueTypeName="number";var ja=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),h=t*o;for(let u=h+o;h!==u;h+=4)In.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ir=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=gr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};Qa.prototype.ValueTypeName="vector";var to=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=h.length;f<c;f+=2){let d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new to,eo=class{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$s=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nl=new _e,_h=new z,vh=new z,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ba=new z,Sa=new In,ti=new z,Lr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,Sa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Sa,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ba,Sa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Sa,ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Bi=new z,yh=new Zt,Mh=new Zt,je=class extends Lr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,yh,Mh),e.subVectors(Mh,yh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends Lr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends no{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ds=-90,Ns=1,Zs=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new je(Ds,Ns,t,e);i.layers=this.layers,this.add(i);let r=new je(Ds,Ns,t,e);r.layers=this.layers,this.add(r);let a=new je(Ds,Ns,t,e);a.layers=this.layers,this.add(a);let o=new je(Ds,Ns,t,e);o.layers=this.layers,this.add(o);let l=new je(Ds,Ns,t,e);l.layers=this.layers,this.add(l);let h=new je(Ds,Ns,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,c,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},io=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _c="\\[\\]\\.:\\/",zf=new RegExp("["+_c+"]","g"),vc="[^"+_c+"]",Gf="[^"+_c.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",vc),Hf=/(WCOD+)?/.source.replace("WCOD",Gf),Wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),qf=new RegExp("^"+Vf+Hf+Wf+Xf+"$"),$f=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],zl=class{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zf,"")}static parseTrackName(t){let e=qf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);$f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(e.objectIndex)||wa.includes(i)||wa.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[i];if(a===void 0){let h=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=zl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);var bh=new _e,Nr=class{constructor(t,e,n=0,i=1/0){this.ray=new Sr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(t,e=!0,n=[]){return Gl(t,this,n,e),n.sort(Sh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Gl(t[i],this,n,e);return n.sort(Sh),n}};function Sh(s,t){return s.distance-t.distance}function Gl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Gl(r[a],t,e,!0)}}var Tc=class Tc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Tc.prototype.isMatrix2=!0;var Vl=Tc;function yc(s,t,e,n){let i=Yf(n);switch(e){case cc:return s*t;case ho:return s*t/i.components*i.byteLength;case uo:return s*t/i.components*i.byteLength;case Yi:return s*t*2/i.components*i.byteLength;case fo:return s*t*2/i.components*i.byteLength;case hc:return s*t*3/i.components*i.byteLength;case $n:return s*t*4/i.components*i.byteLength;case po:return s*t*4/i.components*i.byteLength;case Br:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:case _o:return Math.max(s,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(s,8)*Math.max(t,8)/2;case vo:case yo:case bo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Vr:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ko:case zo:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vo:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yf(s){switch(s){case vn:case rc:return{byteLength:1,components:1};case js:case ac:case qn:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Xn:case oo:case un:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function nd(s){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,c=u.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,u){let f=h.array,c=h.updateRanges;if(s.bindBuffer(u,l),c.length===0)s.bufferSubData(u,0,f);else{c.sort(i);let d=0;for(let m=1;m<c.length;m++){let M=c[d],g=c[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++d,c[d]=g)}c.length=d+1;for(let m=0,M=c.length;m<M;m++){let g=c[m];s.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var id=`#ifdef USE_ALPHAHASH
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
}`,jt={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:xd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Md,color_fragment:bd,color_pars_fragment:Sd,color_pars_vertex:wd,color_vertex:Td,common:Ad,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Rd,displacementmap_vertex:Cd,emissivemap_fragment:Id,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Yd,envmap_vertex:Bd,fog_vertex:kd,fog_pars_vertex:zd,fog_fragment:Gd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:qd,lights_pars_begin:$d,lights_toon_fragment:Zd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Jd,lights_phong_pars_fragment:jd,lights_physical_fragment:Qd,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,lightprobes_pars_fragment:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:fp,metalnessmap_fragment:dp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:xp,morphtarget_pars_vertex:_p,morphtarget_vertex:vp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:Sp,normal_vertex:wp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:kp,shadowmap_vertex:zp,shadowmask_pars_fragment:Gp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:$p,tonemapping_fragment:Yp,tonemapping_pars_fragment:Zp,transmission_fragment:Kp,transmission_pars_fragment:Jp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:cm,distance_vert:hm,distance_frag:um,equirect_vert:fm,equirect_frag:dm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:xm,meshlambert_vert:_m,meshlambert_frag:vm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:bm,meshnormal_frag:Sm,meshphong_vert:wm,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Em,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Im,points_frag:Pm,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},$r=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Tr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _n(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:hs});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=on),new Zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new ue(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ko(s,t,e){return new $r(s,{minFilter:bi,generateMipmaps:t,type:qn,colorSpace:xr,depthBuffer:e})}function tr(s,t,e){return new oi({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:hn,blending:hs,depthTest:!1,depthWrite:!1})}function uu(s){return tr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(s){return tr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fm=256,du=256,Om=512,Rc=class{constructor(t){this._cubeMapGenerator=new Zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(qo(6/r),16),Fm),o=Math.min(2*a,du),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ko(a,!1,!1),n.texture.minFilter=on);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bm());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(f.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Mi||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qo(i),du),Om);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bm(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},fi={basic:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:en([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:en([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:en([Mt.points,Mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:en([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:en([Mt.common,Mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:en([Mt.sprite,Mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:en([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:en([Mt.lights,Mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};fi.physical={uniforms:en([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var $o={r:0,b:0,g:0},km=new _e,Du=new Wt;Du.set(-1,0,0,0,1,0,0,0,1);function zm(s,t,e,n,i,r){let a=new Kt(0),o=i===!0?0:1,l,h,u=null,f=0,c=null,d=new WeakMap,m=null;function M(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Mi||p===$i||p===Fr||p===Or)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));let b=R.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Rc(s)),p.renderTarget=m.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(R){let S=!1,p=M(R);p===null?E(a,o):p&&p.isColor&&(E(p,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,S){let p=M(S);p&&p.isCubeTexture?(h===void 0&&(h=new ue(new _n(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:ds(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Du),h.material.toneMapped=oe.getTransfer(p.colorSpace)!==xe,(u!==p||f!==p.version||c!==s.toneMapping)&&(h.material.needsUpdate=!0,u=p,f=p.version,c=s.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ue(new ai(2,2),new oi({name:"BackgroundMaterial",uniforms:ds(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(p.colorSpace)!==xe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||c!==s.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,c=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,S){R.getRGB($o,xc(s)),e.buffers.color.setClear($o.r,$o.g,$o.b,S,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:x,addToRenderList:v,dispose:T}}function Gm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,a=!1;function o(N,U,D,k,X){let Z=!1,H=f(N,k,D,U);r!==H&&(r=H,h(r.object)),Z=d(N,k,D,X),Z&&m(N,k,D,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,T(N,U,D,k),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function h(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function f(N,U,D,k){let X=k.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let H=N.isInstancedMesh===!0?N.id:0,Q=Z[H];Q===void 0&&(Q={},Z[H]=Q);let q=Q[D.id];q===void 0&&(q={},Q[D.id]=q);let et=q[X];return et===void 0&&(et=c(l()),q[X]=et),et}function c(N){let U=[],D=[],k=[];for(let X=0;X<e;X++)U[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:N,attributes:{},index:null}}function d(N,U,D,k){let X=r.attributes,Z=U.attributes,H=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let gt=X[q],St=Z[q];if(St===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),gt===void 0||gt.attribute!==St||St&&gt.data!==St.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(N,U,D,k){let X={},Z=U.attributes,H=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let gt=Z[q];gt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let St={};St.attribute=gt,gt&&gt.data&&(St.data=gt.data),X[q]=St,H++}r.attributes=X,r.attributesNum=H,r.index=k}function M(){let N=r.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function g(N){x(N,0)}function x(N,U){let D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[N]=1,k[N]===0&&(s.enableVertexAttribArray(N),k[N]=1),X[N]!==U&&(s.vertexAttribDivisor(N,U),X[N]=U)}function v(){let N=r.newAttributes,U=r.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==N[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function E(N,U,D,k,X,Z,H){H===!0?s.vertexAttribIPointer(N,U,D,X,Z):s.vertexAttribPointer(N,U,D,k,X,Z)}function T(N,U,D,k){M();let X=k.attributes,Z=D.getAttributes(),H=U.defaultAttributeValues;for(let Q in Z){let q=Z[Q];if(q.location>=0){let et=X[Q];if(et===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(et=N.instanceColor)),et!==void 0){let gt=et.normalized,St=et.itemSize,kt=t.get(et);if(kt===void 0)continue;let Y=kt.buffer,at=kt.type,ft=kt.bytesPerElement,wt=at===s.INT||at===s.UNSIGNED_INT||et.gpuType===oo;if(et.isInterleavedBufferAttribute){let dt=et.data,Ot=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ie=et.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Nt=0;Nt<q.locationSize;Nt++)x(q.location+Nt,dt.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)g(q.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Nt=0;Nt<q.locationSize;Nt++)E(q.location+Nt,St/q.locationSize,at,gt,Ot*ft,(ie+St/q.locationSize*Nt)*ft,wt)}else{if(et.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)x(q.location+dt,et.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let dt=0;dt<q.locationSize;dt++)g(q.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let dt=0;dt<q.locationSize;dt++)E(q.location+dt,St/q.locationSize,at,gt,St*ft,St/q.locationSize*dt*ft,wt)}}else if(H!==void 0){let gt=H[Q];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(q.location,gt);break;case 3:s.vertexAttrib3fv(q.location,gt);break;case 4:s.vertexAttrib4fv(q.location,gt);break;default:s.vertexAttrib1fv(q.location,gt)}}}}v()}function R(){I();for(let N in n){let U=n[N];for(let D in U){let k=U[D];for(let X in k){let Z=k[X];for(let H in Z)u(Z[H].object),delete Z[H];delete k[X]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let D in U){let k=U[D];for(let X in k){let Z=k[X];for(let H in Z)u(Z[H].object),delete Z[H];delete k[X]}}delete n[N.id]}function p(N){for(let U in n){let D=n[U];for(let k in D){let X=D[k];if(X[N.id]===void 0)continue;let Z=X[N.id];for(let H in Z)u(Z[H].object),delete Z[H];delete X[N.id]}}}function b(N){for(let U in n){let D=n[U],k=N.isInstancedMesh===!0?N.id:0,X=D[k];if(X!==void 0){for(let Z in X){let H=X[Z];for(let Q in H)u(H[Q].object),delete H[Q];delete X[Z]}delete D[k],Object.keys(D).length===0&&delete n[U]}}}function I(){A(),a=!0,r!==i&&(r=i,h(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function Vm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];e.update(c,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==$n&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==vn&&p!==un&&!b&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Ht("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:T,maxSamples:R,samples:S}}function Wm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Vn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||n!==0||i;return i=c,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=u(f,c,0)},this.setState=function(f,c,d){let m=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,x=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?u(null):h();else{let v=r?0:n,E=v*4,T=x.clippingState||null;l.value=T,T=u(m,c,E,d);for(let R=0;R!==E;++R)T[R]=e[R];x.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,c,d,m){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let x=d+M*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,T=d;E!==M;++E,T+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var pu=256,Xm=3,qm=20,Nu=256,Uu=16,$m=3,Ym=new z,Zm=new Kt,Jo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Ym}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,c=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Zm));let g=new Zs(n,i,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=d,l.autoClearStencil=m,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pu,qo(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===$i?this._setSize(t.image.length===0?pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ko(t,!1,!1),n=Math.log2(t)-Xm;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=Jm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uu);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-$m)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jm());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Km(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function Jm(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function jm(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Qm(s){let t=new WeakMap,e=new WeakMap,n=null;function i(c,d=!1){return c==null?null:d?a(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===Fr||d===Or)if(t.has(c)){let m=t.get(c).texture;return o(m,c.mapping)}else{let m=c.image;if(m&&m.height>0){let M=new $r(m.height);return M.fromEquirectangularTexture(s,c),t.set(c,M),c.addEventListener("dispose",h),o(M.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,m=d===Fr||d===Or,M=d===Mi||d===$i;if(m||M){let g=e.get(c),x=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==x)return n===null&&(n=new Jo(s)),g=m?n.fromEquirectangular(c,g):n.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{let v=c.image;return m&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Jo(s)),g=m?n.fromEquirectangular(c):n.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",u),g.texture):null}}}return c}function o(c,d){return d===Fr?c.mapping=Mi:d===Or&&(c.mapping=$i),c}function l(c){let d=0,m=6;for(let M=0;M<m;M++)c[M]!==void 0&&d++;return d===m}function h(c){let d=c.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(c){let d=c.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function t0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ni("WebGLRenderer: "+n+" extension not supported."),i}}}function e0(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,M){return i[M.id]!==void 0||(M.addEventListener("dispose",o),i[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)t.update(M[g],s.ARRAY_BUFFER)}function f(m){let M=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=M!==null?M.count:g.count-1,E=g.count>=65535?Ws:Hs,T=new E(Math.ceil(v/3)*6,1),R=T.array;if(M!==null){let p=M.array;x=M.version;for(let b=0,I=0;b<v;b+=3){let A=p[b+0],N=p[b+1],U=p[b+2];R[I++]=A,R[I++]=N,R[I++]=N,R[I++]=U,R[I++]=U,R[I++]=A}}else{x=g.version;for(let p=0,b=0;p<v;p+=3){let I=p+0,A=p+1,N=p+2;R[b++]=I,R[b++]=A,R[b++]=A,R[b++]=N,R[b++]=N,R[b++]=I}}T.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,T)}function c(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in i){let M=i[m].deref();M!==void 0&&l(M)}}return{get:h,update:u,getWireframeAttribute:c,dispose:d}}function n0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){s.drawElements(n,c,r,f*a),e.update(c,n,1)}function h(f,c,d){d!==0&&(s.drawElementsInstanced(n,c,r,f*a,d),e.update(c,n,d))}function u(f,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,d);let M=0;for(let g=0;g<d;g++)M+=c[g];e.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function i0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function s0(s,t,e){let n=new WeakMap,i=new ye;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==f){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};c!==void 0&&c.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),M===!0&&(E=3);let T=o.attributes.position.count*E,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*R*4*f),p=new yr(S,T,R,f);p.type=un,p.needsUpdate=!0;let b=E*4;for(let A=0;A<f;A++){let N=g[A],U=x[A],D=v[A],k=T*R*4*A;for(let X=0;X<N.count;X++){let Z=X*b;d===!0&&(i.fromBufferAttribute(N,X),S[k+Z+0]=i.x,S[k+Z+1]=i.y,S[k+Z+2]=i.z,S[k+Z+3]=0),m===!0&&(i.fromBufferAttribute(U,X),S[k+Z+4]=i.x,S[k+Z+5]=i.y,S[k+Z+6]=i.z,S[k+Z+7]=0),M===!0&&(i.fromBufferAttribute(D,X),S[k+Z+8]=i.x,S[k+Z+9]=i.y,S[k+Z+10]=i.z,S[k+Z+11]=D.itemSize===4?i.w:1)}}c={count:f,texture:p,size:new Zt(T,R)},n.set(o,c),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<h.length;M++)d+=h[M];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",c.size)}return{update:r}}function r0(s,t,e,n,i){let r=new WeakMap;function a(h){let u=i.render.frame,f=h.geometry,c=t.get(h,f);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return c}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var a0={[Kl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[nc]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function o0(s,t,e,n,i,r){let a=new Sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new cn;u.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Se([0,2,0,0,2,0],2));let f=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ue(u,f),d=new Dr(-1,1,1,-1,0,1),m=null,M=null,g=!1,x,v=null,E=[],T=!1,R=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<E.length;b++){let I=E[b];I.setSize&&I.setSize(S,p)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let p=a.width,b=a.height;E.length>0&&o===null&&(o=new Sn(p,b,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(p,b,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new yi(p,b),r===!0&&(h.format=hi,h.type=fs)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(p,b),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(S,p){if(g||S.toneMapping===ci&&E.length===0)return!1;if(v=p,p!==null){let b=p.width,I=p.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return T===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=x,g=!0;let p=performance.now(),b=(p-R)/1e3;R=p;let I=a,A=o;for(let N=0;N<E.length;N++){let U=E[N];U.enabled!==!1&&(U.render(S,A,I,b),U.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(m!==S.outputColorSpace||M!==S.toneMapping){m=S.outputColorSpace,M=S.toneMapping,f.defines={},oe.getTransfer(m)===xe&&(f.defines.SRGB_TRANSFER="");let N=a0[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(c,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var Fu=new ln,Ou=new yi(1,1),Bu=new Ar(1),ku=new yr,zu=new za,Gu=new Tr,mu=[],gu=[],xu=new Float32Array(16),_u=new Float32Array(9),vu=new Float32Array(4);function er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=mu[i];if(r===void 0&&(r=new Float32Array(i),mu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qo(s,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function l0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function h0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function u0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function f0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;vu.set(n),s.uniformMatrix2fv(this.addr,!1,vu),Ge(e,n)}}function d0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;_u.set(n),s.uniformMatrix3fv(this.addr,!1,_u),Ge(e,n)}}function p0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;xu.set(n),s.uniformMatrix4fv(this.addr,!1,xu),Ge(e,n)}}function m0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function g0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function x0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function v0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function tl(s){return s.version===0&&(s.compareFunction=dc,s.needsUpdate=!0),s}function S0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tl(Ou):r=Fu,e.setTexture2D(t||r,i)}function w0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zu,i)}function T0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tl(Bu):r=Gu,e.setTextureCube(t||r,i)}function A0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ku,i)}function E0(s){switch(s){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function R0(s,t){s.uniform1fv(this.addr,t)}function C0(s,t){let e=er(t,this.size,2);s.uniform2fv(this.addr,e)}function I0(s,t){let e=er(t,this.size,3);s.uniform3fv(this.addr,e)}function P0(s,t){let e=er(t,this.size,4);s.uniform4fv(this.addr,e)}function L0(s,t){let e=er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function D0(s,t){let e=er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function N0(s,t){let e=er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function U0(s,t){s.uniform1iv(this.addr,t)}function F0(s,t){s.uniform2iv(this.addr,t)}function O0(s,t){s.uniform3iv(this.addr,t)}function B0(s,t){s.uniform4iv(this.addr,t)}function k0(s,t){s.uniform1uiv(this.addr,t)}function z0(s,t){s.uniform2uiv(this.addr,t)}function G0(s,t){s.uniform3uiv(this.addr,t)}function V0(s,t){s.uniform4uiv(this.addr,t)}function H0(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=tl(Ou):a=Fu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function W0(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zu,r[a])}function X0(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=tl(Bu):a=Gu;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function q0(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ku,r[a])}function $0(s){switch(s){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return k0;case 36294:return z0;case 36295:return G0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}},Pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function yu(s,t){s.seq.push(t),s.map[t.id]=t}function Y0(s,t,e){let n=s.name,i=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),a=Ac.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){yu(e,h===void 0?new Cc(o,s,t):new Ic(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Pc(o),yu(e,f)),e=f}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y0(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Mu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Z0=37297,K0=0;function J0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new Wt;function j0(s){oe._getMatrix(bu,oe.workingColorSpace,s);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case _r:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Su(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J0(s.getShaderSource(t),o)}else return r}function Q0(s,t){let e=j0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tg={[Kl]:"Linear",[Jl]:"Reinhard",[jl]:"Cineon",[Ql]:"ACESFilmic",[ec]:"AgX",[nc]:"Neutral",[tc]:"Custom"};function eg(s,t){let e=tg[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new z;function ng(){oe.getLuminanceCoefficients(Yo);let s=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function sg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function qr(s){return s!==""}function wu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(s){return s.replace(ag,og)}function og(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(s){return s.replace(lg,cg)}function cg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Eu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var hg={[Ur]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function ug(s){return hg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fg={[$i]:"ENVMAP_MODE_REFRACTION"};function dg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":fg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pg={[ro]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function mg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":pg[s.combine]||"ENVMAP_BLENDING_NONE"}function gg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ug(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dg(e),f=mg(e),c=ig(e),d=sg(r),m=i.createProgram(),M,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qr).join(`
`),g.length>0&&(g+=`
`)):(M=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),g=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?jt.tonemapping_pars_fragment:"",e.toneMapping!==ci?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=Lc(a),a=wu(a,e),a=Tu(a,e),o=Lc(o),o=wu(o,e),o=Tu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,M=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+M+a,E=x+g+o,T=Mu(i,i.VERTEX_SHADER,v),R=Mu(i,i.FRAGMENT_SHADER,E);i.attachShader(m,T),i.attachShader(m,R),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(A){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",U=i.getShaderInfoLog(T)||"",D=i.getShaderInfoLog(R)||"",k=N.trim(),X=U.trim(),Z=D.trim(),H=!0,Q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,R);else{let q=Su(i,T,"vertex"),et=Su(i,R,"fragment");zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+q+`
`+et)}else k!==""?Ht("WebGLProgram: Program Info Log:",k):(X===""||Z==="")&&(Q=!1);Q&&(A.diagnostics={runnable:H,programLog:k,vertexShader:{log:X,prefix:M},fragmentShader:{log:Z,prefix:g}})}i.deleteShader(T),i.deleteShader(R),p=new Qs(i,m),b=rg(i,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Z0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=R,this}var xg=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nc(t),e.set(t,n)),n}},Nc=class{constructor(t){this.id=xg++,this.code=t,this.usedTimes=0}};function _g(s){return s===Yi||s===Vr||s===Hr}function vg(s,t,e,n,i,r){let a=new zs,o=new Dc,l=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,I,A,N,U){let D=A.fog,k=N.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||X,Z),Q=c[p.type],q=n.precision;p.precision!==null&&(q=n.getMaxPrecision(p.precision),q!==p.precision&&Ht("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,gt=et!==void 0?et.length:0,St=0;k.morphAttributes.position!==void 0&&(St=1),k.morphAttributes.normal!==void 0&&(St=2),k.morphAttributes.color!==void 0&&(St=3);let kt,Y,at,ft;if(Q){let yt=fi[Q];kt=yt.vertexShader,Y=yt.fragmentShader}else{kt=p.vertexShader,Y=p.fragmentShader;let yt=o.getVertexShaderStage(p),Yt=o.getFragmentShaderStage(p);o.update(p,yt,Yt),at=yt.id,ft=Yt.id}let wt=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,ie=N.isBatchedMesh===!0,Nt=!!p.map,te=!!p.matcap,ce=!!H,Xt=ce&&H.isPMREMTexture===!0,Re=!!p.aoMap,Me=!!p.lightMap,Ne=!!p.bumpMap&&p.wireframe===!1,re=!!p.normalMap,Ue=!!p.displacementMap,De=!!p.emissiveMap,qe=!!p.metalnessMap,mn=!!p.roughnessMap,gn=p.anisotropy>0,O=p.clearcoat>0,Ce=p.diffuseRoughness>0,Qt=p.dispersion>0,se=p.retroreflectivity>0,ct=p.iridescence>0,Te=p.sheen>0,Ut=p.transmission>0,Et=gn&&!!p.anisotropyMap,C=O&&!!p.clearcoatMap,y=O&&!!p.clearcoatNormalMap,G=O&&!!p.clearcoatRoughnessMap,st=Ce&&!!p.diffuseRoughnessMap,nt=ct&&!!p.iridescenceMap,ut=ct&&!!p.iridescenceThicknessMap,pt=Te&&!!p.sheenColorMap,j=Te&&!!p.sheenRoughnessMap,tt=!!p.specularMap,ht=!!p.specularColorMap,At=!!p.specularIntensityMap,L=Ut&&!!p.transmissionMap,K=Ut&&!!p.thicknessMap,rt=!!p.gradientMap,ot=!!p.alphaMap,mt=p.alphaTest>0,vt=!!p.alphaHash,Bt=!!p.extensions,it=ci;p.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(it=s.toneMapping);let qt=Xt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Rt={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:kt,fragmentShader:Y,defines:p.defines,customVertexShaderID:at,customFragmentShaderID:ft,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:ie,batchingColor:ie&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:wt===null?s.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Nt,matcap:te,envMap:ce,envMapMode:ce&&H.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?qt.length-1:null,envMapSize:Xt?qt[0].width:null,aoMap:Re,lightMap:Me,bumpMap:Ne,normalMap:re,displacementMap:Ue,emissiveMap:De,normalMapObjectSpace:re&&p.normalMapType===Zh,normalMapTangentSpace:re&&p.normalMapType===Xo,packedNormalMap:re&&p.normalMapType===Xo&&_g(p.normalMap.format),metalnessMap:qe,roughnessMap:mn,anisotropy:gn,anisotropyMap:Et,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Ce,diffuseRoughnessMap:st,dispersion:Qt,retroreflection:se,iridescence:ct,iridescenceMap:nt,iridescenceThicknessMap:ut,sheen:Te,sheenColorMap:pt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:ht,specularIntensityMap:At,transmission:Ut,transmissionMap:L,thicknessMap:K,gradientMap:rt,opaque:p.transparent===!1&&p.blending===Js&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:mt,alphaHash:vt,combine:p.combine,mapUv:Nt&&d(p.map.channel),aoMapUv:Re&&d(p.aoMap.channel),lightMapUv:Me&&d(p.lightMap.channel),bumpMapUv:Ne&&d(p.bumpMap.channel),normalMapUv:re&&d(p.normalMap.channel),displacementMapUv:Ue&&d(p.displacementMap.channel),emissiveMapUv:De&&d(p.emissiveMap.channel),metalnessMapUv:qe&&d(p.metalnessMap.channel),roughnessMapUv:mn&&d(p.roughnessMap.channel),anisotropyMapUv:Et&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(p.sheenRoughnessMap.channel),specularMapUv:tt&&d(p.specularMap.channel),specularColorMapUv:ht&&d(p.specularColorMap.channel),specularIntensityMapUv:At&&d(p.specularIntensityMap.channel),transmissionMapUv:L&&d(p.transmissionMap.channel),thicknessMapUv:K&&d(p.thicknessMap.channel),alphaMapUv:ot&&d(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||gn),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Nt||ot),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&re===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Nt&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===xe,decodeVideoTextureEmissive:De&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===xe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===li,flipSided:p.side===hn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Bt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&p.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)b.push(I),b.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let b=c[p.type],I;if(b){let A=fi[b];I=lu.clone(A.uniforms)}else I=p.uniforms;return I}function E(p,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new gg(s,b,p,i),h.push(I),u.set(b,I)),I}function T(p){if(--p.usedTimes===0){let b=h.indexOf(p);h[b]=h[h.length-1],h.pop(),u.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:S}}function yg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ru(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function o(c,d,m,M,g,x){let v=s[t];return v===void 0?(v={id:c.id,object:c,geometry:d,material:m,materialVariant:a(c),groupOrder:M,renderOrder:c.renderOrder,z:g,group:x},s[t]=v):(v.id=c.id,v.object=c,v.geometry=d,v.material=m,v.materialVariant=a(c),v.groupOrder=M,v.renderOrder=c.renderOrder,v.z=g,v.group=x),t++,v}function l(c,d,m,M,g,x,v){v.reversedDepth===!0&&(g=-g);let E=o(c,d,m,M,g,x);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):e.push(E)}function h(c,d,m,M,g,x){let v=o(c,d,m,M,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function u(c,d){e.length>1&&e.sort(c||Mg),n.length>1&&n.sort(d||Ru),i.length>1&&i.sort(d||Ru)}function f(){for(let c=t,d=s.length;c<d;c++){let m=s[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:f,sort:u}}function bg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Cu,s.set(n,[a])):i>=r.length?(a=new Cu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Kt};break;case"SpotLight":e={position:new z,direction:new z,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function wg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tg=0;function Ag(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Eg(s){let t=new Sg,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new _e,a=new _e;function o(h){let u=0,f=0,c=0,d=0,m=0,M=0,g=0,x=0,v=0,E=0,T=0,R=0,S=0,p=0,b=0,I=0;h.sort(Ag);for(let N=0,U=h.length;N<U;N++){let D=h[N],k=D.color,X=D.intensity,Z=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yi?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*X,f+=k.g*X,c+=k.b*X;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=H;let gt=q.getViewportCount();for(let St=0;St<gt;St++)n.sunShadowMatrix[M+St]=q.getMatrix(St),n.sunShadowCascade[M+St]=q._cascadeData[St];M+=gt,m++}n.sun[d]=Q,d++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=D.shadow.matrix,R++}n.directional[g]=Q,g++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(k).multiplyScalar(X),Q.distance=Z,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[v]=Q;let q=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,q.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=q.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=H,p++}v++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(k).multiplyScalar(X),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=Q,E++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,n.pointShadow[x]=et,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=D.shadow.matrix,S++}n.point[x]=Q,x++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(X),Q.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[T]=Q,T++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=c;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==T||A.numSunShadows!==m||A.numDirectionalShadows!==R||A.numPointShadows!==S||A.numSpotShadows!==p||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=x,n.hemi.length=T,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=g,A.pointLength=x,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=T,A.numSunShadows=m,A.numDirectionalShadows=R,A.numPointShadows=S,A.numSpotShadows=p,A.numSpotMaps=b,n.version=Tg++)}function l(h,u){let f=0,c=0,d=0,m=0,M=0,g=0,x=u.matrixWorldInverse;for(let v=0,E=h.length;v<E;v++){let T=h[v];if(T.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),f++}else if(T.isDirectionalLight){let R=n.directional[c];R.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),c++}else if(T.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),m++}else if(T.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),d++}else if(T.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Iu(s){let t=new Eg(s),e=[],n=[],i=[];function r(f){u.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Rg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Iu(s),t.set(i,[o])):r>=a.length?(o=new Iu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cg=`void main() {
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
}`,Pg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Lg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Pu=new _e,Xr=new z,Ec=new z;function Dg(s,t,e){let n=new Gi,i=new Zt,r=new Zt,a=new ye,o=new Wa,l=new Xa,h={},u=e.maxTextureSize,f={[qi]:hn,[hn]:qi,[li]:li},c=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Cg,fragmentShader:Ig}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let m=new cn;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ue(m,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let x=this.type;this.render=function(S,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ah&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let I=s.getRenderTarget(),A=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=x!==this.type;D&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=S.length;k<X;k++){let Z=S[k],H=Z.shadow;if(H===void 0){Ht("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Q=H.getFrameExtents();i.multiply(Q),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ks){if(Z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(i.x,i.y,{format:Yi,type:qn,minFilter:on,magFilter:on,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new yi(i.x,i.y,un),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we}else Z.isPointLight?(H.map=new $r(i.x),H.map.depthTexture=new Ar(i.x,Xn)):(H.map=new Sn(i.x,i.y),H.map.depthTexture=new yi(i.x,i.y,Xn)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=ii,this.type===Ur?(H.map.depthTexture.compareFunction=q?fc:uc,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,b);let gt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let St=0;St<et;St++){let kt=H.getCamera(St);if(Z.isPointLight){let Y=H.camera,at=H.matrix,ft=Z.distance||Y.far;ft!==Y.far&&(Y.far=ft,Y.updateProjectionMatrix()),Xr.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(Xr),Ec.copy(Y.position),Ec.add(Pg[St]),Y.up.copy(Lg[St]),Y.lookAt(Ec),Y.updateMatrixWorld(),at.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Pu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Pu,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,St),s.clear();else{St===0&&(s.setRenderTarget(H.map),s.clear());let Y=H.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=H.getFrustum(St),T(p,b,kt,Z,gt,this.type)}H.isPointLightShadow!==!0&&this.type===Ks&&v(H,b),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(I,A,N)};function v(S,p){let b=t.update(M);c.defines.VSM_SAMPLES!==S.blurSamples&&(c.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(i.x,i.y,{format:Yi,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),c.uniforms.shadow_pass.value=S.map.depthTexture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(p,null,b,c,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(p,null,b,d,M,null)}function E(S,p,b,I){let A=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=A.uuid,D=p.uuid,k=h[U];k===void 0&&(k={},h[U]=k);let X=k[D];X===void 0&&(X=A.clone(),k[D]=X,p.addEventListener("dispose",R)),A=X}if(A.visible=p.visible,A.wireframe=p.wireframe,I===Ks?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=b}return A}function T(S,p,b,I,A,N){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ks)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=t.update(S),X=S.material;if(Array.isArray(X)){let Z=k.groups;for(let H=0,Q=Z.length;H<Q;H++){let q=Z[H],et=X[q.materialIndex];if(et&&et.visible){let gt=E(S,et,I,N);S.onBeforeShadow(s,S,p,b,k,gt,q),s.renderBufferDirect(b,null,k,gt,S,q),S.onAfterShadow(s,S,p,b,k,gt,q)}}}else if(X.visible){let Z=E(S,X,I,N);S.onBeforeShadow(s,S,p,b,k,Z,null),s.renderBufferDirect(b,null,k,Z,S,null),S.onAfterShadow(s,S,p,b,k,Z,null)}}let D=S.children;for(let k=0,X=D.length;k<X;k++)T(D[k],p,b,I,A,N)}function R(S){S.target.removeEventListener("dispose",R);for(let b in h){let I=h[b],A=S.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Ng(s,t){function e(){let L=!1,K=new ye,rt=null,ot=new ye(0,0,0,0);return{setMask:function(mt){rt!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){L=mt},setClear:function(mt,vt,Bt,it,qt){qt===!0&&(mt*=it,vt*=it,Bt*=it),K.set(mt,vt,Bt,it),ot.equals(K)===!1&&(s.clearColor(mt,vt,Bt,it),ot.copy(K))},reset:function(){L=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,rt=null,ot=null,mt=null;return{setReversed:function(vt){if(K!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return K},setTest:function(vt){vt?dt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(vt){rt!==vt&&!L&&(s.depthMask(vt),rt=vt)},setFunc:function(vt){if(K&&(vt=au[vt]),ot!==vt){switch(vt){case Ea:s.depthFunc(s.NEVER);break;case Ra:s.depthFunc(s.ALWAYS);break;case Ca:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case Pa:s.depthFunc(s.GEQUAL);break;case La:s.depthFunc(s.GREATER);break;case Da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=vt}},setLocked:function(vt){L=vt},setClear:function(vt){mt!==vt&&(mt=vt,K&&(vt=1-vt),s.clearDepth(vt))},reset:function(){L=!1,rt=null,ot=null,mt=null,K=!1}}}function i(){let L=!1,K=null,rt=null,ot=null,mt=null,vt=null,Bt=null,it=null,qt=null;return{setTest:function(Rt){L||(Rt?dt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Rt){K!==Rt&&!L&&(s.stencilMask(Rt),K=Rt)},setFunc:function(Rt,yt,Yt){(rt!==Rt||ot!==yt||mt!==Yt)&&(s.stencilFunc(Rt,yt,Yt),rt=Rt,ot=yt,mt=Yt)},setOp:function(Rt,yt,Yt){(vt!==Rt||Bt!==yt||it!==Yt)&&(s.stencilOp(Rt,yt,Yt),vt=Rt,Bt=yt,it=Yt)},setLocked:function(Rt){L=Rt},setClear:function(Rt){qt!==Rt&&(s.clearStencil(Rt),qt=Rt)},reset:function(){L=!1,K=null,rt=null,ot=null,mt=null,vt=null,Bt=null,it=null,qt=null}}}let r=new e,a=new n,o=new i,l={},h=new WeakMap,u={},f={},c={},d=new WeakMap,m=[],M=null,g=!1,x=null,v=null,E=null,T=null,R=null,S=null,p=null,b=new Kt(0,0,0),I=0,A=!1,N=null,U=null,D=null,k=null,X=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Q>=2);let et=null,gt={},St=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),Y=new ye().fromArray(St),at=new ye().fromArray(kt);function ft(L,K,rt,ot){let mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(L,vt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<rt;Bt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(K+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return vt}let wt={};wt[s.TEXTURE_2D]=ft(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),a.setFunc(Fs),re(!1),Ue(Hl),dt(s.CULL_FACE),Me(hs);function dt(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function Ot(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function ie(L,K){return L===s.FRAMEBUFFER?c[s.DRAW_FRAMEBUFFER]===K&&c[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),c[s.DRAW_FRAMEBUFFER]=K,c[s.READ_FRAMEBUFFER]=K,!0):c[L]===K?!1:(s.bindFramebuffer(L,K),c[L]=K,!0)}function Nt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),c[L]||null}function te(L,K){let rt=m,ot=!1;if(L){rt=d.get(K),rt===void 0&&(rt=[],d.set(K,rt));let mt=L.textures;if(rt.length!==mt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Bt=mt.length;vt<Bt;vt++)rt[vt]=s.COLOR_ATTACHMENT0+vt;rt.length=mt.length,ot=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(rt)}function ce(L){return M!==L?(s.useProgram(L),M=L,!0):!1}let Xt={[us]:s.FUNC_ADD,[Rh]:s.FUNC_SUBTRACT,[Ch]:s.FUNC_REVERSE_SUBTRACT};Xt[Ih]=s.MIN,Xt[Ph]=s.MAX;let Re={[Lh]:s.ZERO,[Dh]:s.ONE,[Nh]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[zh]:s.SRC_ALPHA_SATURATE,[Bh]:s.DST_COLOR,[Fh]:s.DST_ALPHA,[Uh]:s.ONE_MINUS_SRC_COLOR,[Zl]:s.ONE_MINUS_SRC_ALPHA,[kh]:s.ONE_MINUS_DST_COLOR,[Oh]:s.ONE_MINUS_DST_ALPHA,[Gh]:s.CONSTANT_COLOR,[Vh]:s.ONE_MINUS_CONSTANT_COLOR,[Hh]:s.CONSTANT_ALPHA,[Wh]:s.ONE_MINUS_CONSTANT_ALPHA};function Me(L,K,rt,ot,mt,vt,Bt,it,qt,Rt){if(L===hs){g===!0&&(Ot(s.BLEND),g=!1);return}if(g===!1&&(dt(s.BLEND),g=!0),L!==Eh){if(L!==x||Rt!==A){if((v!==us||R!==us)&&(s.blendEquation(s.FUNC_ADD),v=us,R=us),Rt)switch(L){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFunc(s.ONE,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $l:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",L);break}else switch(L){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ql:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",L);break}E=null,T=null,S=null,p=null,b.set(0,0,0),I=0,x=L,A=Rt}return}mt=mt||K,vt=vt||rt,Bt=Bt||ot,(K!==v||mt!==R)&&(s.blendEquationSeparate(Xt[K],Xt[mt]),v=K,R=mt),(rt!==E||ot!==T||vt!==S||Bt!==p)&&(s.blendFuncSeparate(Re[rt],Re[ot],Re[vt],Re[Bt]),E=rt,T=ot,S=vt,p=Bt),(it.equals(b)===!1||qt!==I)&&(s.blendColor(it.r,it.g,it.b,qt),b.copy(it),I=qt),x=L,A=!1}function Ne(L,K){L.side===li?Ot(s.CULL_FACE):dt(s.CULL_FACE);let rt=L.side===hn;K&&(rt=!rt),re(rt),L.blending===Js&&L.transparent===!1?Me(hs):Me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;o.setTest(ot),ot&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function Ue(L){L!==wh?(dt(s.CULL_FACE),L!==U&&(L===Hl?s.cullFace(s.BACK):L===Th?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),U=L}function De(L){L!==D&&(H&&s.lineWidth(L),D=L)}function qe(L,K,rt){L?(dt(s.POLYGON_OFFSET_FILL),(k!==K||X!==rt)&&(k=K,X=rt,a.getReversed()&&(K=-K,rt=-rt),s.polygonOffset(K,rt))):Ot(s.POLYGON_OFFSET_FILL)}function mn(L){L?dt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function gn(L){L===void 0&&(L=s.TEXTURE0+Z-1),et!==L&&(s.activeTexture(L),et=L)}function O(L,K,rt){rt===void 0&&(et===null?rt=s.TEXTURE0+Z-1:rt=et);let ot=gt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},gt[rt]=ot),(ot.type!==L||ot.texture!==K)&&(et!==rt&&(s.activeTexture(rt),et=rt),s.bindTexture(L,K||wt[L]),ot.type=L,ot.texture=K)}function Ce(){let L=gt[et];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Qt(){try{s.compressedTexImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function ct(){try{s.texSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Te(){try{s.texSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Et(){try{s.compressedTexSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function y(){try{s.texStorage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function G(){try{s.texImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function st(){try{s.texImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function nt(L){return f[L]!==void 0?f[L]:s.getParameter(L)}function ut(L,K){f[L]!==K&&(s.pixelStorei(L,K),f[L]=K)}function pt(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function j(L){at.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function tt(L,K){let rt=h.get(K);rt===void 0&&(rt=new WeakMap,h.set(K,rt));let ot=rt.get(L);ot===void 0&&(ot=s.getUniformBlockIndex(K,L.name),s.uniformBlockBinding(K,ot,ot),rt.set(L,ot))}function ht(L,K,rt){let mt=h.get(K).get(L);l[mt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,rt),l[mt]=rt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},et=null,gt={},c={},l={},d=new WeakMap,m=[],M=null,g=!1,x=null,v=null,E=null,T=null,R=null,S=null,p=null,b=new Kt(0,0,0),I=0,A=!1,N=null,U=null,D=null,k=null,X=null,Y.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ot,bindFramebuffer:ie,getBoundFramebuffer:Nt,drawBuffers:te,useProgram:ce,setBlending:Me,setMaterial:Ne,setFlipSided:re,setCullFace:Ue,setLineWidth:De,setPolygonOffset:qe,setScissorTest:mn,activeTexture:gn,bindTexture:O,unbindTexture:Ce,compressedTexImage2D:Qt,compressedTexImage3D:se,texImage2D:G,texImage3D:st,pixelStorei:ut,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:y,texSubImage2D:ct,texSubImage3D:Te,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Et,scissor:pt,viewport:j,reset:At}}function Ug(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Zt,u=new WeakMap,f=new Set,c,d=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,y){return g?new OffscreenCanvas(C,y):vr("canvas")}function v(C,y,G){let st=1,nt=Et(C);if((nt.width>G||nt.height>G)&&(st=G/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(st*nt.width),pt=Math.floor(st*nt.height);c===void 0&&(c=x(ut,pt));let j=y?x(ut,pt):c;return j.width=ut,j.height=pt,j.getContext("2d").drawImage(C,0,0,ut,pt),Ht("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ut+"x"+pt+")."),j}else return"data"in C&&Ht("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function E(C){return C.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function T(C){s.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,y,G,st,nt,ut=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8),G===s.UNSIGNED_SHORT&&pt&&(j=pt.R16_EXT),G===s.SHORT&&pt&&(j=pt.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),y===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8),G===s.UNSIGNED_SHORT&&pt&&(j=pt.RG16_EXT),G===s.SHORT&&pt&&(j=pt.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&pt&&(j=pt.RGB16_EXT),G===s.SHORT&&pt&&(j=pt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),y===s.RGBA){let tt=ut?_r:oe.getTransfer(nt);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=tt===xe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&pt&&(j=pt.RGBA16_EXT),G===s.SHORT&&pt&&(j=pt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function p(C,y){let G;return C?y===null||y===Xn||y===fs?G=s.DEPTH24_STENCIL8:y===un?G=s.DEPTH32F_STENCIL8:y===js&&(G=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Xn||y===fs?G=s.DEPTH_COMPONENT24:y===un?G=s.DEPTH_COMPONENT32F:y===js&&(G=s.DEPTH_COMPONENT16),G}function b(C,y){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==we&&C.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function I(C){let y=new WeakRef(C);n.get(C).__ref=y,m.add(y),M.register(C,y,y)}function A(C){let y=n.get(C).__ref;y!==void 0&&(m.delete(y),M.unregister(y))}function N(C){D(C.target)}function U(C){k(C.target)}function D(C){C.removeEventListener("dispose",N),A(C),Z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function k(C){C.removeEventListener("dispose",U),A(C),Q(C)}function X(){for(let C of m){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):D(y))}m.clear(),f.clear()}function Z(C){let y=n.get(C);if(y.__webglInit===void 0)return;let G=C.source,st=d.get(G);if(st){let nt=st[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(C),Object.keys(st).length===0&&d.delete(G)}n.remove(C)}function H(C){let y=n.get(C);s.deleteTexture(y.__webglTexture);let G=C.source,st=d.get(G);delete st[y.__cacheKey],a.memory.textures--}function Q(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&D(G),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(y.__webglFramebuffer[nt]))for(let ut=0;ut<y.__webglFramebuffer[nt].length;ut++)s.deleteFramebuffer(y.__webglFramebuffer[nt][ut]);else s.deleteFramebuffer(y.__webglFramebuffer[nt]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[nt])}else{if(Array.isArray(y.__webglFramebuffer))for(let nt=0;nt<y.__webglFramebuffer.length;nt++)s.deleteFramebuffer(y.__webglFramebuffer[nt]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let nt=0;nt<y.__webglColorRenderbuffer.length;nt++)y.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[nt]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let st=C.textures;for(let nt=0,ut=st.length;nt<ut;nt++){let pt=n.get(st[nt]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(st[nt])}n.remove(C)}let q=0;function et(){q=0}function gt(){return q}function St(C){q=C}function kt(){let C=q;return C>=i.maxTextures&&Ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function Y(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function at(C,y){let G=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let st=C.image;if(st===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function ft(C,y){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Me(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function wt(C,y){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Me(G,C,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function dt(C,y){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Ne(G,C,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let Ot={[Na]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Ua]:s.MIRRORED_REPEAT},ie={[we]:s.NEAREST,[ao]:s.NEAREST_MIPMAP_NEAREST,[sc]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[$h]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},Nt={[Jh]:s.NEVER,[dc]:s.ALWAYS,[jh]:s.LESS,[uc]:s.LEQUAL,[Qh]:s.EQUAL,[fc]:s.GEQUAL,[tu]:s.GREATER,[eu]:s.NOTEQUAL};function te(C,y){let G=y.magFilter,st=y.minFilter;if(y.type===un&&y.format!==ii&&y.format!==hi&&t.has("OES_texture_float_linear")===!1&&((G!==we||st!==we&&st!==ao)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=we,st=st!==we&&st!==on&&y.mipmaps.length>0?ao:we),s.texParameteri(C,s.TEXTURE_WRAP_S,Ot[y.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ot[y.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ot[y.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ie[G]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ie[st]),y.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===we||y.minFilter!==sc&&y.minFilter!==bi||y.type===un&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ce(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",N),I(y));let st=y.source,nt=d.get(st);nt===void 0&&(nt={},d.set(st,nt));let ut=Y(y);if(ut!==C.__cacheKey){nt[ut]===void 0&&(nt[ut]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[ut].usedTimes++;let pt=nt[C.__cacheKey];pt!==void 0&&(nt[C.__cacheKey].usedTimes--,pt.usedTimes===0&&H(y)),C.__cacheKey=ut,C.__webglTexture=nt[ut].texture}return G}function Xt(C,y,G){return Math.floor(Math.floor(C/G)/y)}function Re(C,y,G,st){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,st,y.data);else{ut.sort((At,L)=>At.start-L.start);let pt=0;for(let At=1;At<ut.length;At++){let L=ut[pt],K=ut[At],rt=L.start+L.count,ot=Xt(K.start,y.width,4),mt=Xt(L.start,y.width,4);K.start<=rt+1&&ot===mt&&Xt(K.start+K.count-1,y.width,4)===ot?L.count=Math.max(L.count,K.start+K.count-L.start):(++pt,ut[pt]=K)}ut.length=pt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let At=0,L=ut.length;At<L;At++){let K=ut[At],rt=Math.floor(K.start/4),ot=Math.ceil(K.count/4),mt=rt%y.width,vt=Math.floor(rt/y.width),Bt=ot,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(s.TEXTURE_2D,0,mt,vt,Bt,it,G,st,y.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function Me(C,y,G){let st=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(st=s.TEXTURE_3D);let nt=ce(C,y),ut=y.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+G);let pt=n.get(ut);if(ut.version!==pt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let it=oe.getPrimaries(oe.workingColorSpace),qt=y.colorSpace===Si?null:oe.getPrimaries(y.colorSpace),Rt=y.colorSpace===Si||it===qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let tt=v(y.image,!1,i.maxTextureSize);tt=Ut(y,tt);let ht=r.convert(y.format,y.colorSpace),At=r.convert(y.type),L=S(y.internalFormat,ht,At,y.normalized,y.colorSpace,y.isVideoTexture);te(st,y);let K,rt=y.mipmaps,ot=y.isVideoTexture!==!0,mt=pt.__version===void 0||nt===!0,vt=ut.dataReady,Bt=b(y,tt);if(y.isDepthTexture)L=p(y.format===hi,y.type),mt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,L,tt.width,tt.height,0,ht,At,null));else if(y.isDataTexture)if(rt.length>0){ot&&mt&&e.texStorage2D(s.TEXTURE_2D,Bt,L,rt[0].width,rt[0].height);for(let it=0,qt=rt.length;it<qt;it++)K=rt[it],ot?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,K.width,K.height,ht,At,K.data):e.texImage2D(s.TEXTURE_2D,it,L,K.width,K.height,0,ht,At,K.data);y.generateMipmaps=!1}else ot?(mt&&e.texStorage2D(s.TEXTURE_2D,Bt,L,tt.width,tt.height),vt&&Re(y,tt,ht,At)):e.texImage2D(s.TEXTURE_2D,0,L,tt.width,tt.height,0,ht,At,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ot&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,L,rt[0].width,rt[0].height,tt.depth);for(let it=0,qt=rt.length;it<qt;it++)if(K=rt[it],y.format!==$n)if(ht!==null)if(ot){if(vt)if(y.layerUpdates.size>0){let Rt=yc(K.width,K.height,y.format,y.type);for(let yt of y.layerUpdates){let Yt=K.data.subarray(yt*Rt/K.data.BYTES_PER_ELEMENT,(yt+1)*Rt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,yt,K.width,K.height,1,ht,Yt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,tt.depth,ht,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,K.width,K.height,tt.depth,0,K.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,tt.depth,ht,At,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,K.width,K.height,tt.depth,0,ht,At,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ot&&mt&&e.texStorage2D(s.TEXTURE_2D,Bt,L,rt[0].width,rt[0].height);for(let it=0,qt=rt.length;it<qt;it++)K=rt[it],y.format!==$n?ht!==null?ot?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,K.width,K.height,0,K.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,K.width,K.height,ht,At,K.data):e.texImage2D(s.TEXTURE_2D,it,L,K.width,K.height,0,ht,At,K.data)}else if(y.isDataArrayTexture)if(ot){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,L,tt.width,tt.height,tt.depth),vt)if(y.layerUpdates.size>0){let it=yc(tt.width,tt.height,y.format,y.type);for(let qt of y.layerUpdates){let Rt=tt.data.subarray(qt*it/tt.data.BYTES_PER_ELEMENT,(qt+1)*it/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qt,tt.width,tt.height,1,ht,At,Rt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ht,At,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,ht,At,tt.data);else if(y.isData3DTexture)ot?(mt&&e.texStorage3D(s.TEXTURE_3D,Bt,L,tt.width,tt.height,tt.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ht,At,tt.data)):e.texImage3D(s.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,ht,At,tt.data);else if(y.isFramebufferTexture){if(mt)if(ot)e.texStorage2D(s.TEXTURE_2D,Bt,L,tt.width,tt.height);else{let it=tt.width,qt=tt.height;for(let Rt=0;Rt<Bt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,L,it,qt,0,ht,At,null),it>>=1,qt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==it){it.appendChild(tt),f.add(y),it.onpaint=Yt=>{let Ie=Yt.changedElements;for(let _ of f)Ie.includes(_.image)&&(_.needsUpdate=!0)},it.requestPaint();return}let qt;try{qt=it.getElementImageDefaultSize(tt)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;it.requestPaint();return}let Rt=Math.ceil(qt.width),yt=Math.ceil(qt.height);if(Rt===0||yt===0)return;(mt||C.__width!==Rt||C.__height!==yt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,yt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Rt,C.__height=yt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,tt,{width:Rt,height:yt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&mt){let it=Et(rt[0]);e.texStorage2D(s.TEXTURE_2D,Bt,L,it.width,it.height)}for(let it=0,qt=rt.length;it<qt;it++)K=rt[it],ot?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ht,At,K):e.texImage2D(s.TEXTURE_2D,it,L,ht,At,K);y.generateMipmaps=!1}else if(ot){if(mt){let it=Et(tt);e.texStorage2D(s.TEXTURE_2D,Bt,L,it.width,it.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,At,tt)}else e.texImage2D(s.TEXTURE_2D,0,L,ht,At,tt);E(y)&&y.mipmapsAutoUpdate===!0&&T(st),pt.__version=ut.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ne(C,y,G){if(y.image.length!==6)return;let st=ce(C,y),nt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let ut=n.get(nt);if(nt.version!==ut.__version||st===!0){e.activeTexture(s.TEXTURE0+G);let pt=oe.getPrimaries(oe.workingColorSpace),j=y.colorSpace===Si?null:oe.getPrimaries(y.colorSpace),tt=y.colorSpace===Si||pt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ht=y.isCompressedTexture||y.image[0].isCompressedTexture,At=y.image[0]&&y.image[0].isDataTexture,L=[];for(let yt=0;yt<6;yt++)!ht&&!At?L[yt]=v(y.image[yt],!0,i.maxCubemapSize):L[yt]=At?y.image[yt].image:y.image[yt],L[yt]=Ut(y,L[yt]);let K=L[0],rt=r.convert(y.format,y.colorSpace),ot=r.convert(y.type),mt=S(y.internalFormat,rt,ot,y.normalized,y.colorSpace),vt=y.isVideoTexture!==!0,Bt=ut.__version===void 0||st===!0,it=nt.dataReady,qt=b(y,K);te(s.TEXTURE_CUBE_MAP,y);let Rt;if(y.isDepthTexture){if(mt=p(y.format===hi,y.type),Bt)if(vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,K.width,K.height,0,rt,ot,null)}else if(ht){vt&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,mt,K.width,K.height);for(let yt=0;yt<6;yt++){Rt=L[yt].mipmaps;for(let Yt=0;Yt<Rt.length;Yt++){let Ie=Rt[Yt];y.format!==$n?rt!==null?vt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,Ie.width,Ie.height,rt,Ie.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,mt,Ie.width,Ie.height,0,Ie.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,Ie.width,Ie.height,rt,ot,Ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,mt,Ie.width,Ie.height,0,rt,ot,Ie.data)}}}else{if(Rt=y.mipmaps,vt&&Bt){Rt.length>0&&qt++;let yt=Et(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,L[yt].width,L[yt].height,rt,ot,L[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,L[yt].width,L[yt].height,0,rt,ot,L[yt].data);for(let Yt=0;Yt<Rt.length;Yt++){let _=Rt[Yt].image[yt].image;vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,_.width,_.height,rt,ot,_.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,mt,_.width,_.height,0,rt,ot,_.data)}}else{vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,rt,ot,L[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,rt,ot,L[yt]);for(let Yt=0;Yt<Rt.length;Yt++){let Ie=Rt[Yt];vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,rt,ot,Ie.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,mt,rt,ot,Ie.image[yt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),ut.__version=nt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function re(C,y,G,st,nt,ut){let pt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),tt=S(G.internalFormat,pt,j,G.normalized,G.colorSpace),ht=n.get(y),At=n.get(G);if(At.__renderTarget=y,!ht.__hasExternalTextures){let L=Math.max(1,y.width>>ut),K=Math.max(1,y.height>>ut);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,ut,tt,L,K,y.depth,0,pt,j,null):e.texImage2D(nt,ut,tt,L,K,0,pt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ct(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,nt,At.__webglTexture,0,se(y)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,nt,At.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(C,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),y.depthBuffer){let st=y.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ut=p(y.stencilBuffer,nt),pt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se(y),ut,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,se(y),ut,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ut,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,C)}else{let st=y.textures;for(let nt=0;nt<st.length;nt++){let ut=st[nt],pt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),tt=S(ut.internalFormat,pt,j,ut.normalized,ut.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se(y),tt,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,se(y),tt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,tt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(C,y,G){let st=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(y.depthTexture);nt.__renderTarget=y;let ut=st?y.depthTexture.image[0]:y.depthTexture.image;(!nt.__webglTexture||ut.width!==y.width||ut.height!==y.height)&&(ut.width=y.width,ut.height=y.height,y.depthTexture.needsUpdate=!0),st?dt(y.depthTexture,0):at(y.depthTexture,0);let pt=nt.__webglTexture,j=se(y),tt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ht=y.depthTexture.format===hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===ii)ct(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,tt,pt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ht,tt,pt,0);else if(y.depthTexture.format===hi)ct(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,tt,pt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ht,tt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(C){let y=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),st){let nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=st}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)De(y.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?De(y.__webglFramebuffer[0],C,0):De(y.__webglFramebuffer,C,0);else if(G){y.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[st]),y.__webglDepthbuffer[st]===void 0)y.__webglDepthbuffer[st]=s.createRenderbuffer(),Ue(y.__webglDepthbuffer[st],C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ue(y.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mn(C,y,G){let st=n.get(C);y!==void 0&&re(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&qe(C)}function gn(C){let y=C.texture,G=n.get(C),st=n.get(y);C.addEventListener("dispose",U),I(C);let nt=C.textures,ut=C.isWebGLCubeRenderTarget===!0,pt=nt.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=y.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let tt=0;tt<y.mipmaps.length;tt++)G.__webglFramebuffer[j][tt]=s.createFramebuffer()}else G.__webglFramebuffer[j]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)G.__webglFramebuffer[j]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(pt)for(let j=0,tt=nt.length;j<tt;j++){let ht=n.get(nt[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let tt=nt[j];G.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ht=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),L=S(tt.internalFormat,ht,At,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),K=se(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,G.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),te(s.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)re(G.__webglFramebuffer[j][tt],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else re(G.__webglFramebuffer[j],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(y)?T(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let j=0,tt=nt.length;j<tt;j++){let ht=nt[j],At=n.get(ht),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),te(L,ht),re(G.__webglFramebuffer,C,ht,s.COLOR_ATTACHMENT0+j,L,0),E(ht)&&T(L)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),te(j,y),y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)re(G.__webglFramebuffer[tt],C,y,s.COLOR_ATTACHMENT0,j,tt);else re(G.__webglFramebuffer,C,y,s.COLOR_ATTACHMENT0,j,0);E(y)?T(j):y.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&qe(C)}function O(C){let y=C.textures;for(let G=0,st=y.length;G<st;G++){let nt=y[G];if(E(nt)&&nt.mipmapsAutoUpdate===!0){let ut=R(C),pt=n.get(nt).__webglTexture;e.bindTexture(ut,pt),T(ut),e.unbindTexture()}}}let Ce=[];function Qt(C){if(C.samples>0){if(ct(C)===!1){let y=C.textures,G=C.width,st=C.height,nt=s.COLOR_BUFFER_BIT,ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(C),j=y.length>1;if(j)for(let ht=0;ht<y.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ht=0;ht<y.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let At=n.get(y[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,nt,s.NEAREST),l===!0&&(Ce.length=0,Ce.push(s.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ce.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<y.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let At=n.get(y[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function se(C){return Math.min(i.maxSamples,C.samples)}function ct(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(C){let y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Ut(C,y){let G=C.colorSpace,st=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==xr&&G!==Si&&(oe.getTransfer(G)===xe?(st!==$n||nt!==vn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",G)),y}function Et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=kt,this.resetTextureUnits=et,this.getTextureUnits=gt,this.setTextureUnits=St,this.setTexture2D=at,this.setTexture2DArray=ft,this.setTexture3D=wt,this.setTextureCube=dt,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ct,this.dispose=X}function Fg(s,t){function e(n,i=Si){let r,a=oe.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===co)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rc)return s.BYTE;if(n===ac)return s.SHORT;if(n===js)return s.UNSIGNED_SHORT;if(n===oo)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===un)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===cc)return s.ALPHA;if(n===hc)return s.RGB;if(n===$n)return s.RGBA;if(n===ii)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===ho)return s.RED;if(n===uo)return s.RED_INTEGER;if(n===Yi)return s.RG;if(n===fo)return s.RG_INTEGER;if(n===po)return s.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Gr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===xo||n===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===yo||n===Mo||n===bo||n===So||n===Vr||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===yo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===So)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===Ao||n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===zo||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Ho||n===Hr||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Og=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends si{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,c=null,d=null,m=null,M=typeof XRWebGLBinding<"u",g=new Uc,x={},v=e.getContextAttributes(),E=null,T=null,R=[],S=[],p=new Zt,b=null,I=null,A=new je;A.viewport=new ye;let N=new je;N.viewport=new ye;let U=[A,N],D=new io,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=R[Y];return at===void 0&&(at=new Gs,R[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=R[Y];return at===void 0&&(at=new Gs,R[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=R[Y];return at===void 0&&(at=new Gs,R[Y]=at),at.getHandSpace()};function Z(Y){let at=S.indexOf(Y.inputSource);if(at===-1)return;let ft=R[at];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,h||a),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<R.length;Y++){let at=S[Y];at!==null&&(S[Y]=null,R[Y].disconnect(at))}k=null,X=null,g.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(E),d=null,c=null,f=null,i=null,T=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,wt=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?hi:ii,wt=v.stencil?fs:Xn);let Ot={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(Ot),i.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),T=new Sn(c.textureWidth,c.textureHeight,{format:$n,type:vn,depthTexture:new yi(c.textureWidth,c.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Sn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Y){for(let at=0;at<Y.removed.length;at++){let ft=Y.removed[at],wt=S.indexOf(ft);wt>=0&&(S[wt]=null,R[wt].disconnect(ft))}for(let at=0;at<Y.added.length;at++){let ft=Y.added[at],wt=S.indexOf(ft);if(wt===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=S.length){S.push(ft),wt=Ot;break}else if(S[Ot]===null){S[Ot]=ft,wt=Ot;break}if(wt===-1)break}let dt=R[wt];dt&&dt.connect(ft)}}function q(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let at=Y.near,ft=Y.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),D.near=N.near=A.near=at,D.far=N.far=A.far=ft,(k!==D.near||X!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,X=D.far),D.layers.mask=Y.layers.mask|6,A.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let wt=Y.parent,dt=D.cameras;q(D,wt);for(let Ot=0;Ot<dt.length;Ot++)q(dt[Ot],wt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),et(Y,D,wt)};function et(Y,at,ft){ft===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Oa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(Y){l=Y,c!==null&&(c.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return x[Y]};let gt=null;function St(Y,at){if(u=at.getViewerPose(h||a),m=at,u!==null){let ft=u.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let wt=!1;ft.length!==D.cameras.length&&(D.cameras.length=0,wt=!0);for(let Nt=0;Nt<ft.length;Nt++){let te=ft[Nt],ce=null;if(d!==null)ce=d.getViewport(te);else{let Re=f.getViewSubImage(c,te);ce=Re.viewport,Nt===0&&(t.setRenderTargetTextures(T,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(T))}let Xt=U[Nt];Xt===void 0&&(Xt=new je,Xt.layers.enable(Nt),Xt.viewport=new ye,U[Nt]=Xt),Xt.matrix.fromArray(te.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(te.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ce.x,ce.y,ce.width,ce.height),Nt===0&&(D.matrix.copy(Xt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),wt===!0&&D.cameras.push(Xt)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Nt=f.getDepthInformation(ft[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,i.renderState)}if(dt&&dt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<ft.length;Nt++){let te=ft[Nt].camera;if(te){let ce=x[te];ce||(ce=new Er,x[te]=ce);let Xt=f.getCameraImage(te);ce.sourceTexture=Xt}}}}for(let ft=0;ft<R.length;ft++){let wt=S[ft],dt=R[ft];wt!==null&&dt!==void 0&&dt.update(wt,at,h||a)}gt&&gt(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let kt=new Lu;kt.setAnimationLoop(St),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}},kg=new _e,Vu=new Wt;Vu.set(-1,0,0,0,1,0,0,0,1);function zg(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,xc(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,v,E,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),c(g,x),x.isMeshPhysicalMaterial&&d(g,x,T)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),M(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,E):x.isSpriteMaterial?h(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===hn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===hn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,T=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vu),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function c(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===hn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function M(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gg(s,t,e,n){let i={},r={};function a(v,E){let T=E.program;n.uniformBlockBinding(v,T,i[v.id])}function o(v,E){let T=i[v.id];T===void 0&&(m(v),T=l(v),i[v.id]=T,v.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(v,R);let S=t.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function l(v){let E=s.createBuffer(),T=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,T,R),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function h(v){let E=i[v.id],T=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let S=0,p=T.length;S<p;S++){let b=T[S];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)u(b[I],S,I,R);else u(b,S,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,E,T,R){if(c(v,E,T,R)===!0){let S=v.__offset,p=v.value;if(Array.isArray(p)){let b=0;for(let I=0;I<p.length;I++){let A=p[I],N=M(A,!0);f(A,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function f(v,E,T){typeof v=="number"||typeof v=="boolean"?E[T]=v:v.isMatrix3?(E[T]=v.elements[0],E[T+1]=v.elements[1],E[T+2]=v.elements[2],E[T+3]=0,E[T+4]=v.elements[3],E[T+5]=v.elements[4],E[T+6]=v.elements[5],E[T+7]=0,E[T+8]=v.elements[6],E[T+9]=v.elements[7],E[T+10]=v.elements[8],E[T+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-T),T):v.toArray(E,T)}function c(v,E,T,R){let S=v.value,p=E+"_"+T;if(Array.isArray(S)){R[p]===void 0&&(R[p]=[]);let b=R[p],I=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(I=!0);return I}return d(S,R,p)}function d(v,E,T){if(E[T]===void 0)return typeof v=="number"||typeof v=="boolean"?E[T]=v:ArrayBuffer.isView(v)?E[T]=v.slice():E[T]=v.clone(),!0;{let R=E[T];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let E=v.uniforms,T=0,R=16;for(let p=0,b=E.length;p<b;p++){let I=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,N=I.length;A<N;A++){let U=I[A],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(E[p])||Array.isArray(U.value),X=T;for(let H=0,Q=D.length;H<Q;H++){let q=D[H],et=M(q,k),gt=T%R,St=gt%et.boundary,kt=gt+St;T+=St,kt!==0&&R-kt<et.storage&&(T+=R-kt),H===0&&(X=T),T+=et.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((T-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let S=T%R;return S>0&&(T+=R-S),v.__size=T,v.__cache={},this}function M(v,E){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=16,T.storage=48):v.isMatrix4?(T.boundary=16,T.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(v){let E=v.target;E.removeEventListener("dispose",g),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var Vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Hg(){return ui===null&&(ui=new wr(Vg,16,16,Yi,qn),ui.name="DFG_LUT",ui.minFilter=on,ui.magFilter=on,ui.wrapS=ei,ui.wrapT=ei,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var jo=class{constructor(t={}){let{canvas:e=iu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=vn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=d,g=new Set([po,fo,uo]),x=new Set([vn,Xn,js,fs,lo,co]),v=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,p=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,U=null,D=null,k=null,X=null;this._outputColorSpace=We;let Z=0,H=0,Q=null,q=-1,et=null,gt=new ye,St=new ye,kt=null,Y=new Kt(0),at=0,ft=e.width,wt=e.height,dt=1,Ot=null,ie=null,Nt=new ye(0,0,ft,wt),te=new ye(0,0,ft,wt),ce=!1,Xt=new Gi,Re=new Ga,Me=!1,Ne=!1,re=new _e,Ue=new z,De=new ye,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return Q===null?dt:1}let O=n;function Ce(w,F){return e.getContext(w,F)}let Qt,se,ct,Te,Ut,Et,C,y,G,st,nt,ut,pt,j,tt,ht,At,L,K,rt,ot,mt,vt;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let F="webgl2";if(O=Ce(F,w),O===null)throw Ce(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(w){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+w.message),w}function Bt(){Qt=new t0(O),Qt.init(),ot=new Fg(O,Qt),se=new Hm(O,Qt,t,ot),ct=new Ng(O,Qt),se.reversedDepthBuffer&&c&&ct.buffers.depth.setReversed(!0),D=O.createFramebuffer(),k=O.createFramebuffer(),X=O.createFramebuffer(),Te=new i0(O),Ut=new yg,Et=new Ug(O,Qt,ct,Ut,se,ot,Te),C=new Qm(A),y=new nd(O),mt=new Gm(O,y),G=new e0(O,y,Te,mt),st=new r0(O,G,y,mt,Te),L=new s0(O,se,Et),tt=new Wm(Ut),nt=new vg(A,C,Qt,se,mt,tt),ut=new zg(A,Ut),pt=new bg,j=new Rg(Qt),At=new zm(A,C,ct,st,m,l),ht=new Dg(A,st,se),vt=new Gg(O,Te,se,ct),K=new Vm(O,Qt,Te),rt=new n0(O,Qt,Te),Te.programs=nt.programs,A.capabilities=se,A.extensions=Qt,A.properties=Ut,A.renderLists=pt,A.shadowMap=ht,A.state=ct,A.info=Te}M!==vn&&(I=new o0(M,e.width,e.height,o,i,r));let it=new Fc(A,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(w){w===void 0||w===dt||(dt=w,this.setSize(ft,wt,!1))},this.getSize=function(w){return w.set(ft,wt)},this.setSize=function(w,F,$=!0){if(it.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=w,wt=F,e.width=Math.floor(w*dt),e.height=Math.floor(F*dt),$===!0&&(e.style.width=w+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(ft*dt,wt*dt).floor()},this.setDrawingBufferSize=function(w,F,$){ft=w,wt=F,dt=$,e.width=Math.floor(w*$),e.height=Math.floor(F*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(M===vn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(gt)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,F,$,V){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,F,$,V),ct.viewport(gt.copy(Nt).multiplyScalar(gn()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,F,$,V){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,F,$,V),ct.scissor(St.copy(te).multiplyScalar(gn()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){ct.setScissorTest(ce=w)},this.setOpaqueSort=function(w){Ot=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,$=!0){let V=0;if(w){let W=!1;if(Q!==null){let xt=Q.texture.format;W=g.has(xt)}if(W){let xt=Q.texture.type,Ct=x.has(xt),_t=At.getClearColor(),bt=At.getClearAlpha(),Ft=_t.r,Vt=_t.g,ae=_t.b;Ct?(v[0]=Ft,v[1]=Vt,v[2]=ae,v[3]=bt,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=Ft,E[1]=Vt,E[2]=ae,E[3]=bt,O.clearBufferiv(O.COLOR,0,E))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I!==null&&I.dispose(),At.dispose(),pt.dispose(),j.dispose(),Et.dispose(),Ut.dispose(),C.dispose(),st.dispose(),G.dispose(),mt.dispose(),vt.dispose(),nt.dispose(),it.dispose(),it.removeEventListener("sessionstart",lt),it.removeEventListener("sessionend",Dt),Lt.stop()};function qt(w){w.preventDefault(),mc("WebGLRenderer: Context Lost."),N=!0}function Rt(){mc("WebGLRenderer: Context Restored."),N=!1;let w=Te.autoReset,F=ht.enabled,$=ht.autoUpdate,V=ht.needsUpdate,W=ht.type;Bt(),Te.autoReset=w,ht.enabled=F,ht.autoUpdate=$,ht.needsUpdate=V,ht.type=W}function yt(w){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let F=w.target;F.removeEventListener("dispose",Yt),Ie(F)}function Ie(w){_(w),Ut.remove(w)}function _(w){let F=Ut.get(w).programs;F!==void 0&&(F.forEach(function($){nt.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,$,V,W,xt){F===null&&(F=qe);let Ct=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=nf(w,F,$,V,W);ct.setMaterial(V,Ct);let bt=$.index,Ft=1;if(V.wireframe===!0){if(bt=G.getWireframeAttribute($),bt===void 0)return;Ft=2}let Vt=$.drawRange,ae=$.attributes.position,Pt=Vt.start*Ft,ne=(Vt.start+Vt.count)*Ft;xt!==null&&(Pt=Math.max(Pt,xt.start*Ft),ne=Math.min(ne,(xt.start+xt.count)*Ft)),bt!==null?(Pt=Math.max(Pt,0),ne=Math.min(ne,bt.count)):ae!=null&&(Pt=Math.max(Pt,0),ne=Math.min(ne,ae.count));let Le=ne-Pt;if(Le<0||Le===1/0)return;mt.setup(W,V,_t,$,bt);let be,ve=K;if(bt!==null&&(be=y.get(bt),ve=rt,ve.setIndex(be)),W.isMesh)V.wireframe===!0?(ct.setLineWidth(V.wireframeLinewidth*gn()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(W.isLine){let $e=V.linewidth;$e===void 0&&($e=1),ct.setLineWidth($e*gn()),W.isLineSegments?ve.setMode(O.LINES):W.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else W.isPoints?ve.setMode(O.POINTS):W.isSprite&&ve.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let $e=W._multiDrawStarts,It=W._multiDrawCounts,nn=W._multiDrawCount,pe=bt?y.get(bt).bytesPerElement:1,Ki=Ut.get(V).currentProgram.getUniforms();for(let Ye=0;Ye<nn;Ye++)Ki.setValue(O,"_gl_DrawID",Ye),ve.render($e[Ye]/pe,It[Ye])}else if(W.isInstancedMesh)ve.renderInstances(Pt,Le,W.count);else if($.isInstancedBufferGeometry){let $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,$e);ve.renderInstances(Pt,Le,It)}else ve.render(Pt,Le)};function P(w,F,$,V){U!==null&&w.isNodeMaterial&&U.setObject(V,w),Me===!0&&tt.setState(w,$,!1),w.transparent===!0&&w.side===li&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,sr(w,F,V),w.side=qi,w.needsUpdate=!0,sr(w,F,V),w.side=li):sr(w,F,V)}this.compile=function(w,F,$=null){$===null&&($=w),U!==null&&U.renderStart(w,F,$),S=j.get($),S.init(F),b.push(S),$.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),w!==$&&w.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Ne=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,Ne),Me===!0&&tt.setGlobalState(this.clippingPlanes,F),U!==null&&ht.render(S.state.shadowsArray,$,F);let V=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xt=W.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let _t=xt[Ct];P(_t,$,F,W),V.add(_t)}else P(xt,$,F,W),V.add(xt)}),S=b.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(w,F,$=null){let V=this.compile(w,F,$);return new Promise(W=>{function xt(){if(V.forEach(function(Ct){let bt=Ut.get(Ct).currentProgram;(bt===void 0||bt.isReady())&&V.delete(Ct)}),V.size===0){W(w);return}setTimeout(xt,10)}Qt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let B=null;function J(w){B&&B(w)}function lt(){Lt.stop()}function Dt(){Lt.start()}let Lt=new Lu;Lt.setAnimationLoop(J),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(w){B=w,it.setAnimationLoop(w),w===null?Lt.stop():Lt.start()},it.addEventListener("sessionstart",lt),it.addEventListener("sessionend",Dt),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(w,F);let $=it.enabled===!0&&it.isPresenting===!0,V=I!==null&&(Q===null||$)&&I.begin(A,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,Q),S=j.get(w,b.length),S.init(F),S.state.textureUnits=Et.getTextureUnits(),b.push(S),re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Re.setFromArrayCamera(F):Xt.setFromProjectionMatrix(re,Cn,F.reversedDepth),Ne=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,Ne),R=pt.get(w,p.length),R.init(),p.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Gt(Ct,F,-1/0,A.sortObjects)}Gt(w,F,0,A.sortObjects),R.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&R.sort(Ot,ie),mn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,mn&&At.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Me===!0&&tt.beginShadows();let W=S.state.shadowsArray;if(ht.render(W,w,F),Me===!0&&tt.endShadows(),(V&&I.hasRenderPass())===!1){let Ct=R.opaque,_t=R.transmissive;if(S.setupLights(),F.isArrayCamera){let bt=F.cameras;if(_t.length>0)for(let Ft=0,Vt=bt.length;Ft<Vt;Ft++){let ae=bt[Ft];Pe(Ct,_t,w,ae)}mn&&At.render(w);for(let Ft=0,Vt=bt.length;Ft<Vt;Ft++){let ae=bt[Ft];ee(R,w,ae,ae.viewport)}}else _t.length>0&&Pe(Ct,_t,w,F),mn&&At.render(w),ee(R,w,F)}Q!==null&&H===0&&(Et.updateMultisampleRenderTarget(Q),Et.updateRenderTargetMipmap(Q)),V&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),mt.resetDefaultState(),q=-1,et=null,b.pop(),b.length>0?(S=b[b.length-1],Et.setTextureUnits(S.state.textureUnits),Me===!0&&tt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,U!==null&&U.renderEnd()};function Gt(w,F,$,V){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Ct=F.isArrayCamera?Re:Xt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){V&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(re);let _t=st.update(w),bt=w.material;bt.visible&&R.push(w,_t,bt,$,De.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ct=F.isArrayCamera?Re:Xt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){let _t=st.update(w),bt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),De.copy(_t.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(re)),Array.isArray(bt)){let Ft=_t.groups;for(let Vt=0,ae=Ft.length;Vt<ae;Vt++){let Pt=Ft[Vt],ne=bt[Pt.materialIndex];ne&&ne.visible&&R.push(w,_t,ne,$,De.z,Pt,F)}}else bt.visible&&R.push(w,_t,bt,$,De.z,null,F)}}}let xt=w.children;for(let Ct=0,_t=xt.length;Ct<_t;Ct++)Gt(xt[Ct],F,$,V)}function ee(w,F,$,V){let{opaque:W,transmissive:xt,transparent:Ct}=w;S.setupLightsView($),Me===!0&&tt.setGlobalState(A.clippingPlanes,$),V&&ct.viewport(gt.copy(V)),W.length>0&&Fe(W,F,$),xt.length>0&&Fe(xt,F,$),Ct.length>0&&Fe(Ct,F,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Pe(w,F,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Pt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Sn(1,1,{generateMipmaps:!0,type:Pt?qn:vn,minFilter:bi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let xt=S.state.transmissionRenderTarget[V.id],Ct=V.viewport||gt;xt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),bt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(Y),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),mn&&At.render($);let Vt=A.toneMapping;A.toneMapping=ci;let ae=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Me===!0&&tt.setGlobalState(A.clippingPlanes,V),Fe(w,$,V),Et.updateMultisampleRenderTarget(xt),Et.updateRenderTargetMipmap(xt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ne=0,Le=F.length;ne<Le;ne++){let be=F[ne],{object:ve,geometry:$e,material:It,group:nn}=be;if(It.side===li&&ve.layers.test(V.layers)){let pe=It.side;It.side=hn,It.needsUpdate=!0,Oe(ve,$,V,$e,It,nn),It.side=pe,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Et.updateMultisampleRenderTarget(xt),Et.updateRenderTargetMipmap(xt))}A.setRenderTarget(_t,bt,Ft),A.setClearColor(Y,at),ae!==void 0&&(V.viewport=ae),A.toneMapping=Vt}function Fe(w,F,$){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,xt=w.length;W<xt;W++){let Ct=w[W],{object:_t,geometry:bt,group:Ft}=Ct,Vt=Ct.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),_t.layers.test($.layers)&&Oe(_t,F,$,bt,Vt,Ft)}}function Oe(w,F,$,V,W,xt){U!==null&&W.isNodeMaterial&&U.setObject(w,W),w.onBeforeRender(A,F,$,V,W,xt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,F,$,V,w,xt),W.transparent===!0&&W.side===li&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,A.renderBufferDirect($,F,V,W,w,xt),W.side=qi,W.needsUpdate=!0,A.renderBufferDirect($,F,V,W,w,xt),W.side=li):A.renderBufferDirect($,F,V,W,w,xt),w.onAfterRender(A,F,$,V,W,xt)}function Nn(w){let F=0;for(let $ of w)$.texture!==null&&F++;return F}function sr(w,F,$){F.isScene!==!0&&(F=qe);let V=Ut.get(w),W=S.state.lights,xt=S.state.shadowsArray,Ct=W.state.version,_t=nt.getParameters(w,W.state,xt,F,$,S.state.lightProbeGridArray),bt=nt.getProgramCacheKey(_t),Ft=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Vt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=C.get(w.envMap||V.environment,Vt),V.envMapRotation=V.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Yt),Ft=new Map,V.programs=Ft,V.programVariants=new Map);let ae=Ft.get(bt);if(ae!==void 0){if(V.currentProgram===ae&&V.lightsStateVersion===Ct)return Gc(w,_t),ae}else _t.uniforms=nt.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,$,_t),w.onBeforeCompile(_t,A),ae=nt.acquireProgram(_t,bt),Ft.set(bt,ae),V.uniforms=_t.uniforms;let Pt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=tt.uniform),Gc(w,_t),V.needsLights=rf(w),V.lightsStateVersion=Ct,V.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.sunLights.value=W.state.sun,Pt.sunLightShadows.value=W.state.sunShadow,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.sunShadowMatrix.value=W.state.sunShadowMatrix,Pt.sunShadowCascade.value=W.state.sunShadowCascade,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Nn(S.state.lightProbeGridArray),V.currentProgram=ae,V.uniformsList=null,ae}function ef(w,F,$,V,W){let xt=Ut.get(w),Ct=xt.currentProgram.id+","+V+","+W,_t=xt.programVariants.get(Ct);return _t===void 0?(_t=sr(w,F,$),xt.programVariants.set(Ct,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=V,xt.toneMapping=W),_t}function zc(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Qs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Gc(w,F){let $=Ut.get(w);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function nf(w,F,$,V,W){F.isScene!==!0&&(F=qe),Et.resetTextureUnits();let xt=F.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,_t=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:oe.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=C.get(V.envMap||Ct,bt),Vt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ae=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!$.morphAttributes.position,ne=!!$.morphAttributes.normal,Le=!!$.morphAttributes.color,be=ci;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(be=A.toneMapping);let ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,$e=ve!==void 0?ve.length:0,It=Ut.get(V),nn=S.state.lights;if(Me===!0&&(Ne===!0||w!==et)){let Ae=w===et&&V.id===q;tt.setState(V,w,Ae)}let pe=!1,Ki=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==nn.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ft||V.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==tt.numPlanes||It.numIntersection!==tt.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==ae||It.morphTargets!==Pt||It.morphNormals!==ne||It.morphColors!==Le||It.morphTargetsCount!==$e||It.numLightProbeGrids!==Nn(S.state.lightProbeGridArray)?pe=!0:(It.outputColorSpace!==_t||It.toneMapping!==be)&&(Ki=!0):(pe=!0,It.__version=V.version);let Ye=It.currentProgram;(pe===!0||Ki===!0)&&(Ye=Ki===!0?ef(V,F,W,_t,be):sr(V,F,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Ye,It));let Zr=!1,Ii=!1,Ji=!1,fe=Ye.getUniforms(),Ve=It.uniforms;if(ct.useProgram(Ye.program)&&(Zr=!0,Ii=!0,Ji=!0),V.id!==q&&(q=V.id,Ii=!0),Zr||et!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(O,"projectionMatrix",w.projectionMatrix),fe.setValue(O,"viewMatrix",w.matrixWorldInverse);let ke=fe.map.cameraPosition;ke!==void 0&&ke.setValue(O,Ue.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&fe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),et!==w&&(et=w,Ii=!0,Ji=!0)}if(It.needsLights&&(nn.state.sunShadowMap.length>0&&fe.setValue(O,"sunShadowMap",nn.state.sunShadowMap,Et),nn.state.directionalShadowMap.length>0&&fe.setValue(O,"directionalShadowMap",nn.state.directionalShadowMap,Et),nn.state.spotShadowMap.length>0&&fe.setValue(O,"spotShadowMap",nn.state.spotShadowMap,Et),nn.state.pointShadowMap.length>0&&fe.setValue(O,"pointShadowMap",nn.state.pointShadowMap,Et)),W.isSkinnedMesh){fe.setOptional(O,W,"bindMatrix"),fe.setOptional(O,W,"bindMatrixInverse");let Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),fe.setValue(O,"boneTexture",Ae.boneTexture,Et))}W.isBatchedMesh&&(fe.setOptional(O,W,"batchingTexture"),fe.setValue(O,"batchingTexture",W._matricesTexture,Et),fe.setOptional(O,W,"batchingIdTexture"),fe.setValue(O,"batchingIdTexture",W._indirectTexture,Et),fe.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&fe.setValue(O,"batchingColorTexture",W._colorsTexture,Et));let Un=$.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&L.update(W,$,Ye),(Ii||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,fe.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ve.envMapIntensity.value=F.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Hg()),Ii){if(fe.setValue(O,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&sf(Ve,Ji),xt&&V.fog===!0&&ut.refreshFogUniforms(Ve,xt),ut.refreshMaterialUniforms(Ve,V,dt,wt,S.state.transmissionRenderTarget[w.id]),It.needsLights&&It.numLightProbeGrids>0){let Ae=T,ke=0;for(let Zn of S.state.lightProbeGridArray)Zn.texture!==null&&(Ae.textures[ke]=Zn.texture,Ae.min[ke]=Zn.boundingBox.min,Ae.max[ke]=Zn.boundingBox.max,Ae.resolution[ke]=Zn.resolution,Ae.intensity[ke]=Zn.intensity,ke++);for(let Zn in Ae)Ae[Zn].length=ke;Ve.probesSH.value=Ae.textures,Ve.probesMin.value=Ae.min,Ve.probesMax.value=Ae.max,Ve.probesResolution.value=Ae.resolution,Ve.probesIntensity.value=Ae.intensity}Qs.upload(O,zc(It),Ve,Et)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qs.upload(O,zc(It),Ve,Et),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(O,"center",W.center),fe.setValue(O,"modelViewMatrix",W.modelViewMatrix),fe.setValue(O,"normalMatrix",W.normalMatrix),fe.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let ke=0,Zn=Ae.length;ke<Zn;ke++){let Hc=Ae[ke];vt.update(Hc,Ye),vt.bind(Hc,Ye)}}return Ye}function sf(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function rf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,F,$){let V=Ut.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=F,Ut.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let $=Ut.get(w);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,$=0){Q=w,Z=F,H=$;let V=null,W=!1,xt=!1;if(w){let _t=Ut.get(w);if(_t.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),gt.copy(w.viewport),St.copy(w.scissor),kt=w.scissorTest,ct.viewport(gt),ct.scissor(St),ct.setScissorTest(kt),q=-1;return}else if(_t.__webglFramebuffer===void 0)Et.setupRenderTarget(w);else if(_t.__hasExternalTextures)Et.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Vt=w.depthTexture;if(_t.__boundDepthTexture!==Vt){if(Vt!==null&&Ut.has(Vt)&&(w.width!==Vt.image.width||w.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(w)}}let bt=w.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(xt=!0);let Ft=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?V=Ft[F][$]:V=Ft[F],W=!0):w.samples>0&&Et.useMultisampledRTT(w)===!1?V=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[$]:V=Ft,gt.copy(w.viewport),St.copy(w.scissor),kt=w.scissorTest}else gt.copy(Nt).multiplyScalar(dt).round(),St.copy(te).multiplyScalar(dt).round(),kt=ce;if($!==0&&(V=D),ct.bindFramebuffer(O.FRAMEBUFFER,V)&&ct.drawBuffers(w,V),ct.viewport(gt),ct.scissor(St),ct.setScissorTest(kt),W){let _t=Ut.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,$)}else if(xt){let _t=F;for(let bt=0;bt<w.textures.length;bt++){let Ft=Ut.get(w.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Ft.__webglTexture,$,_t)}}else if(w!==null&&$!==0){let _t=Ut.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,$)}q=-1};function Vc(w){let F=Ut.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=se.textureFormatReadable(w.format),F.__typeReadable=se.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,$,V,W,xt,Ct,_t=0){if(!(w&&w.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(bt=bt[Ct]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ft=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,bt);try{let Vt=w.textures[_t],ae=Vt.format,Pt=Vt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let ne=Vc(Vt);if(ne.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-V&&$>=0&&$<=w.height-W&&O.readPixels(F,$,V,W,ot.convert(ae),ot.convert(Pt),xt)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,F,$,V,W,xt,Ct,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(bt=bt[Ct]),Array.isArray(bt)&&(bt=bt[0]),bt)if(F>=0&&F<=w.width-V&&$>=0&&$<=w.height-W){let Ft=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,bt);let Vt=w.textures[_t],ae=Vt.format,Pt=Vt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let ne=Vc(Vt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Le),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(F,$,V,W,ot.convert(ae),ot.convert(Pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ft);let be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ru(O,be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Le),O.deleteSync(be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,$=0){let V=Math.pow(2,-$),W=Math.floor(w.image.width*V),xt=Math.floor(w.image.height*V),Ct=F!==null?F.x:0,_t=F!==null?F.y:0;Et.setTexture2D(w,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Ct,_t,W,xt),ct.unbindTexture()},this.copyTextureToTexture=function(w,F,$=null,V=null,W=0,xt=0){let Ct,_t,bt,Ft,Vt,ae,Pt,ne,Le,be=w.isCompressedTexture?w.mipmaps[xt]:w.image;if($!==null)Ct=$.max.x-$.min.x,_t=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Ft=$.min.x,Vt=$.min.y,ae=$.isBox3?$.min.z:0;else{let fe=Math.pow(2,-W);Ct=Math.floor(w.width*fe),_t=Math.floor(w.height*fe),w.isDataArrayTexture?bt=be.depth:w.isData3DTexture?bt=Math.floor(be.depth*fe):bt=1,Ft=0,Vt=0,ae=0}V!==null?(Pt=V.x,ne=V.y,Le=V.z):(Pt=0,ne=0,Le=0);let ve=ot.convert(F.format),$e=ot.convert(F.type),It;F.isData3DTexture?(Et.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Et.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(Et.setTexture2D(F,0),It=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let nn=ct.getParameter(O.UNPACK_ROW_LENGTH),pe=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Ki=ct.getParameter(O.UNPACK_SKIP_PIXELS),Ye=ct.getParameter(O.UNPACK_SKIP_ROWS),Zr=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,be.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Ft),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,ae);let Ii=w.isDataArrayTexture||w.isData3DTexture,Ji=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let fe=Ut.get(w),Ve=Ut.get(F),Un=Ut.get(fe.__renderTarget),Ae=Ut.get(Ve.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Un.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ke=0;ke<bt;ke++)Ii&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,W,ae+ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,xt,Le+ke)),O.blitFramebuffer(Ft,Vt,Ft+Ct,Vt+_t,Pt,ne,Pt+Ct,ne+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ut.has(w)){let fe=Ut.get(w),Ve=Ut.get(F);ct.bindFramebuffer(O.READ_FRAMEBUFFER,k),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let Un=0;Un<bt;Un++)Ii?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fe.__webglTexture,W,ae+Un):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,W),Ji?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.__webglTexture,xt,Le+Un):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ve.__webglTexture,xt),W!==0?O.blitFramebuffer(Ft,Vt,Ft+Ct,Vt+_t,Pt,ne,Pt+Ct,ne+_t,O.COLOR_BUFFER_BIT,O.NEAREST):Ji?O.copyTexSubImage3D(It,xt,Pt,ne,Le+Un,Ft,Vt,Ct,_t):O.copyTexSubImage2D(It,xt,Pt,ne,Ft,Vt,Ct,_t);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ji?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(It,xt,Pt,ne,Le,Ct,_t,bt,ve,$e,be.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,xt,Pt,ne,Le,be.width,be.height,bt,ve,be.data):O.texSubImage3D(It,xt,Pt,ne,Le,Ct,_t,bt,ve,$e,be):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,Pt,ne,Ct,_t,ve,$e,be.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,Pt,ne,be.width,be.height,ve,be.data):O.texSubImage2D(O.TEXTURE_2D,xt,Pt,ne,Ct,_t,ve,$e,be);ct.pixelStorei(O.UNPACK_ROW_LENGTH,nn),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Ki),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Zr),xt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(It),ct.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&Et.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Et.setTextureCube(w,0):w.isData3DTexture?Et.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Et.setTexture2DArray(w,0):Et.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){Z=0,H=0,Q=null,ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Xu(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new cn;l.morphTargetsRelative=o;let h=0;for(let u=0;u<s.length;++u){let f=s[u],c=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,u),h+=m}}if(e){let u=0,f=[];for(let c=0;c<s.length;++c){let d=s[c].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=s[c].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Wu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<f;++c){let d=[];for(let M=0;M<a[u].length;++M)d.push(a[u][M][c]);let m=Wu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Wu(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let u=s[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?un:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new an(a,e,n),l=0;for(let h=0;h<s.length;++h){let u=s[h];if(u.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=u.count;c<d;c++)for(let m=0;m<e;m++){let M=u.getComponent(c,m);o.setComponent(c+f,m,M)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var Wg=new Float64Array(1),Ry=new Int32Array(Wg.buffer);var Ai=Math.PI*2,Zi=new Kt,qu=new _e,Xg=new Hn,qg=new In,$g=new z,Yg=new z,Zu=new _n(1,1,1).toNonIndexed(),Ei={b:Zu},$t=(s,t=1)=>Ei["c"+s+t]||(Ei["c"+s+t]=new qs(.5*t,.5,1,s).toNonIndexed()),yn=s=>Ei["k"+s]||(Ei["k"+s]=new Vi(.5,1,s).toNonIndexed()),Zg=()=>Ei.s||(Ei.s=new Rr(.5,1)),$u=(s,t,e)=>Ei["t"+s+t+e]||(Ei["t"+s+t+e]=new Cr(s,t,5,e).toNonIndexed());function Ri(s){let t=s.map(([n,i,r,a,o,l,h,u,f=0,c=0,d=0])=>{let m=(typeof n=="string"?Ei[n]||(n==="s"?Zg():Zu):n).clone();m.deleteAttribute("uv"),qu.compose($g.set(i,r,a),qg.setFromEuler(Xg.set(f,c,d)),Yg.set(o,l,h)),m.applyMatrix4(qu),Zi.set(u);let M=m.attributes.position.count,g=new Float32Array(M*3);for(let x=0;x<M;x++)g[x*3]=Zi.r,g[x*3+1]=Zi.g,g[x*3+2]=Zi.b;return m.setAttribute("color",new an(g,3)),m}),e=Xu(t);return e.computeVertexNormals(),e}var dn=new Pn({vertexColors:!0,flatShading:!0}),Ku=new Wn({vertexColors:!0}),Jt=(s,t)=>{let e=new ue(Ri(s),dn);return e.castShadow=!0,e.receiveShadow=!0,t&&t.add(e),e},me=(s,t=0,e=0,n=0)=>{let i=new Qe;return i.position.set(t,e,n),s&&s.add(i),i},nr=["#f0c8a0","#d9a27a","#a8703c","#7a4a2a"],Ln=["#e0304a","#4a8aff","#ffd35c","#3fae4a","#ff8ac0","#8a5ad8","#ff8a2a","#f4f6fb"];var fn=(s,t,e,n,i=0)=>{let r=Math.sin(i),a=Math.cos(i),o=(l,h,u)=>[s+l*a+u*r,t+h,e-l*r+u*a];return[["b",...o(0,.13,0),.15,.2,.12,Ln[n%8],0,i],["b",...o(0,.29,0),.13,.13,.13,nr[n*3%4],0,i],["b",...o(0,.36,-.015),.145,.05,.145,["#3a2a1e","#8a5a2a","#1c1c24","#d8b060"][n%4],0,i],["b",...o(-.1,.34,0),.04,.2,.05,nr[n*3%4],0,i],["b",...o(.1,.34,0),.04,.2,.05,nr[n*3%4],0,i]]},wi=(s,t)=>{let e=[];for(let n=0;n<s;n++)e.push(...t(n/s*Ai,n));return e},Yn=(s,t,e="#d8cdb8",n="#b8a98e")=>[["b",0,.05,0,s*.98,.1,t*.98,n],["b",0,.11,0,s*.92,.04,t*.92,e]],Ti=(s,t,e)=>[["b",s,.32,t,.36,.5,.36,e],["b",s,.62,t,.46,.1,.46,"#fff6e0"],["b",s,.38,t+.185,.2,.16,.02,"#2a3050"]],ir={carou(s){Jt([...Yn(3,3,"#f4e4c8","#c84a5a"),[$t(16),0,.2,0,2.5,.14,2.5,"#e8d0a0"],...Ti(1.2,1.2,"#e0304a")],s);let t=me(s,0,.27,0);Jt([[$t(12),0,.9,0,.5,1.5,.5,"#fff2d0"],...wi(6,r=>[["b",Math.cos(r)*.26,.9,Math.sin(r)*.26,.1,1.2,.1,"#ffd35c",0,-r]]),[yn(16),0,1.95,0,2.7,.7,2.7,"#e0304a"],[$t(16),0,1.58,0,2.72,.14,2.72,"#ffd35c"],...wi(8,(r,a)=>[[yn(4),Math.cos(r)*.75,1.99,Math.sin(r)*.75,.35,.34,.35,a%2?"#fff6e0":"#4a8aff",0,-r]]),["s",0,2.36,0,.2,.2,.2,"#ffd35c"],...wi(10,r=>[[$t(5),Math.cos(r)*1,.75,Math.sin(r)*1,.035,1.6,.035,"#ffe9a8"]])],t);let e=[],n=[];for(let r=0;r<10;r++){let a=r/10*Ai,o=me(t,Math.cos(a)*1,.36,Math.sin(a)*1);o.rotation.y=-a;let l=["#ffffff","#c98a4a","#4a4a5a","#f0c8d8"][r%4];Jt([["b",0,0,0,.15,.17,.36,l],["b",0,.17,.2,.1,.24,.12,l],["b",0,.27,.27,.09,.09,.18,l],["b",0,.1,0,.17,.05,.15,"#e0304a"],["b",-.05,-.16,.13,.04,.18,.05,l],["b",.05,-.16,-.13,.04,.18,.05,l],["b",.05,-.14,.15,.04,.14,.05,l],["b",-.05,-.14,-.13,.04,.14,.05,l],["b",0,.02,-.22,.05,.18,.06,"#3a2a1e"]],o),n.push(Jt(fn(0,.08,-.02,r),o)),e.push(o)}let i=me(e[0],0,.62,.1);return i.rotation.y=0,{R:n,seat:i,f(r){t.rotation.y=-r*.8,e.forEach((a,o)=>a.position.y=.42+Math.sin(r*2.4+o*2.1)*.14)}}},wheel(s){Jt([...Yn(4,2,"#cfd6e4","#8a94a8"),...[-1,1].flatMap(o=>[["b",-.8,1.6,o*.48,.12,3.5,.12,"#f4f6fb",0,0,-.45],["b",.8,1.6,o*.48,.12,3.5,.12,"#f4f6fb",0,0,.45]]),...Ti(1.6,.6,"#4a8aff")],s);let t=me(s,0,3.15,0),e=10,n=2.55;Jt([[$t(10),0,0,0,.34,1.16,.34,"#ffd35c",Math.PI/2],...[-.3,.3].flatMap(o=>[[$u(1,.022,20),0,0,o,n,n,1.4,"#ff8ac0"],[$u(.62,.03,16),0,0,o,n,n,1,"#4a8aff"],...wi(e,l=>[["b",Math.cos(l)*n/2,Math.sin(l)*n/2,o,n,.05,.05,"#f4f6fb",0,0,l]])]),...wi(e*2,(o,l)=>[["s",Math.cos(o)*n,Math.sin(o)*n,.36,.13,.13,.13,l%2?"#ffe95a":"#ffffff"]])],t);let i=[],r=[];for(let o=0;o<e;o++){let l=me(t);Jt([["b",0,-.3,0,.46,.26,.46,Ln[o%8]],["b",0,-.01,0,.5,.05,.5,Ln[(o+3)%8]],["b",-.2,-.13,-.2,.03,.3,.03,"#fff"],["b",.2,-.13,-.2,.03,.3,.03,"#fff"],["b",-.2,-.13,.2,.03,.3,.03,"#fff"],["b",.2,-.13,.2,.03,.3,.03,"#fff"]],l),r.push(Jt([...fn(-.09,-.42,0,o),...fn(.1,-.42,0,o+5)],l)),i.push(l)}let a=me(i[0],0,-.02,.46);return{R:r,seat:a,f(o){let l=o*.34;t.rotation.z=l,i.forEach((h,u)=>{let f=u/e*Ai;h.position.set(Math.cos(f)*n,Math.sin(f)*n,0),h.rotation.z=-l})}}},cups(s){Jt([...Yn(3,3,"#bfe4f4","#4a8ab8"),...Ti(1.2,1.2,"#8a5ad8")],s);let t=me(s,0,.16,0);Jt([[$t(20),0,.04,0,2.7,.08,2.7,"#f4f6fb"],[$t(20),0,.09,0,1.9,.03,1.9,"#8ac8f0"],["s",0,.36,0,.6,.5,.6,"#ffd35c"],["b",.33,.4,0,.2,.1,.1,"#ffd35c",0,0,.5],["s",0,.66,0,.14,.14,.14,"#e0304a"]],t);let e=[],n=[];for(let r=0;r<6;r++){let a=r/6*Ai,o=me(t,Math.cos(a)*.95,.1,Math.sin(a)*.95),l=Ln[r%8];Jt([[$t(12),0,.03,0,.74,.05,.74,"#ffffff"],[$t(12,1.3),0,.2,0,.5,.3,.5,l],[$t(12),0,.34,0,.58,.04,.58,"#ffffff"],["b",.36,.2,0,.12,.16,.05,l],[$t(8),0,.3,0,.14,.12,.14,"#ffd35c"]],o),n.push(Jt([...fn(-.14,.1,0,r),...fn(.14,.1,.02,r+2)],o)),e.push(o)}let i=me(e[0],0,.62,0);return{R:n,seat:i,f(r){t.rotation.y=r*.9,e.forEach((a,o)=>a.rotation.y=-r*(3.2+o*.13))}}},bump(s){Jt([...Yn(4,3,"#3a4058","#1c2440"),...[[-1.8,-1.3],[1.8,-1.3],[-1.8,1.3],[1.8,1.3]].map(([i,r])=>["b",i,.85,r,.12,1.5,.12,"#ffd35c"]),["b",0,1.68,0,3.9,.12,2.9,"#e0304a"],["b",0,1.78,0,3.5,.1,2.5,"#fff6e0"],...wi(14,(i,r)=>[["b",(r-6.5)*.27,1.66,1.47,.12,.1,.04,r%2?"#ffe95a":"#ffffff"]])],s);let t=[],e=[];for(let i=0;i<7;i++){let r=me(s),a=Ln[i%8];Jt([["b",0,.1,0,.42,.1,.56,"#1c1c24"],["b",0,.2,0,.36,.16,.5,a],["b",0,.3,.17,.3,.08,.14,"#ffffff"],["b",0,.32,-.22,.32,.2,.06,a],[$t(4),0,.85,-.24,.02,1.1,.02,"#c8d0dc"]],r),e.push(Jt(fn(0,.18,-.05,i),r)),t.push(r)}let n=me(t[0],0,.66,-.05);return{R:e,seat:n,f(i){t.forEach((r,a)=>{let o=u=>[Math.sin(u*(.5+a*.06)+a*1.7)*1.5,Math.cos(u*(.63-a*.04)+a*2.3)*1.05],l=o(i),h=o(i+.06);r.position.set(l[0],.13,l[1]),r.rotation.y=Math.atan2(h[0]-l[0],h[1]-l[1])})}}},swing(s){Jt([...Yn(3,3,"#f0dcc0","#3aa08a"),[$t(10,.8),0,1.4,0,.5,2.6,.5,"#f4f6fb"],...[0,1,2,3].map(r=>[$t(10),0,.5+r*.6,0,.5-.02*r,.12,.5-.02*r,"#3aa08a"]),...Ti(1.2,1.2,"#3aa08a")],s);let t=me(s,0,2.9,0);Jt([[yn(14),0,.4,0,2.3,.5,2.3,"#3aa08a"],[$t(14),0,.1,0,2.4,.16,2.4,"#ffd35c"],["s",0,.72,0,.24,.24,.24,"#ffd35c"],...wi(8,(r,a)=>[["b",Math.cos(r)*1.12,.1,Math.sin(r)*1.12,.1,.1,.05,a%2?"#e0304a":"#fff",0,-r]])],t);let e=[],n=[];for(let r=0;r<12;r++){let a=r/12*Ai,o=me(t,Math.cos(a)*1.05,.02,Math.sin(a)*1.05);o.rotation.y=-a;let l=me(o);Jt([["b",0,-.6,.08,.012,1.2,.012,"#c8d0dc"],["b",0,-.6,-.08,.012,1.2,.012,"#c8d0dc"],["b",0,-1.22,0,.2,.04,.2,Ln[r%8]],["b",-.1,-1.1,0,.03,.24,.2,Ln[r%8]]],l),n.push(Jt(fn(0,-1.22,0,r),l)),e.push(l)}let i=me(e[0],0,-.85,.3);return{R:n,seat:i,f(r,a){t.rotation.y=-r*1.5,e.forEach(o=>o.rotation.z=a*.85)}}},ship(s){Jt([...Yn(4,2,"#c8b48a","#6a4a2a"),...[-1,1].flatMap(r=>[["b",-.62,1.5,r*.72,.14,3,.14,"#8a5636",0,0,-.38],["b",.62,1.5,r*.72,.14,3,.14,"#8a5636",0,0,.38]]),[$t(8),0,2.9,0,.16,1.6,.16,"#ffd35c",Math.PI/2],...Ti(-1.65,.65,"#6a4a2a")],s);let t=me(s,0,2.9,0);Jt([["b",-.5,-1,.5,.06,2,.06,"#5a3a22",0,0,-.45],["b",.5,-1,.5,.06,2,.06,"#5a3a22",0,0,.45],["b",-.5,-1,-.5,.06,2,.06,"#5a3a22",0,0,-.45],["b",.5,-1,-.5,.06,2,.06,"#5a3a22",0,0,.45],["b",0,-2.2,0,2,.3,.8,"#a8703c"],["b",0,-2.4,0,1.5,.16,.6,"#7a4a2a"],["b",1.2,-2,0,.5,.34,.7,"#a8703c",0,0,.35],["b",-1.2,-2,0,.5,.34,.7,"#a8703c",0,0,-.35],["b",0,-2.02,.41,2.2,.06,.03,"#ffd35c"],["b",0,-2.02,-.41,2.2,.06,.03,"#ffd35c"],["b",1.6,-1.72,0,.12,.4,.12,"#ffd35c",0,0,-.4],["s",1.72,-1.5,0,.22,.26,.2,"#3fae4a"]],t);let e=[];for(let r=0;r<5;r++)for(let a of[-.2,.2])e.push(...fn(-.8+r*.4,-2.08,a,r*2+(a>0)));let n=[Jt(e,t)],i=me(t,-1,-1.55,0);return i.rotation.y=Math.PI/2,{R:n,seat:i,f(r,a){t.rotation.z=Math.sin(r*1.9)*1.15*a}}},haunt(s){Jt([...Yn(4,3,"#3a4a34","#2a3426"),["b",-.2,.95,-.1,2.9,1.7,2.1,"#4a4468"],["b",-1.3,1.3,.2,.95,2.4,1,"#2a2640"],["b",1.1,1.1,.4,.9,2,.9,"#58527a"],[yn(4),-1.3,2.85,.2,1.25,.9,1.25,"#1c1a2c",0,Math.PI/4],[yn(4),1.1,2.45,.4,1.15,.8,1.15,"#1c1a2c",0,Math.PI/4],["b",0,1.95,-.2,2,.3,1.9,"#1c1a2c"],["b",0,.5,1,.7,.8,.12,"#120e1c"],["b",0,.94,1.02,.8,.1,.14,"#ff8a2a"],...[[-1.55,1.7],[-1.05,1.7],[-1.3,1]].map(([o,l])=>["b",o,l,.72,.2,.3,.03,"#ffb52e"]),...[[.95,1.5],[1.28,1.5]].map(([o,l])=>["b",o,l,.87,.16,.26,.03,"#8affc8"]),...[[-1.7,1.25],[1.7,1.2],[-.6,1.3]].flatMap(([o,l],h)=>[["b",o,.25,l,.22,.34,.07,"#8a94a8"],["s",o,.43,l,.22,.16,.08,"#8a94a8"]]),[$t(5),1.7,.6,-1.1,.1,1,.1,"#3a2a1e"],["b",1.5,1,-1.1,.5,.05,.05,"#3a2a1e",0,0,.5],["b",1.9,1.1,-1.1,.4,.05,.05,"#3a2a1e",0,0,-.5]],s);let n=[];for(let o=0;o<5;o++){let l=me(s);l.a=Jt([["b",.1,0,0,.2,.03,.1,"#120e1c"]],l),l.b=Jt([["b",-.1,0,0,.2,.03,.1,"#120e1c"]],l),n.push(l)}let i=me(s,0,1.2,1);Jt([["s",0,0,0,.34,.44,.2,"#eafff6"],["b",0,-.2,0,.3,.24,.16,"#eafff6"],["b",-.06,.05,.1,.05,.08,.03,"#1c1a2c"],["b",.06,.05,.1,.05,.08,.03,"#1c1a2c"]],i);let r=me(s,0,1.2,3.4),a=new z;return{R:[],seat:r,f(o,l,h){let u=o*.2+Math.PI/2;r.position.set(Math.cos(u)*3.3,1.5+Math.sin(o*.5)*.7,Math.sin(u)*3),a.set(0,1.3,0),s.updateWorldMatrix(!0,!1),s.localToWorld(a),r.lookAt(a),n.forEach((f,c)=>{let d=h*(.7+c*.1)+c*1.3;f.position.set(Math.cos(d)*(1.3+c*.12),2.9+Math.sin(d*1.7)*.35,Math.sin(d)*(1.1+c*.1)),f.rotation.y=-d;let m=Math.sin(h*13+c)*.7;f.a.rotation.z=m,f.b.rotation.z=-m}),i.position.y=1.9+Math.sin(h*1.4)*.9*l-(1-l)*1.1,i.position.x=Math.sin(h*.8)*.7,i.position.z=1.15}}},flume(s){let t=[],e=l=>{let h=l*4;if(h<1)return[2-h*3.6,.3,.95];if(h<1.35){let f=(h-1)/.35;return[-1.6-Math.sin(f*3.14)*.35,.3+f*.1,.95-f*1.85]}if(h<2.6){let f=(h-1.35)/1.25;return[-1.6+f*2.2,.4+f*2.35,-.9]}if(h<2.8){let f=(h-2.6)/.2;return[.6+f*.5,2.75+Math.sin(f*3.14)*.05,-.9]}if(h<3.3){let f=(h-2.8)/.5;return[1.1+f*.95,2.75-f*f*.4-f*2.05,-.9]}let u=(h-3.3)/.7;return[2.05+Math.sin(u*3.14)*.2,.3,-.9+u*1.85]};for(let l=0;l<64;l++)t.push(e(l/64));let n=[...Yn(5,3,"#5ab0e0","#8a94a8"),["b",0,.16,0,4.6,.06,2.6,"#4aa0e0"],["b",0,.2,0,2.6,.22,.7,"#5cae4a"],["s",-.5,.5,0,.6,.5,.5,"#4a9a4a"],["s",.5,.42,0,.5,.4,.4,"#5ab04a"],...Ti(-2.1,-.1,"#4a8aff")];for(let l=0;l<64;l++){let h=t[l],u=t[(l+1)%64],f=u[0]-h[0],c=u[1]-h[1],d=u[2]-h[2],m=Math.hypot(f,c,d),M=Math.atan2(f,d),g=-Math.asin(c/m);n.push(["b",(h[0]+u[0])/2,(h[1]+u[1])/2-.06,(h[2]+u[2])/2,.44,.06,m+.03,"#d8a060",g,M]),h[1]>.6&&l%3===0&&n.push(["b",h[0],h[1]/2,h[2],.08,h[1],.08,"#a8703c"])}Jt(n,s);let i=[],r=[];for(let l=0;l<3;l++){let h=me(s);h.rotation.order="YXZ",Jt([["b",0,.1,0,.3,.2,.66,"#8a5636"],["b",0,.14,.36,.24,.16,.1,"#6a3a22"]],h),r.push(Jt([...fn(0,.14,.14,l*2),...fn(0,.14,-.14,l*2+1)],h)),i.push(h)}let a=Jt(wi(12,l=>[["s",Math.cos(l)*.3,.3+Math.abs(Math.sin(l*2))*.3,Math.sin(l)*.3,.14,.2,.14,"#dff4ff"]]),s);a.position.set(2.05,.1,-.9);let o=me(i[0],0,.6,0);return{R:r,seat:o,f(l){let h=0;i.forEach((u,f)=>{let c=((l*.045+f/3)%1+1)%1,d=e(c),m=e((c+.01)%1),M=m[0]-d[0],g=m[1]-d[1],x=m[2]-d[2];u.position.set(d[0],d[1],d[2]),u.rotation.y=Math.atan2(M,x),u.rotation.x=-Math.atan2(g,Math.hypot(M,x));let v=c*4;v>3.22&&v<3.6&&(h=Math.sin((v-3.22)/.38*3.14))}),a.visible=h>.02,a.scale.set(.6+h*1.3,h*2,.6+h*1.3)}}},drop(s){let t=[...Yn(2,2,"#dfe3ea","#58616e"),...Ti(.75,.75,"#8a5ad8")];for(let[o,l]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])t.push(["b",o,3.6,l,.08,7.1,.08,"#8a5ad8"]);for(let o=0;o<12;o++)t.push(["b",0,.5+o*.58,.24,.5,.04,.04,"#c8a8ff",0,0,o%2?.7:-.7],["b",0,.5+o*.58,-.24,.5,.04,.04,"#c8a8ff",0,0,o%2?-.7:.7]);t.push(["b",0,7.2,0,.7,.16,.7,"#ffd35c"],[yn(6),0,7.5,0,.5,.5,.5,"#e0304a"]),Jt(t,s);let e=me(s,0,.5,0),n=[["b",0,0,.34,1.1,.34,.1,"#ffd35c"],["b",0,0,-.34,1.1,.34,.1,"#ffd35c"],["b",.34,0,0,.1,.34,1.1,"#ffd35c"],["b",-.34,0,0,.1,.34,1.1,"#ffd35c"]],i=[];for(let o=0;o<4;o++)for(let l=-1;l<2;l++){let h=o*Math.PI/2,u=Math.sin(h)*.48+Math.cos(h)*l*.34,f=Math.cos(h)*.48-Math.sin(h)*l*.34;n.push(["b",u,-.06,f,.24,.05,.24,"#3a4058",0,h]),i.push(...fn(u,-.05,f,o*3+l+1,h))}Jt(n,e);let r=[Jt(i,e)],a=me(e,0,.42,.6);return{R:r,seat:a,f(o,l,h,u){let f=0;if(u>0&&u<1)if(u<.55)f=Math.min(1,u/.5);else if(u<.62)f=1;else if(u<.69){let c=(u-.62)/.07;f=1-c*c}else u<.8&&(f=Math.sin((u-.69)/.11*3.14)*.16);e.position.y=.5+f*6.1}}},tilt(s){Jt([...Yn(3,3,"#2a3050","#1c2440"),["b",-1.1,.5,0,.3,.8,.8,"#4a8aff"],["b",1.1,.5,0,.3,.8,.8,"#4a8aff"],...Ti(1.2,1.25,"#ff8a2a")],s);let t=me(s,0,.5,0);Jt([["b",0,0,0,2,.16,.3,"#8a94a8"],[$t(8),0,.1,0,.4,.3,.4,"#ffd35c"]],t);let e=me(t,0,.24,0);Jt([...[0,1,2,3,4].map(a=>["b",0,0,0,.34,.1,2.5,"#ff8a2a",0,a/5*Math.PI]),[yn(10),0,.3,0,.7,.6,.7,"#ffe95a"],...wi(10,(a,o)=>[["s",Math.cos(a)*.7,.1,Math.sin(a)*.7,.12,.12,.12,o%2?"#ffe95a":"#fff"]])],e);let n=[],i=[];for(let a=0;a<10;a++){let o=a/10*Ai,l=me(e,Math.sin(o)*1.25,.06,Math.cos(o)*1.25);l.rotation.y=o,Jt([["b",0,.06,0,.34,.14,.34,Ln[a%8]],["b",0,.24,-.15,.34,.3,.06,Ln[a%8]]],l),i.push(Jt(fn(0,.1,0,a),l)),n.push(l)}let r=me(n[0],0,.55,.05);return{R:i,seat:r,f(a,o){t.rotation.x=-o*1.15,t.position.y=.5+o*1.25,e.rotation.y=a*2.3,s.userData.arm&&(s.userData.arm.scale.y=1)}}},loopr(s){Jt([...Yn(3,3,"#dfe3ea","#a83a3a"),...[-1,1].flatMap(o=>[["b",o*.75,1.5,-.55,.2,3.1,.2,"#e0304a",.36],["b",o*.75,1.5,.55,.2,3.1,.2,"#e0304a",-.36]]),[$t(8),0,2.95,0,.3,1.9,.3,"#ffd35c",0,0,Math.PI/2],...Ti(1.2,1.25,"#e0304a")],s);let t=me(s,0,2.95,0);Jt([["b",0,-1.1,0,.24,2.2,.24,"#f4f6fb"],["b",0,.75,0,.34,1.2,.34,"#3a4058"],[$t(8),0,1.35,0,.7,.4,.7,"#e0304a"]],t);let e=me(t,0,-2.25,0),n=[["b",0,0,0,.9,.2,.9,"#ffd35c"]],i=[];for(let o of[-1,1])for(let l=-1;l<2;l++)n.push(["b",l*.34,.02,o*.52,.28,.06,.22,"#3a4058"],["b",l*.34,.2,o*.42,.28,.36,.06,"#4a8aff"]),i.push(...fn(l*.34,.04,o*.54,l+o+5,o>0?0:Math.PI));Jt(n,e);let r=[Jt(i,e)],a=me(e,0,.5,.6);return{R:r,seat:a,f(o,l,h,u){let f=0;if(u>0&&u<1){let c=Math.sin(Math.min(1,u*1.02)*Math.PI);f=u<.3?Math.sin(u*60)*u*6:u<.75?(u-.3)*46+Math.sin(18)*1.8:0,u<.3?f=Math.sin(u/.3*Ai*2.5)*(u/.3)*2.6:u<.78?f=(u-.3)/.48*Ai*5*1:f=Math.sin((u-.78)/.22*Ai*2)*(1-(u-.78)/.22)*1.6}t.rotation.x=f}}}},Kg=(s,t)=>Array.from({length:5},(e,n)=>["b",-.36+n*.18,1.16,.44,.18,.06,.34,n%2?"#fff6e0":s,.35]),Oc=(s,t)=>[["b",0,.55,-.06,.9,1,.78,"#fff2dc"],["b",0,.34,.36,.9,.5,.1,s],["b",0,.62,.4,.96,.06,.2,"#d8c49a"],["b",0,.82,.34,.72,.34,.02,"#3a2a3a"],["b",0,1.12,-.06,1,.1,.9,s],...Kg(s),...t],Yu={burg:()=>Oc("#e0304a",[["s",0,1.42,0,.62,.3,.62,"#d99a4a"],["b",0,1.36,0,.64,.06,.64,"#5cae4a"],["b",0,1.3,0,.6,.08,.6,"#7a4022"],["b",0,1.24,0,.6,.07,.6,"#d99a4a"]]),drink:()=>Oc("#4a8aff",[[$t(10,1.25),0,1.4,0,.34,.5,.34,"#ff5a7a"],[$t(10),0,1.67,0,.48,.05,.48,"#ffffff"],[$t(4),.1,1.85,0,.04,.4,.04,"#ffe95a",0,0,-.25]]),ice:()=>Oc("#ff8ac0",[[yn(8),0,1.38,0,.34,.5,.34,"#d9a566",Math.PI],["s",0,1.66,0,.4,.36,.4,"#fff6e0"],["s",0,1.88,0,.28,.26,.28,"#ff8ac0"]]),popc:()=>[["b",0,.42,0,.72,.5,.5,"#e0304a"],["b",0,.84,0,.66,.36,.44,"#ffe9a8"],["b",0,1.06,0,.8,.08,.6,"#e0304a"],[yn(4),0,1.24,0,.7,.3,.6,"#fff6e0",0,Math.PI/4],[$t(10),-.28,.16,.28,.3,.05,.3,"#3a2a1e",Math.PI/2],[$t(10),.28,.16,.28,.3,.05,.3,"#3a2a1e",Math.PI/2]],toy:()=>[["b",0,.6,-.05,1.9,1.1,.8,"#c8a8ff"],["b",0,1.2,-.05,2,.14,.94,"#8a5ad8"],["b",-.45,.6,.36,.7,.5,.03,"#2a3050"],["b",.5,.5,.36,.4,.8,.03,"#5a3a8a"],["s",-.6,1.55,0,.3,.36,.3,"#e0304a"],["s",-.3,1.62,.1,.3,.36,.3,"#ffd35c"],["s",0,1.52,-.05,.3,.36,.3,"#4a8aff"],["b",.6,1.4,0,.5,.3,.3,"#ffd35c"]],wc:()=>[["b",0,.6,-.02,1.86,1.15,.82,"#e8eef6"],["b",0,1.24,-.02,2,.14,.96,"#3a8a9a"],["b",-.5,.5,.4,.4,.82,.03,"#4a8aff"],["b",.5,.5,.4,.4,.82,.03,"#ff8ac0"],["b",0,.95,.4,.3,.24,.03,"#ffffff"],["b",0,.95,.42,.07,.18,.02,"#1c2440"]],aid:()=>[["b",0,.55,0,.88,1.05,.82,"#ffffff"],["b",0,1.12,0,.98,.12,.92,"#3fae4a"],["b",0,1.38,.1,.14,.42,.1,"#3fae4a"],["b",0,1.38,.1,.42,.14,.1,"#3fae4a"],["b",0,.42,.42,.36,.7,.03,"#8ac8f0"]],tree:()=>[[$t(6),0,.35,0,.18,.7,.18,"#7a5230"],["s",0,1.05,0,.95,.85,.95,"#3f9a3a"],["s",.18,1.32,.1,.6,.55,.6,"#55b048"]],pine:()=>[[$t(5),0,.2,0,.16,.4,.16,"#6a4428"],[yn(7),0,.75,0,.95,.8,.95,"#2a6a3a"],[yn(7),0,1.2,0,.74,.72,.74,"#327a42"],[yn(7),0,1.65,0,.5,.62,.5,"#3c8a4c"]],palm:()=>[[$t(5),.03,.55,0,.13,1.1,.13,"#a8804a",0,0,.06],[$t(5),-.02,1.3,0,.11,.6,.11,"#b8905a",0,0,.16],...[0,1,2,3,4,5].map(s=>["b",-.08+Math.cos(s*1.047)*.3,1.6,Math.sin(s*1.047)*.3,.66,.05,.18,s%2?"#4ab04a":"#3a9a42",0,-s*1.047,-.3]),["s",-.03,1.5,.08,.14,.14,.14,"#7a4a2a"]],cher:()=>[[$t(6),0,.32,0,.15,.64,.15,"#6a3a30"],["s",0,1,0,.95,.75,.95,"#ff9ac0"],["s",-.18,1.24,.1,.55,.5,.55,"#ffc0d8"],["s",.24,.92,.2,.4,.36,.4,"#ffd8e8"]],bush:()=>[["b",0,.24,0,.94,.46,.94,"#3a8a3a"],["b",0,.48,0,.84,.06,.84,"#4fa84a"]],flow:()=>[["b",0,.05,0,.92,.1,.92,"#7a4a2a"],...Array.from({length:12},(s,t)=>["b",-.33+t%4*.22,.19,-.27+Math.floor(t/4)*.27,.12,.12,.12,["#ff5a7a","#ffe95a","#ffffff","#c86ae0"][t*7%4]]),...Array.from({length:12},(s,t)=>["b",-.33+t%4*.22,.1,-.27+Math.floor(t/4)*.27,.16,.08,.16,"#3a9a42"])],rock:()=>[["s",0,.2,0,.7,.5,.6,"#8a94a8"],["s",.26,.12,.2,.34,.28,.34,"#a8b2c4"],["s",-.28,.1,.14,.28,.22,.3,"#747e92"]],bench:()=>[["b",0,.24,0,.8,.06,.26,"#a8703c"],["b",0,.42,-.13,.8,.16,.05,"#a8703c"],["b",-.32,.12,0,.06,.24,.24,"#3a4058"],["b",.32,.12,0,.06,.24,.24,"#3a4058"]],bin:()=>[[$t(8),0,.2,0,.32,.4,.32,"#3aa08a"],[$t(8),0,.43,0,.38,.07,.38,"#2a6a5a"]],lamp:()=>[[$t(5),0,.65,0,.07,1.3,.07,"#2a3050"],[$t(6),0,.05,0,.22,.1,.22,"#2a3050"],["s",0,1.42,0,.26,.26,.26,"#fff2b0"],["b",0,1.57,0,.2,.05,.2,"#2a3050"]],flag:()=>[[$t(5),0,1.05,0,.06,2.1,.06,"#dfe3ea"],["s",0,2.14,0,.11,.11,.11,"#ffd35c"],["b",.27,1.86,0,.5,.34,.03,"#e0304a"],["b",.27,1.86,0,.5,.1,.04,"#ffffff"]],arch:()=>[["b",0,.06,0,.2,.12,.2,"#ffd35c"],...["#e0304a","#ffd35c","#4a8aff","#3fae4a","#ff8ac0","#8a5ad8","#ffffff"].flatMap((s,t)=>{let e=t*.9,n=t?Math.cos(e)*.26:0,i=t?Math.sin(e)*.26:0,r=1.45+t%3*.17;return[["s",n,r,i,.3,.36,.3,s],["b",n/2,r/2,i/2,.012,r,.012,"#ffffff",i*.35/.5,0,-n*.35/.5]]})],fount:()=>[[$t(14),0,.14,0,1.86,.28,1.86,"#c8ccd8"],[$t(14),0,.29,0,1.6,.02,1.6,"#5ab8f0"],[$t(8,.7),0,.5,0,.4,.5,.4,"#d8dce8"],[$t(12),0,.76,0,.95,.08,.95,"#c8ccd8"],[$t(12),0,.81,0,.8,.02,.8,"#7accf8"],[$t(6),0,.98,0,.14,.4,.14,"#e8f8ff"],["s",0,1.2,0,.24,.2,.24,"#e8f8ff"],...[0,1,2,3,4,5].map(s=>["s",Math.cos(s*1.047)*.6,.5,Math.sin(s*1.047)*.6,.1,.36,.1,"#dff4ff"])],stat:()=>[["b",0,.2,0,1.6,.4,1.6,"#8a94a8"],["b",0,.5,0,1.2,.3,1.2,"#b8c0d0"],["b",0,.5,.61,.7,.14,.02,"#ffd35c"],[$t(8),0,.72,0,.7,.14,.7,"#e0a020"],[$t(8),0,.98,0,.16,.4,.16,"#ffc43a"],[$t(10,1.5),0,1.5,0,.66,.72,.66,"#ffd35c"],[$t(10),0,1.88,0,1.04,.08,1.04,"#ffe98a"],["b",.62,1.55,0,.1,.44,.1,"#ffc43a"],["b",-.62,1.55,0,.1,.44,.1,"#ffc43a"],["b",.52,1.75,0,.24,.1,.1,"#ffc43a"],["b",-.52,1.75,0,.24,.1,.1,"#ffc43a"],["s",0,2.14,0,.3,.3,.3,"#fff2b0"]]},Yr=s=>Yu[s]?Ri(Yu[s]()):null;function el(s,t,e,n){let i=[],r=[],a=[],o=[],l=0,h=(S,p)=>{Zi.set(p);let b=[[0,1,3,2],[5,4,6,7],[4,0,2,6],[1,5,7,3],[2,3,7,6],[4,5,1,0]];for(let I of b){let A=S[I[0]],N=S[I[1]],U=S[I[3]],D=N[0]-A[0],k=N[1]-A[1],X=N[2]-A[2],Z=U[0]-A[0],H=U[1]-A[1],Q=U[2]-A[2],q=k*Q-X*H,et=X*Z-D*Q,gt=D*H-k*Z,St=Math.hypot(q,et,gt)||1;for(let kt of I)i.push(...S[kt]),a.push(q/St,et/St,gt/St),r.push(Zi.r,Zi.g,Zi.b);o.push(l,l+1,l+2,l,l+2,l+3),l+=4}},u=(S,p,b,I,A)=>{let N=[];for(let[U,D]of[[-I,-A],[I,-A],[-I,A],[I,A]])N.push([S.x+S.r[0]*(p+U)+S.u[0]*(b+D),S.y+S.r[1]*(p+U)+S.u[1]*(b+D),S.z+S.r[2]*(p+U)+S.u[2]*(b+D)]);return N},f=(S,p,b,I,A,N,U)=>{let D=u(S,b,I,A,N),k=u(p,b,I,A,N);h([D[0],D[1],D[2],D[3],k[0],k[1],k[2],k[3]],U)},c=(S,p,b,I,A,N)=>h([[S-A,p,I-A],[S+A,p,I-A],[S-A,b,I-A],[S+A,b,I-A],[S-A,p,I+A],[S+A,p,I+A],[S-A,b,I+A],[S+A,b,I+A]],N),d=s.o,m=d.length,M=3,g=S=>s.cl?d[S%m]:d[Math.min(m-1,S)],x=n===0?"#9aa4b8":t[0],v=n===0?"#c8d0dc":t[1];for(let S=0;S<m;S+=M){let p=g(S),b=g(S+M);if(p===b)break;if(f(p,b,-.19,0,.03,.035,x),f(p,b,.19,0,.03,.035,x),e||f(p,b,0,-.15,.05,.05,x),p.f==="c"&&f(p,b,0,-.03,.03,.015,"#2a2a34"),p.f==="b"&&f(p,b,0,-.03,.09,.02,"#5ad8ff"),p.f==="k"&&f(p,b,0,-.02,.05,.03,"#e0304a"),S%(e?3:6)===0){let I=g(S+1),A={...I},N=u(I,0,-.06,e?.3:.21,.02),U=.045;h([...N.map(D=>[D[0]-I.t[0]*U,D[1]-I.t[1]*U,D[2]-I.t[2]*U]),...N.map(D=>[D[0]+I.t[0]*U,D[1]+I.t[1]*U,D[2]+I.t[2]*U])],v)}}let E=-99,T=e?9:17;for(let S=0;S<m;S++){let p=d[S];if(S-E<T||p.u[1]<.35||p.y<.35||p.f==="t")continue;let b=0;for(let I=0;I<m;I+=2){let A=d[I];if(A.y<p.y-.5&&Math.hypot(A.x-p.x,A.z-p.z)<.42){b=1;break}}if(!b)if(E=S,e){for(let I of[-.27,.27]){let A=p.x+p.r[0]*I,N=p.z+p.r[2]*I;c(A,0,p.y-.06+p.r[1]*I,N,.028,v)}for(let I=.5;I<p.y-.2;I+=.75){let A=[p.x-p.r[0]*.27,I,p.z-p.r[2]*.27],N=[p.x+p.r[0]*.27,I,p.z+p.r[2]*.27],U=.02;h([[A[0]-U,I-U,A[2]-U],[N[0]-U,I-U,N[2]-U],[A[0]-U,I+U,A[2]-U],[N[0]-U,I+U,N[2]-U],[A[0]+U,I-U,A[2]+U],[N[0]+U,I-U,N[2]+U],[A[0]+U,I+U,A[2]+U],[N[0]+U,I+U,N[2]+U]],v)}}else c(p.x-p.u[0]*.15,0,p.y-.16,p.z-p.u[2]*.15,.05,v),c(p.x-p.u[0]*.15,0,.08,p.z-p.u[2]*.15,.13,"#8a94a8")}let R=new cn;return R.setAttribute("position",new Se(i,3)),R.setAttribute("normal",new Se(a,3)),R.setAttribute("color",new Se(r,3)),R.setIndex(o),R}var Bc=s=>Ri([["b",-.43,.2,0,.12,.4,3.96,"#d8cdb8"],["b",.43,.2,0,.12,.4,3.96,"#d8cdb8"],["b",0,.06,0,.9,.1,3.96,"#8a94a8"],...[-1.8,0,1.8].flatMap(t=>[["b",-.45,1,t,.07,1.5,.07,"#fff6e0"],["b",.45,1,t,.07,1.5,.07,"#fff6e0"]]),["b",0,1.78,0,1.16,.1,4.1,s[0]],["b",0,1.9,0,.8,.16,3.9,s[1]],["b",0,2.04,0,.3,.12,3.7,s[0]]]),Ju=(s,t)=>Ri([["b",0,.1,0,.4,.12,.66,"#2a3050"],["b",0,.2,0,.44,.16,.62,s[0]],["b",0,.3,-.24,.44,.22,.1,s[1]],["b",-.21,.3,.02,.04,.1,.5,s[1]],["b",.21,.3,.02,.04,.1,.5,s[1]],...t?[["b",0,.2,.38,.34,.18,.16,s[0]],["b",0,.18,.48,.2,.12,.1,s[1]],["b",-.1,.3,.42,.08,.06,.06,"#fff6c8"],["b",.1,.3,.42,.08,.06,.06,"#fff6c8"]]:[]]),ju=s=>Ri([...fn(-.1,.2,0,s),...fn(.1,.2,0,s+3)]),Qu=()=>Ri([["b",-1.25,1.1,0,.5,2.2,.5,"#e0304a"],["b",1.25,1.1,0,.5,2.2,.5,"#e0304a"],["b",-1.25,2.28,0,.62,.14,.62,"#ffd35c"],["b",1.25,2.28,0,.62,.14,.62,"#ffd35c"],[yn(8),-1.25,2.7,0,.6,.7,.6,"#4a8aff"],[yn(8),1.25,2.7,0,.6,.7,.6,"#4a8aff"],["b",0,2.1,0,2.2,.5,.16,"#1c2440"],["b",0,2.38,0,2.3,.08,.2,"#ffd35c"],["b",0,1.82,0,2.3,.08,.2,"#ffd35c"],["b",-2.1,.45,0,1.1,.9,.5,"#fff2dc"],["b",2.1,.45,0,1.1,.9,.5,"#fff2dc"],["b",-2.1,.95,0,1.24,.12,.64,"#e0304a"],["b",2.1,.95,0,1.24,.12,.64,"#e0304a"]]);var ps=Math.PI/2,nl=(s,t,e)=>Math.max(t,Math.min(e,s)),ge=new tn,il=new Kt,sl=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d")),n},An=(s,t)=>{let e=Math.sin(s*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},ms=class s{constructor(t,e,n){this.p=e,this.o=n;let i=this.R=new jo({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n.sim});i.shadowMap.enabled=!0,i.shadowMap.type=Wl,this.s=new Vs,this.s.background=new Kt("#8fd0f4"),this.s.fog=new Mr("#a8dcf4",60,130),this.cam=new je(32,1,.05,260),this.tx=30,this.tz=49,this.yaw=.62,this.pit=.82,this.dist=27,this.mode="top",this.t=0,this.mdl=new Map,this.trk=new Map;let r=new Ys("#fff2d8",2.3);r.castShadow=!0,r.shadow.mapSize.set(1024,1024);let a=r.shadow.camera;a.left=a.bottom=-26,a.right=a.top=26,a.near=1,a.far=120,r.shadow.bias=-.002,this.sun=r,this.s.add(r,r.target,new $s("#dff2ff","#6a8a4a",1.5)),this.gcv=sl(480,480,()=>{}),this.gtx=new cs(this.gcv),this.gtx.colorSpace=We,this.gtx.magFilter=we,this.gtx.minFilter=bi;let o=new ue(new ai(60,60),new Pn({map:this.gtx}));o.rotation.x=-ps,o.position.set(60/2,0,60/2),o.receiveShadow=!0,this.s.add(o);let l=new ue(new ai(400,400),new Pn({color:"#4f9a48"}));l.rotation.x=-ps,l.position.set(60/2,-.03,60/2),this.s.add(l);let h=new ue(new ai(400,5),new Pn({color:"#6a7080"}));h.rotation.x=-ps,h.position.set(30,-.02,62.6),this.s.add(h);let u=new cs(sl(16,16,d=>{d.fillStyle="#d8c9a8",d.fillRect(0,0,16,16),d.fillStyle="#c6b592";for(let[m,M]of[[0,0],[8,8]])d.fillRect(m,M,8,8);d.fillStyle="#b8a684",d.fillRect(0,0,16,1),d.fillRect(0,0,1,16)}));u.colorSpace=We,u.magFilter=we,this.pm=new ri(new _n(1,.06,1),[0,0,1,0,0,0].map(d=>new Pn(d?{map:u}:{color:"#a8946e"})),3600),this.pm.receiveShadow=!0,this.pm.frustumCulled=!1,this.s.add(this.pm),this.lm=new ri(new _n(.13,.05,.1),new Pn({color:"#fff"}),400),this.lm.frustumCulled=!1,this.s.add(this.lm);let f=(d,m)=>{let M=new ri(d,new Pn({flatShading:!0}),m);return M.castShadow=!0,M.frustumCulled=!1,M.setColorAt(0,il.set("#fff")),this.s.add(M),M},c=(d,m,M,g)=>{let x=new _n(d,m,M);return x.translate(0,g,0),x};this.gm=[f(c(.17,.2,.11,.3),170),f(c(.14,.2,.1,.1),170),f(c(.14,.14,.14,.47),170),f(c(.155,.06,.155,.555),170)],this.trees(),this.gate=new ue(Qu(),dn),this.gate.castShadow=!0,this.gate.position.set(30,0,57.3),this.s.add(this.gate),this.sign(),this.hl=new ri(new _n(.96,.05,.96),new Wn({transparent:!0,opacity:.6,color:"#fff"}),900),this.hl.frustumCulled=!1,this.hl.count=0,this.hl.renderOrder=3,this.s.add(this.hl),this.gh=new Qe,this.s.add(this.gh),this.arrow=new ue(Ri([[new Vi(.34,.7,6).toNonIndexed(),0,0,.35,1,1,1,"#ffe95a",ps]]),Ku),this.arrow.visible=!1,this.s.add(this.arrow),this.mark=new ue(new Vi(.3,.8,6),new Wn({color:"#ff3a4a"})),this.mark.rotation.x=Math.PI,this.mark.visible=!1,this.s.add(this.mark),this.sm=[],this.land()}trees(){let t=[],e=[];for(let n=0;n<420;n++){let i=-22+An(n,1)*104,r=-22+An(2,n)*82;En(2,Math.floor(i),Math.floor(r))||r>58.5||(An(n,5)<.55?t:e).push([i,r,.9+An(n,9)*.9])}for(let[n,i]of[[t,"tree"],[e,"pine"]]){let r=new ri(Yr(i),dn,n.length);n.forEach(([a,o,l],h)=>{ge.position.set(a,0,o),ge.rotation.set(0,h,0),ge.scale.setScalar(l),ge.updateMatrix(),r.setMatrixAt(h,ge.matrix)}),r.frustumCulled=!1,this.s.add(r)}}sign(){let t=sl(256,48,n=>{n.fillStyle="#1c2440",n.fillRect(0,0,256,48),n.fillStyle="#ffd35c",n.textAlign="center",n.textBaseline="middle";let i=34;do n.font=`bold ${i}px Pix,sans-serif`,i-=2;while(n.measureText(this.p.name).width>244&&i>12);n.fillText(this.p.name,128,26)}),e=new cs(t);e.colorSpace=We,this.sg||(this.sg=new ue(new ai(2.1,.42),new Wn),this.sg.position.set(30,2.1,57.39),this.s.add(this.sg),this.sg2=new ue(this.sg.geometry,this.sg.material),this.sg2.position.set(30,2.1,57.21),this.sg2.rotation.y=Math.PI,this.s.add(this.sg2)),this.sg.material.map?.dispose(),this.sg.material.map=e,this.sg.material.needsUpdate=!0}land(){let t=this.gcv.getContext("2d"),e=this.p.land;for(let h=0;h<60;h++)for(let u=0;u<60;u++){let f=En(e,u,h),c=(u+h)%2;t.fillStyle=f?c?"#6cbf58":"#66b852":c?"#55a04c":"#519a48",t.fillRect(u*8,h*8,8,8),t.fillStyle=f?"#5aa848":"#488c42";for(let d=0;d<2;d++)An(u+d*3,h)>.4&&t.fillRect(u*8+Math.floor(An(u,h+d)*7),h*8+Math.floor(An(h+d,u)*6),1,2)}this.gtx.needsUpdate=!0,this.fn&&(this.s.remove(this.fn),this.fn.geometry.dispose());let n=Di[e][0],i=30-n/2,r=30+n/2,a=57-n,o=[],l=(h,u,f)=>{for(let c of[-.25,.25])o.push(["b",h+(f?0:c),.2,u+(f?c:0),.07,.4,.07,"#fff6e0"]);o.push(["b",h,.28,u,f?.05:1,.05,f?1:.05,"#fff6e0"])};for(let h=0;h<n;h++)l(i+h+.5,a,0),Math.abs(i+h+.5-30)>2.7&&l(i+h+.5,57,0),l(i,a+h+.5,1),l(r,a+h+.5,1);this.fn=new ue(Ri(o),dn),this.s.add(this.fn)}sync(){let t=this.p,e=0;for(let r=0;r<3600;r++)t.cell[r]===1&&(ge.position.set(r%60+.5,.015,(r/60|0)+.5),ge.rotation.set(0,0,0),ge.scale.setScalar(1),ge.updateMatrix(),this.pm.setMatrixAt(e++,ge.matrix));this.pm.count=e,this.pm.instanceMatrix.needsUpdate=!0;let n={};for(let r of t.objs)r.g!=="r"&&(n[r.k]||(n[r.k]=[])).push(r);this.pr||(this.pr={});for(let r of new Set([...Object.keys(n),...Object.keys(this.pr)])){let a=n[r]||[],o=this.pr[r];(!o||o.cp<a.length)&&(o&&(this.s.remove(o),o.dispose()),o=this.pr[r]=new ri(o?o.geometry:Yr(r),dn,Math.max(16,a.length*2)),o.cp=Math.max(16,a.length*2),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.s.add(o)),a.forEach((l,h)=>{this.put(ge,l.k,l.x,l.z,l.r),l.g==="s"&&/tree|pine|palm|cher/.test(l.k)&&(ge.rotation.y=An(l.x,l.z)*6,ge.scale.setScalar(.85+An(l.z,l.x)*.35)),ge.updateMatrix(),o.setMatrixAt(h,ge.matrix),ge.scale.setScalar(1)}),o.count=a.length,o.instanceMatrix.needsUpdate=!0}let i=new Set(t.objs.filter(r=>r.g==="r").map(r=>r.id));for(let[r,a]of this.mdl)i.has(r)||(this.s.remove(a.g),this.junk(a.g),this.mdl.delete(r));for(let r of t.objs)if(r.g==="r"){if(r.k==="coaster")this.coaster(r);else if(!this.mdl.has(r.id)){let a=new Qe,o=ir[r.k](a);this.put(a,r.k,r.x,r.z,r.r),this.s.add(a),this.mdl.set(r.id,{g:a,m:o,t:An(r.id,3)*20,v:0})}}}junk(t){t.traverse(e=>{e.isMesh&&e.geometry.dispose()})}put(t,e,n,i,r){let a=he[e],o=r&1?a.d:a.w,l=r&1?a.w:a.d;t.position.set(n+o/2,0,i+l/2),t.rotation.set(0,-r*ps,0)}coaster(t){let e=t.t+"|"+t.col.join()+"|"+t.wd+"|"+(t.S?1:0)+[t.s.x,t.s.z,t.s.d],n=this.mdl.get(t.id);if(n&&n.key===e)return;n&&(this.s.remove(n.g),this.junk(n.g));let i=new Qe,r=vs(t.s,t.t),a=new ue(el(r,t.col,t.wd,t.S||di(t.s,t.t)?1:0),dn);a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a);let[o,l]=He[t.s.d],h=new ue(Bc(t.col),dn);h.position.set(t.s.x+o*2,0,t.s.z+l*2),h.rotation.y=t.s.d&1?ps:0,h.castShadow=!0,i.add(h);let u=[];for(let f=0;f<xs;f++){let c=new Qe,d=new ue(Ju(t.col,f===0),dn),m=new ue(ju(f*2+t.id),dn);d.castShadow=!0,c.add(d,m),c.rid=m,c.matrixAutoUpdate=!1,i.add(c),u.push(c)}this.s.add(i),this.mdl.set(t.id,{g:i,cu:r,cars:u,key:e,c:1,s:3.2})}train(t,e,n){let{cu:i,cars:r}=t,a=i.o.length;r.forEach((o,l)=>{let h=(e-l*lr)/i.d;i.cl?h=(h%a+a)%a:h=nl(h,0,a-1.01);let u=Math.floor(h),f=h-u,c=i.o[u],d=i.o[i.cl?(u+1)%a:Math.min(a-1,u+1)],m=o.matrix.elements,M=(E,T)=>E+(T-E)*f,g=c.t.map((E,T)=>M(E,d.t[T])),x=c.u.map((E,T)=>M(E,d.u[T])),v=[x[1]*g[2]-x[2]*g[1],x[2]*g[0]-x[0]*g[2],x[0]*g[1]-x[1]*g[0]];m[0]=v[0],m[1]=v[1],m[2]=v[2],m[3]=0,m[4]=x[0],m[5]=x[1],m[6]=x[2],m[7]=0,m[8]=g[0],m[9]=g[1],m[10]=g[2],m[11]=0,m[12]=M(c.x,d.x),m[13]=M(c.y,d.y)+.03,m[14]=M(c.z,d.z),m[15]=1,o.matrixWorldNeedsUpdate=!0,o.rid.visible=!!n}),t.s=e}static at(t,e){let n=nl(e*20,0,t.length-1),i=Math.floor(n);return i>=t.length-1?t[t.length-1]:t[i]+(t[i+1]-t[i])*(n-i)}frame(t,e){let n=this.p;this.t+=t,n.dirty&&(n.dirty=0,this.sync());for(let r of n.objs){if(r.g!=="r")continue;let a=this.mdl.get(r.id);if(!a)continue;let o=this.rd&&this.rd.o===r;if(a.c){o&&r.S?this.train(a,s.at(r.S.tl,this.rd.t),1):this.ts&&this.ts.o===r&&this.ts.tl?(this.ts.t+=t,this.train(a,s.at(this.ts.tl,this.ts.t),0),this.ts.t*20>this.ts.tl.length+10&&(this.ts=null)):r.S&&r.st?this.train(a,s.at(r.S.tl,r.tt),r.on):this.train(a,3.2,0);continue}let l=o?this.rd.t<this.rd.dur:r.st&&!r.brk,h=he[r.k].dur,u=o?this.rd.t:r.tt,f=l?Math.min(1,u/2.5,Math.max(0,(h-u)/2.5)):0,c=o?t:e;a.v+=(f-a.v)*Math.min(1,c*4),a.t+=c*a.v,a.m.f(a.t,a.v,this.t,l?u/h:0);for(let d of a.m.R)d.visible=o||!!(r.st&&r.on)}this.people(),this.smoke(t);let i=0;for(let r=0;r<3600&&i<396;r++){let a=n.lit[r];if(a<.1)continue;let o=Math.min(4,Math.ceil(a*1.6));for(let l=0;l<o&&i<396;l++)ge.position.set(r%60+.2+An(r,l)*.6,.07,(r/60|0)+.2+An(l,r)*.6),ge.rotation.set(0,An(r,l+7)*6,0),ge.scale.setScalar(1),ge.updateMatrix(),this.lm.setMatrixAt(i,ge.matrix),this.lm.setColorAt(i,il.set(["#ffffff","#e0304a","#8ab04a","#ffd35c"][(r+l)%4])),i++}this.lm.count=i,i&&(this.lm.instanceMatrix.needsUpdate=!0,this.lm.instanceColor.needsUpdate=!0),this.camera(t)}qpos(t){let e=t.o,n=e.q.indexOf(t);if(e.qv!==this.p.pv){e.qv=this.p.pv;let r=this.p.field(e),a=[];for(let o=0;o<3600;o++)r[o]<7&&a.push([r[o],o]);e.qt=a.sort((o,l)=>o[0]-l[0]).map(o=>o[1])}let i=e.qt?.[Math.min(e.qt.length-1,Math.floor(n/4))];return i===void 0?null:[i%60+.5+((n&1)-.5)*.5,(i/60|0)+.5+((n>>1&1)-.5)*.5]}people(){let t=this.p,e=0,n=(r,a,o,l,h,u,f,c)=>{let d=c?Math.abs(Math.sin(this.t*9+e))*.035:0;ge.position.set(r,.045+d,a),ge.rotation.set(0,o,0),ge.scale.setScalar(1),ge.updateMatrix(),[h,u,l,f].forEach((m,M)=>{this.gm[M].setMatrixAt(e,ge.matrix),this.gm[M].setColorAt(e,il.set(m))}),e++},i=["#3a2a1e","#8a5a2a","#1c1c24","#d8b060","#a83a2a"];for(let r of t.gs){if(r.st==="ride"||e>160)continue;let a=r.x,o=r.z,l=r.dir,h=r.st==="walk";if(r.st==="queue"){let u=this.qpos(r);if(u){r.vx=(r.vx??a)+(u[0]-(r.vx??a))*.08,r.vz=(r.vz??o)+(u[1]-(r.vz??o))*.08,a=r.vx,o=r.vz;let f=r.o.k==="coaster"?[r.o.s.x+He[r.o.s.d][0]*2,r.o.s.z+He[r.o.s.d][1]*2]:[r.o.x+1.5,r.o.z+1.5];l=Math.atan2(f[0]-a,f[1]-o)}}else r.vx=r.vz=void 0;r.sx=a,r.sz=o,n(a,o,l,nr[r.sk],Ln[r.col],"#3a4464",r.toy?"#ffd35c":i[(r.col+r.sk)%5],h)}for(let r of t.men){let a={jan:["#3aa08a","#2a6a5a"],mec:["#ff8a2a","#3a4058"],ent:["#ff5ac0","#ffe95a"]}[r.k];r.sx=r.x,r.sz=r.z,n(r.x,r.z,r.dir,nr[r.k.length%4],a[0],a[1],a[1],r.w<=0)}for(let r of this.gm)r.count=e,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}smoke(t){for(let e of this.p.objs)if(e.brk&&Math.random()<t*6){let n=e.k==="coaster"?[e.s.x,1.6,e.s.z]:(i=>[i.x,2,i.z])(this.mdl.get(e.id).g.position);this.puff(n[0],n[1],n[2],"#4a4a58",1)}for(let e=this.sm.length;e--;){let n=this.sm[e];n.t+=t,n.m.position.x+=n.v[0]*t,n.m.position.y+=n.v[1]*t,n.m.position.z+=n.v[2]*t,n.g&&(n.v[1]-=t*9),n.m.scale.setScalar(Math.max(.01,n.s*(1-n.t/n.l))),n.t>n.l&&(this.s.remove(n.m),n.m.material.dispose(),this.sm.splice(e,1))}}puff(t,e,n,i,r){if(this.sm.length>90)return;let a=new ue(this.pg||(this.pg=new _n(1,1,1)),new Wn({color:i}));a.position.set(t,e,n),this.s.add(a),this.sm.push({m:a,t:0,l:r?1.6:.9+Math.random()*.6,s:r?.3:.13,g:!r,v:r?[(Math.random()-.5)*.4,1.1,(Math.random()-.5)*.4]:[(Math.random()-.5)*5,3+Math.random()*4,(Math.random()-.5)*5]})}burst(t,e,n,i=26){for(let r=0;r<i;r++)this.puff(t,e,n,Ln[r%8])}size(t,e,n){this.W=t,this.H=e,this.q=n,this.R.setPixelRatio(n),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}camera(t){let e=this.cam,n=this.sun;if(n.position.set(this.tx+18,38,this.tz+12),n.target.position.set(this.tx,0,this.tz),this.rd){let u=this.rd.o,f=this.mdl.get(u.id);if(e.fov!==78&&(e.fov=78,e.updateProjectionMatrix()),f.c){let c=f.cars[0].matrix.elements,d=c[12]+c[4]*.6+c[8]*.3,m=c[13]+c[5]*.6+c[9]*.3,M=c[14]+c[6]*.6+c[10]*.3;e.position.set(d,m,M),e.up.set(c[4],c[5],c[6]),e.lookAt(d+c[8],m+c[9]-.06,M+c[10]),f.cars[0].rid.visible=!1}else{let c=f.m.seat;c.updateWorldMatrix(!0,!1),c.getWorldPosition(e.position),c.getWorldQuaternion(e.quaternion),e.rotateY(Math.PI)}n.position.set(e.position.x+18,38,e.position.z+12),n.target.position.set(e.position.x,0,e.position.z);return}if(this.wk){let u=this.wk;e.fov!==66&&(e.fov=66,e.updateProjectionMatrix()),e.up.set(0,1,0),e.position.set(u.x,.62,u.z),e.lookAt(u.x+Math.sin(u.a)*Math.cos(u.b),.62+Math.sin(u.b),u.z+Math.cos(u.a)*Math.cos(u.b)),n.position.set(u.x+18,38,u.z+12),n.target.position.set(u.x,0,u.z);return}if(e.fov!==32&&(e.fov=32,e.updateProjectionMatrix()),e.up.set(0,1,0),this.goto9){let u=this.goto9,f=Math.min(1,t*5);this.tx+=(u[0]-this.tx)*f,this.tz+=(u[1]-this.tz)*f,Math.hypot(u[0]-this.tx,u[1]-this.tz)<.1&&(this.goto9=null)}this.tx=nl(this.tx,2,58),this.tz=nl(this.tz,2,60);let i=this.dist*(this.W<this.H?1.25:1),r=Math.cos(this.pit)*i,a=this.ofs||0,o=this.ly=(this.ly||0)+((this.lh||0)-(this.ly||0))*Math.min(1,t*5),l=this.tx+Math.sin(this.yaw)*r,h=this.tz+Math.cos(this.yaw)*r;if(e.position.set(l,o+Math.sin(this.pit)*i,h),e.lookAt(this.tx,o,this.tz),a){let u=new z(0,-1,0).applyQuaternion(e.quaternion).multiplyScalar(a*i*.16);e.position.add(u)}}ray(t,e){let n=this.rc||(this.rc=new Nr);return this.cam.updateMatrixWorld(),n.setFromCamera(new Zt(t/this.W*2-1,1-e/this.H*2),this.cam),n.ray}ground(t,e){let n=this.ray(t,e);if(n.direction.y>-.02)return null;let i=-n.origin.y/n.direction.y;return[n.origin.x+n.direction.x*i,n.origin.z+n.direction.z*i]}pick(t,e){let n=this.ray(t,e),i=new wn,r=new z,a=null,o=1e9;for(let l of this.p.objs)if(l.g!=="s"){if(l.k==="coaster"){let[h,u]=He[l.s.d];i.min.set(Math.min(l.s.x,l.s.x+h*4)-.5,0,Math.min(l.s.z,l.s.z+u*4)-.5),i.max.set(Math.max(l.s.x,l.s.x+h*4)+.5,2.1,Math.max(l.s.z,l.s.z+u*4)+.5)}else{let h=he[l.k],u=l.r&1?h.d:h.w,f=l.r&1?h.w:h.d;i.min.set(l.x,0,l.z),i.max.set(l.x+u,h.h*.92,l.z+f)}if(n.intersectBox(i,r)){let h=r.distanceTo(n.origin);h<o&&(o=h,a={o:l})}}for(let l of this.p.gs){if(l.st==="ride"||l.sx===void 0)continue;r.set(l.sx,.35,l.sz);let h=n.distanceToPoint(r),u=r.distanceTo(n.origin);h<.32&&u<o+.4&&(o=u,a={g:l})}if(!a){let l=this.scr||(this.scr=new z),h=16;for(let u of this.p.objs)if(u.k==="coaster"&&this.mdl.get(u.id)?.cu)for(let f=0;f<this.mdl.get(u.id).cu.o.length;f+=4){let c=this.mdl.get(u.id).cu.o[f];if(l.set(c.x,c.y,c.z).project(this.cam),l.z>1)continue;let d=Math.hypot((l.x+1)/2*this.W-t,(1-l.y)/2*this.H-e);d<h&&(h=d,a={o:u})}}return a}tiles(t,e){t.forEach(([n,i,r,a],o)=>{o>898||(ge.position.set(n+.5,(r||0)+.07,i+.5),ge.rotation.set(0,0,0),ge.scale.setScalar(1),ge.updateMatrix(),this.hl.setMatrixAt(o,ge.matrix),this.hl.setColorAt(o,il.set(a||(e?"#7affa0":"#ff4a5a"))))}),this.hl.count=Math.min(899,t.length),t.length&&(this.hl.instanceMatrix.needsUpdate=!0,this.hl.instanceColor.needsUpdate=!0)}ghost(t,e,n,i){if(!t){this.gk&&(this.gh.clear(),this.gk="");return}if(this.gk!==t){if(this.gh.clear(),this.gk=t,this.gi=new Qe,t==="coaster"){let r=new ue(Bc(["#e0304a","#ffffff"]),dn);this.gi.add(r)}else if(ir[t]){let r=ir[t](this.gi);r.f(0,0,0,0);for(let a of r.R)a.visible=!1}else this.gi.add(new ue(Yr(t),dn));this.gh.add(this.gi)}if(t==="coaster"){let[r,a]=He[i];this.gi.position.set(e+r*2,0,n+a*2),this.gi.rotation.y=i&1?ps:0}else this.put(this.gi,t,e,n,i)}ghostTrack(t,e,n,i){this.gt&&(this.s.remove(this.gt),this.gt.geometry.dispose(),this.gt=null),t&&(this.gt=new ue(el(vs(e,t),n,i,1),dn),this.gt.frustumCulled=!1,this.s.add(this.gt))}head(t){if(this.arrow.visible=!!t,!t)return;let[e,n]=He[t.d];this.arrow.position.set(t.x+e*.15,t.h+.1,t.z+n*.15),this.arrow.rotation.set(-Math.atan(Qi[t.s]),Math.atan2(e,n),0,"YXZ")}thumb(t,e){let n=new Vs,i=new Qe;n.add(new $s("#fff","#8a9a7a",2.2));let r=new Ys("#fff",2.2);r.position.set(3,6,4),n.add(r,i);let a=1,o=1;if(e){let m={x:0,z:0,d:0},M=vs(m,e[1]),g=new ue(el(M,e[2],e[3],1),dn);i.add(g),g.geometry.computeBoundingBox()}else ir[t]?ir[t](i).f(1.2,t==="ship"||t==="tilt"||t==="swing"?.8:0,1,.3):i.add(new ue(Yr(t),dn));let l=new wn().setFromObject(i),h=l.getCenter(new z),u=l.getSize(new z).length()*.5,f=new je(28,4/3,.1,400);f.position.set(h.x+u*(e?1.5:2.15),h.y+u*(e?1.5:1.6),h.z+u*(e?1.7:2.4)),f.lookAt(h),this.R.setPixelRatio(1),this.R.setSize(144,108,!1);let c=this.R.shadowMap.enabled;this.R.setClearColor("#cfe6f2"),this.R.render(n,f);let d=sl(144,108,m=>m.drawImage(this.R.domElement,0,0));return this.junk(i),this.size(this.W,this.H,this.q),d.toDataURL()}render(){this.R.render(this.s,this.cam)}end(){this.s.traverse(t=>{t.geometry?.dispose?.()}),this.R.dispose(),this.R.forceContextLoss?.()}};var Ci=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Xe=s=>(s<0?"-$":"$")+Math.abs(Math.round(s)).toLocaleString("en-US"),pn=(s,t,e)=>Math.max(t,Math.min(e,s)),jg=`#tp{position:fixed;inset:0;z-index:20;background:#8fd0f4;color:#1c2440;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font:inherit}#tp canvas.v{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated}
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
#tp [hidden]{display:none!important}@media (max-height:480px){#tp .pan{left:auto;right:calc(6px + env(safe-area-inset-right));transform:none;width:min(360px,48vw);max-height:calc(100% - 66px)}#tp .cam{right:auto;left:calc(8px + env(safe-area-inset-left))}#tp .ht{left:60px;right:auto;max-width:40vw}#tp .ts{left:30%;max-width:40%}#tp .bl button{min-height:38px}}`,Qg='<canvas class="v"></canvas><div class="top"><div class="st" data-k="money"></div><button data-k="snd" aria-label="Sound"></button><button data-k="quit">Leave</button></div><div class="cam"><button data-k="yl" aria-label="Turn left">&#8634;</button><button data-k="yr" aria-label="Turn right">&#8635;</button><button data-k="zi" aria-label="Zoom in">+</button><button data-k="zo" aria-label="Zoom out">\u2212</button><button data-k="tilt" aria-label="Tilt the view">&#8693;</button></div><div class="ht"></div><div class="bar"></div><div class="ts" hidden></div><div class="hud" hidden></div>';var kc=["#e0304a","#ff8a2a","#ffd35c","#3fae4a","#3aa08a","#4a8aff","#7a4ac8","#ff8ac0","#ffffff","#c98a4a","#58616e","#1c2440"],Dn=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,tf={l:Dn('<path d="M17 21c0-9-2-12-11-12M10 4 5 9l5 5"/>'),r:Dn('<path d="M7 21c0-9 2-12 11-12M14 4l5 5-5 5"/>'),L:Dn('<path d="M20 21C20 10 14 7 5 7M9 3 4 7l5 4"/><path d="M12 21h2" opacity=".5"/>'),R:Dn('<path d="M4 21C4 10 10 7 19 7M15 3l5 4-5 4"/><path d="M10 21h2" opacity=".5"/>'),s:Dn('<path d="M12 21V4M6 10l6-6 6 6"/>'),0:Dn('<path d="M7 3v13l6 5M17 12v9h-9" />'),1:Dn('<path d="M4 7l15 9M19 9v7h-7"/>'),2:Dn('<path d="M3 12h17M14 6l6 6-6 6"/>'),3:Dn('<path d="M4 17l15-9M12 8h7v7"/>'),4:Dn('<path d="M6 21 15 5M8 5h8v8"/>'),o:Dn('<path d="M3 20h9a7 7 0 1 0-5-12M12 20h9"/>'),b:Dn('<path d="M3 15c5 0 4-8 9-8s4 10 9 10M3 9c3 0 4 3 5 5"/>')};function tx(s){let t=null,e=s,n=null,i=null,r=()=>{if(e)return null;if(!t)try{t=new(self.AudioContext||self.webkitAudioContext)}catch{return null}return t.state==="suspended"&&t.resume().catch(()=>{}),t},a=(o,l,h,u,f="square",c=0)=>{let d=r();if(!d)return;let m=d.createOscillator(),M=d.createGain(),g=d.currentTime+c;m.type=f,m.frequency.setValueAtTime(o,g),m.frequency.exponentialRampToValueAtTime(Math.max(20,l),g+h),M.gain.setValueAtTime(u,g),M.gain.exponentialRampToValueAtTime(8e-4,g+h),m.connect(M).connect(d.destination),m.start(g),m.stop(g+h+.02)};return{get off(){return e},mute(o){e=o,o&&t&&(t.close().catch(()=>{}),t=null,n=null)},wake:r,put(){a(240,120,.1,.12),a(520,520,.05,.05,"square",.05)},no(){a(170,110,.16,.1,"sawtooth")},tick(){a(700,500,.03,.04)},cash(){a(988,988,.07,.06),a(1319,1319,.16,.06,"square",.07)},win(){[523,659,784,1047].forEach((o,l)=>a(o,o,.16,.08,"square",l*.11))},clack(){a(320,140,.03,.05)},scream(){let o=620+Math.random()*420;a(o,o*1.5,.18,.03,"triangle"),a(o*1.5,o*.8,.5,.03,"triangle",.18)},wind(o){let l=e?null:r();if(l){if(!n){let h=l.createBuffer(1,l.sampleRate*2,l.sampleRate),u=h.getChannelData(0);for(let c=0;c<u.length;c++)u[c]=Math.random()*2-1;n=l.createBufferSource(),n.buffer=h,n.loop=!0;let f=n.f=l.createBiquadFilter();f.type="bandpass",f.Q.value=.6,i=l.createGain(),i.gain.value=0,n.connect(f).connect(i).connect(l.destination),n.start()}n.f.frequency.value=250+o*130,i.gain.value=Math.min(.16,o*o*.0016)}}}}function zy(s){let t=document.createElement("div");t.id="tp",t.innerHTML=`<style>${jg}</style>${Qg}`,document.body.append(t);let e=_=>t.querySelector(_),n=new ys(s.save||hl().save()),i=new ms(e("canvas.v"),n,s),r=tx(s.mute),a=!!s.ro;s.save||(n.name=s.name||"My Park",i.sign()),a&&(n.onGoal=null);let o=0,l=0,h=performance.now(),u=1,f=0,c=null,d=null,m="r",M={},g=0,x=0,v=0,E=0,T=null,R=[],S=null,p={park:n,view:i,inp:{x:0,y:0,rx:0,ry:0}},b=(_,P)=>{if(i.rd)return;let B=e(".ts");B.textContent=_,B.hidden=!1,g=2.6,P&&r.no()},I=_=>{let P=e(".ht"),B=_?`<span>${_}</span>`:"";P._h!==B&&(P._h=B,P.innerHTML=B)},A=_=>{a||(_||E<=0)&&(E=12,s.onSave?.(n.save(),{r:n.rating,g:n.in,n:n.name,c:n.objs.filter(P=>P.k==="coaster"&&P.S).length}))},N=_=>(_&&_!==" "&&b(_,1),!_);a||(n.onGoal=_=>{let P=Ni[_];b(`Goal done: ${P[0]}!${s.onGoal?.(_)||""}`),r.win(),g=4.2,A(1)});let U=()=>{i.ofs=d&&i.W<i.H?.85:c?.t==="lay"&&i.W<i.H?.55:0};function D(){d?.el.remove(),d=null,U()}function k(_,P,B,J,lt){let Dt=d?.id===_?d.el.querySelector(".bd").scrollTop:0;d?.el.remove();let Lt=document.createElement("div");Lt.className="pan",Lt.innerHTML=`<header>${lt?'<button data-k="back" aria-label="Back">&#9664;</button>':""}<b>${P}</b><button data-k="x" aria-label="Close">\xD7</button></header><div class="bd">${B}</div>`,t.append(Lt),d={id:_,el:Lt,back:lt,wire:J},Dt&&(Lt.querySelector(".bd").scrollTop=Dt),U(),ft()}let X=(_,P)=>M[_]||(M[_]=i.thumb(_,P));function Z(_){_&&(m=_),at(null);let B=`<div class="tabs">${[["r","Rides"],["c","Coasters"],["f","Food and shops"],["s","Scenery"]].map(([J,lt])=>`<button data-k="tab" data-v="${J}" class="${J===m?"on":""}">${lt}</button>`).join("")}</div>`;m==="c"?B+=`<div class="bt" style="margin:0 0 11px"><button class="g" data-k="own">Build my own coaster</button></div><h3>Ready to go</h3><div class="gr">${Object.entries(jn).map(([J,lt])=>{let Dt=Li(lt[1])+800;return`<button data-k="pre" data-v="${J}" class="${n.cash<Dt?"no":""}"><img src="${X("c_"+J,lt)}" alt="">${lt[0]}<em>${Xe(Dt)}</em></button>`}).join("")}</div>`:B+=`<div class="gr">${qc[m].map(J=>{let lt=he[J];return`<button data-k="pick" data-v="${J}" class="${n.cash<lt.c?"no":""}"><img src="${X(J)}" alt="">${lt.n}${lt.g==="r"?`<small>Fun ${lt.E.toFixed(1)}</small>`:""}<em>${Xe(lt.c)}</em></button>`}).join("")}</div>`,k("build","Build",B)}let H=_=>`<div class="mt">${[["Excitement",_.E,"#3fae4a"],["Intensity",_.I,_.I>10?"#e0304a":"#ff8a2a"],["Nausea",_.N,"#8a9a2a"]].map(([P,B,J])=>`<span>${P}</span><i><u style="width:${Math.min(100,B*10)}%;background:${J}"></u></i><b>${B.toFixed(2)}</b>`).join("")}</div>`;function Q(_){if(!n.by.has(_.id))return D();let P=he[_.k],B=_.k==="coaster",J=B?_.S:_,lt=B?Ci(_.name):P.n,Dt=_.g==="r"||P.p>0,Gt=`<p><b>${_.open?_.brk?"Broken down":_.g==="r"&&!n.reach(_)?"Guests cannot get here yet. It needs a path":_.g==="r"?`${_.st?`${_.on} riding`:"Loading"}, ${_.q.length} waiting`:n.reach(_)?"Open":"Guests cannot get here yet. It needs a path":"Closed"}</b>${P?.t?". "+P.t+".":""}</p>`;_.g==="r"&&(Gt+=J?H(J):"<p>This track is not finished yet. Join it back up to the station and test it.</p>"),B&&J&&(Gt+=`<p style="margin-top:9px">${J.mph} mph top speed, ${J.hi} ft high, ${J.drop} ft biggest drop, ${J.len.toLocaleString()} ft long${J.inv?`, upside down ${J.inv} time${J.inv>1?"s":""}`:""}${J.air>.3?`, ${J.air.toFixed(1)} seconds of airtime`:""}.</p>`),_.g==="r"&&_.brk&&!n.staff.mec&&(Gt+="<p><b>Hire a mechanic</b> to fix it, or pay for a repair now.</p>"),!a&&Dt&&(Gt+=`<div class="rw" style="margin-top:8px"><span>Price<small>${_.g==="r"?`Guests think about ${Xe(Math.max(1,(_.E||0)*1.45+1.6))} is fair`:`Usually ${Xe(P.p)}`}</small></span><button data-k="pr" data-v="-1" aria-label="Lower price">\u2212</button><div class="v">${_.p?"$"+_.p:"Free"}</div><button data-k="pr" data-v="1" aria-label="Raise price">+</button></div>`),Gt+=`<p style="margin-top:9px">${_.n.toLocaleString()} ${_.g==="r"?"riders":"customers"} so far, ${Xe(_.inc)} earned.</p><div class="bt">${_.g==="r"&&(!B||J)?'<button class="p" data-k="ride">Ride it</button>':""}${a?"":`${(!B||J)&&!n.reach(_)?'<button class="g" data-k="lk">Build a path to it</button>':""}${!B||J?`<button data-k="tog">${_.open?"Close it":"Open it"}</button>`:""}${_.brk?'<button class="g" data-k="fix">Repair for $250</button>':""}${B?'<button data-k="edit">Change the track</button><button data-k="paint">Name and colors</button>':""}<button class="r" data-k="sell">${d?.sure===_.id?"Tap again to remove":"Remove"}</button>`}</div>`;let ee=d?.sure;k("info",lt,Gt),d.o=_,d.sure=ee}function q(_){k("paint",Ci(_.name),`<h3>Name</h3><input maxlength="22" value="${Ci(_.name)}" aria-label="Coaster name"><h3>Track</h3><div class="cl">${kc.map(B=>`<button data-k="c0" data-v="${B}" style="background:${B}" aria-label="Track color ${B}">${_.col[0]===B?"\u2713":""}</button>`).join("")}</div><h3>Supports and seats</h3><div class="cl">${kc.map(B=>`<button data-k="c1" data-v="${B}" style="background:${B}" aria-label="Support color ${B}">${_.col[1]===B?"\u2713":""}</button>`).join("")}</div><div class="bt"><button data-k="wood">${_.wd?"Change to steel":"Change to wood"}</button><button class="p" data-k="back">Done</button></div>`,null,()=>Q(_)),d.o=_;let P=d.el.querySelector("input");P.addEventListener("input",()=>{_.name=P.value.trim()||"New Coaster"})}function et(){let _=Di[n.land+1],P=Ni.filter((J,lt)=>n.gbits>>lt&1).length;k("park",Ci(n.name),`<div class="tabs"><button data-k="goals">Goals ${P}/${Ni.length}</button><button data-k="staff">Staff</button><button data-k="walk">Walk around</button></div>${a?"":`<h3>Park name</h3><input maxlength="20" value="${Ci(n.name)}" aria-label="Park name">`}<div class="rw" style="margin-top:8px"><span>Entry fee<small>Too high and fewer people come</small></span>${a?"":'<button data-k="fee" data-v="-1" aria-label="Lower the fee">\u2212</button>'}<div class="v">${n.fee?"$"+n.fee:"Free"}</div>${a?"":'<button data-k="fee" data-v="1" aria-label="Raise the fee">+</button>'}</div>
  ${a?"":`<div class="rw"><span>More land<small>${_?`${_[0]} by ${_[0]} tiles`:"You own all of it"}</small></span>${_?`<button class="g" data-k="land" ${n.cash<_[1]?"disabled":""}>${Xe(_[1])}</button>`:""}</div>`}<h3>How it is going</h3><div class="mt">${[["Happiness",(n.hap||70)/10,"#3fae4a"],["Clean",10-Math.min(10,(n.dirt||0)*16),"#4a8aff"],["Scenery",Math.min(10,n.beauty/13),"#ff8ac0"]].map(([J,lt,Dt])=>`<span>${J}</span><i><u style="width:${lt*10}%;background:${Dt}"></u></i><b>${Math.round(lt*10)}%</b>`).join("")}</div><p style="margin-top:9px">${n.total.toLocaleString()} guests so far. ${Xe(n.earned)} earned, ${Xe(n.spent)} spent.</p>${gt()}${a?"":'<div class="bt"><button data-k="how">How to play</button><button data-k="reset">'+(d?.sure==="reset"?"Tap again to wipe this park":"Start over")+"</button></div>"}`);let B=d.el.querySelector("input");B?.addEventListener("input",()=>{n.name=B.value.trim()||"My Park",i.sign()})}let gt=()=>{let _={};for(let B of n.gs)_[B.th]=(_[B.th]||0)+1;let P=Object.entries(_).sort((B,J)=>J[1]-B[1]).slice(0,5);return P.length?`<h3>What guests are saying</h3>${P.map(([B,J])=>`<div class="rw"><span>${Ci(B)}</span><div class="v">${J}</div></div>`).join("")}`:""};function St(){k("goals","Goals",`<p>Each goal pays Hall of Fame coins once.</p>${Ni.map((_,P)=>`<div class="rw"><span>${_[0]}</span><div class="v" style="${n.gbits>>P&1?"color:#1f7a44":""}">${n.gbits>>P&1?"Done":_[1]+" coins"}</div></div>`).join("")}`,null,et)}function kt(){k("staff","Staff",`${Object.entries(cl).map(([_,[P,B,J]])=>`<div class="rw"><span>${P}<small>${J}. $${B} a minute each</small></span><button data-k="hire" data-v="${_}" data-d="-1" ${n.staff[_]?"":"disabled"} aria-label="Let one ${P} go">\u2212</button><div class="v">${n.staff[_]}</div><button data-k="hire" data-v="${_}" data-d="1" ${n.staff[_]>7?"disabled":""} aria-label="Hire a ${P}">+</button></div>`).join("")}`,null,et)}function Y(){k("how","How to play",`<p><b>Build rides next to a path.</b> Guests walk in at the gate and only find rides, food and restrooms that touch a path.</p><p><b>Look around.</b> ${s.touch?"Drag to move, pinch to zoom, twist to turn.":"Drag to move, scroll to zoom, hold the right mouse button to turn. W A S D works too."}</p><p><b>Coasters.</b> Put down a ready-made one, or build your own piece by piece. Start with a hill, and the train needs each hill after it to be lower. Press Finish and the track finds its own way home.</p><p><b>Keep guests happy.</b> They need food, drinks, restrooms, benches and trash cans. Janitors sweep up and mechanics fix broken rides.</p><p><b>Tap anything</b> to see how it is doing, change the price or ride it.</p><p>Park money stays in the park. Goals pay real Hall of Fame coins.</p>`,null,et)}function at(_){c=_,i.lh=0,i.ghost(null),i.tiles([],1),i.head(null),i.ghostTrack(null),i.mark.visible=!1,R=[],(!_||_.t!=="lay")&&(i.ts=null),U(),ft(),_&&D(),wt()}function ft(){let _=e(".bar"),P="";if(i.rd||i.wk){_.innerHTML="",_.hidden=!0;return}_.hidden=!!d||c?.t==="lay";let B=`<button data-k="spd">${["Paused","1x speed","2x speed","4x speed"][[0,1,2,4].indexOf(u)]}</button>`;if(a)P=`<button data-k="park">Park</button><button data-k="walk">Walk</button>${B}`;else if(!c)P=`<button class="p" data-k="build">Build</button><button data-k="path">Paths</button><button data-k="del">Erase</button><button data-k="park">Park</button>${B}`;else if(c.t==="path"||c.t==="del")P=`<button data-k="mv" class="${c.mv?"on":""}">${c.mv?"Moving view":"Move view"}</button>${c.t==="path"&&R.length?'<button data-k="un">Undo</button>':""}<button class="p" data-k="done">Done</button>`;else{let J=c.t==="put"&&he[c.k].g==="s";P=`<button data-k="done">${J?"Done":"Cancel"}</button><button data-k="rot">Turn it</button>${J?"":`<button class="g" data-k="ok" ${c.bad?"disabled":""}>Put it here</button>`}`}_.innerHTML=P,c?.t==="lay"&&!(d&&d.id!=="lay")&&Xt()}function wt(){if(!c)return I(a&&!i.rd&&!i.wk?`Visiting <b>${Ci(n.name)}</b>. Tap a ride to try it`:"");if(c.t==="path")return I(c.mv?"Drag to move the view":`Drag to draw a path. $${is} a tile`);if(c.t==="del")return I("Tap a path or an object to remove it. You get half the money back");if(c.t==="lay")return;if(c.t==="put"){let J=he[c.k],lt=c.r&1?J.d:J.w,Dt=c.r&1?J.w:J.d,Lt=Math.round(c.x-lt/2),Gt=Math.round(c.z-Dt/2);c.ax=Lt,c.az=Gt;let ee=n.no(c.k,Lt,Gt,c.r)||(n.cash<J.c?"Not enough money":"");i.ghost(c.k,Lt,Gt,c.r),i.tiles(n.foot(c.k,Lt,Gt,c.r).map(([Fe,Oe])=>[Fe,Oe]),!ee);let Pe=!ee&&J.g!=="s"&&!Ot(c.k,Lt,Gt,c.r);I(ee||(J.g==="s"?`Tap to place: ${J.n}, ${Xe(J.c)}`:Pe?"Not next to a path yet. You can add one after":`${J.n}, ${Xe(J.c)}`)),c.bad!==ee&&(c.bad=ee,ft());return}let _=dt();c.s=_;let P="",B=[];if(c.t==="pre"){let J=rn(_,jn[c.k][1]),lt=sn(Jn+jn[c.k][1]),Dt=new Map;lt.forEach((ee,Pe)=>{for(let[Fe,Oe]of Kn(J[Pe],ee)){let Nn=Dt.get(Fe);Dt.set(Fe,Nn?[Math.min(Nn[0],Oe[0]),Math.max(Nn[1],Oe[1])]:[Oe[0],Oe[1]])}}),P=n.noStation(_);for(let[ee,Pe]of Dt){let Fe=n.freeTrack(new Map([[ee,Pe]]),-1),[Oe,Nn]=ee.split(",").map(Number);Fe&&!P&&(P=Fe),B.push([Oe,Nn,0,Fe?"#ff4a5a":Pe[0]<1.15?"#7affa0":"#c8f0ff"])}for(let[ee,Pe]of n.stTiles(_))B.push([ee,Pe,0,P?"#ffb0b0":"#ffe95a"]);let Lt=Li(jn[c.k][1])+800;!P&&n.cash<Lt&&(P="Not enough money");let Gt=[_.x,_.z,_.d].join();c.gk!==Gt&&(c.gk=Gt,i.ghostTrack(jn[c.k][1],_,jn[c.k][2],jn[c.k][3])),I(P||`${jn[c.k][0]}, ${Xe(Lt)}. The station is yellow`)}else{P=n.noStation(_)||(n.cash<800?"Not enough money":"");for(let[J,lt]of n.stTiles(_))B.push([J,lt]);I(P||"This is the station, $800. The track starts where the arrow points")}i.ghost("coaster",_.x,_.z,_.d),i.head({..._s(_),x:_.x+He[_.d][0]*4,z:_.z+He[_.d][1]*4}),i.tiles(B,!P),c.bad!==P&&(c.bad=P,ft())}let dt=()=>{let[_,P]=He[c.r],B=Math.floor(c.x-_*2),J=Math.floor(c.z-P*2);return{x:_?B+(_<0?1:0):B+.5,z:P?J+(P<0?1:0):J+.5,d:c.r}},Ot=(_,P,B,J)=>n.foot(_,P,B,J).some(([lt,Dt])=>[[0,1],[1,0],[0,-1],[-1,0]].some(([Lt,Gt])=>n.at(lt+Lt,Dt+Gt)===1));function ie(){if(!c||c.bad){c&&b(c.bad,1);return}if(c.t==="put"){let _=c.k;if(N(n.add(_,c.ax,c.az,c.r))){r.put();let P=n.last;if(he[_].g==="s"){wt();return}i.burst(P.x+1,1,P.z+1,14),at(null),Q(P),A(1)}}else if(c.t==="stn"){let _=c.s,P=n.objs.filter(B=>B.k==="coaster").length+1;N(n.station(_,"Coaster "+P,[kc[P*5%8],"#ffffff"]))&&(r.put(),Nt(n.last))}else if(c.t==="pre"){let _=jn[c.k],P=c.s;if(!N(n.station(P,_[0],_[2])))return;let B=n.last;B.wd=_[3]?1:0,B.own=0;let J=n.lay(B,sn(_[1]));if(J){n.del(B.id,1),n.cash+=800,b(J,1);return}n.test(B),B.open=1,r.win(),i.burst(P.x,2,P.z,40),at(null),Q(B),A(1)}}function Nt(_){at({t:"lay",o:_,sl:3,sp:"-",hist:[]});let P=rn(_.s,_.t),B=P[P.length-1];c.sl=_.t?B.s:3,ce()}let te=()=>{let _=rn(c.o.s,c.o.t);return _[_.length-1]};function ce(){if(c?.t!=="lay")return;let _=c.o,P=di(_.s,_.t),B=te();i.head(P?null:B),P||(i.goto9=[B.x,B.z]),i.lh=P?0:B.h*.9,i.tiles(n.stTiles(_.s).map(([J,lt])=>[J,lt,0,"#ffe95a"]),1),P&&!_.S?I("The track joins up. Now test it"):P||I(_.t?`${Math.round(B.h*gs)} ft high${B.h>=cr-1?". That is as high as it goes":""}`:"Build a hill first. Pick a slope, then a direction"),Xt()}function Xt(){if(c?.t!=="lay")return;let _=c.o,P=di(_.s,_.t),B=(Lt,Gt)=>`<button data-k="sl" data-v="${Lt}" class="${c.sl===Lt?"on":""}" aria-label="${Gt}">${tf[Lt]}</button>`,J=(Lt,Gt)=>`<button data-k="ly" data-v="${Lt}" class="p" aria-label="${Gt}">${tf[Lt]}</button>`,lt=(Lt,Gt)=>`<button data-k="sp" data-v="${Lt}" class="${c.sp===Lt?"on":""}">${Gt}</button>`;d?.el.remove();let Dt=document.createElement("div");Dt.className="pan",Dt.innerHTML=`<div class="bl">${P?"":`<div>${B(0,"Steep down")}${B(1,"Down")}${B(2,"Level")}${B(3,"Up")}${B(4,"Steep up")}</div><div>${J("L","Wide left turn")}${J("l","Left turn")}${J("s","Straight")}${J("r","Right turn")}${J("R","Wide right turn")}${J("o","Loop")}${J("b","Corkscrew")}</div><div>${lt("c","Chain lift")}${lt("b","Boost")}${lt("k","Brakes")}</div>`}<div><button data-k="tu" ${_.t?"":"disabled"}>Undo</button>${P?`<button class="x g" data-k="tt">${_.S?"Ratings":"Test it"}</button>`:`<button class="x g" data-k="tf" ${_.t.length<12?"disabled":""}>Finish it for me</button>`}<button data-k="te">${P&&_.S?"Done":"Later"}</button></div></div>`,t.append(Dt),d={id:"lay",el:Dt,keep:1},i.ofs=i.W<i.H?.5:0}function Re(_){let P=c.o,B=te();if((_==="s"||es(_))&&es(_)&&(c.sl===0||c.sl===4))return b("Turns only work level or on a gentle slope",1);let J=al(B,_,c.sl);if(!J)return b(B.h<1.2&&c.sl<2?"It is too close to the ground":B.h>cr-1.4?"That is as high as it goes":"It cannot go that way from here",1);let lt=B.s>2||c.sl>2,Dt=c.sp!=="-"?c.sp:lt&&Me(P)?"c":"-",Lt=J.map(ee=>ee[0]==="o"||ee[0]==="b"?ee:ee.slice(0,2)+Dt),Gt=n.lay(P,Lt);if(Gt)return b(Gt,1);c.hist.push(Lt.length),(_==="o"||_==="b"||es(_)&&c.sl!==te().s)&&(c.sl=te().s),r.put(),i.ts=null,ce()}let Me=_=>{let P=rn(_.s,_.t);return!P.some((B,J)=>J&&B.h<P[J-1].h-.01)&&!/b$|..b/.test(sn(_.t).filter(B=>B[2]==="b").join(""))};function Ne(){let _=c.o;b("Looking for a way home..."),setTimeout(()=>{if(c?.o!==_)return;let P=ol(_.s,_.t,J=>!n.freeTrack(J,_.id));if(P===null)return b("No way home from here. Undo a few pieces, or turn back toward the station",1);let B=n.lay(_,sn(P));if(B)return b(B,1);c.hist.push(P.length/3),r.put(),ce(),re()},40)}function re(){let _=c.o;if(_.S)return Ue(_);let P=n.test(_);if(!P.ok)return i.mark.visible=!!P.where,P.where&&(i.mark.position.set(P.where.x,P.where.y+1,P.where.z),i.goto9=[P.where.x,P.where.z]),I(`<b>${P.why}</b> ${P.hint||""}`),r.no(),Xt();i.mark.visible=!1,i.ts={o:_,tl:P.tl,t:0},r.win(),Ue(_)}function Ue(_){let P=_.S;k("card",`${Ci(_.name)}: tested`,`${H(P)}<p style="margin-top:9px">${P.E>=8?"This one will have a line out the gate.":P.E>=6?"Guests are going to love it.":P.E>=4?"A solid ride.":"It works, but it is a little dull. Try more speed, drops and turns."} ${P.I>10?"<b>It is too intense, so most guests will be scared to ride it.</b> Make the turns wider or the drops smaller.":""}</p><p>${P.mph} mph, ${P.hi} ft high, ${P.drop} ft drop, ${P.len.toLocaleString()} ft long${P.inv?`, upside down ${P.inv} time${P.inv>1?"s":""}`:""}. Strongest force ${P.maxG.toFixed(1)} G.</p><div class="bt"><button class="p" data-k="cr">Ride it first</button><button class="g" data-k="co">Open to guests</button><button data-k="ck">Change it</button></div>`),d.o=_}function De(_){if(i.rd)return;let P=_.k==="coaster";D(),e(".ts").hidden=!0;let B=c;i.rd={o:_,t:0,dur:P?_.S.time+.4:he[_.k].dur,t0:B,cs:P},e(".cam").hidden=e(".top").hidden=!0,e(".ht").hidden=!0,e(".hud").hidden=!1,e(".hud").innerHTML=`${P?'<div id="mh">0<small>mph</small></div><div id="gf">1.0<small>G</small></div>':""}<button class="p" data-k="off">Get off</button>`,i.arrow.visible=!1,i.hl.count=0,ft(),P&&!a&&(n.flag.rode=1),P&&s.onRide?.()}function qe(){let _=i.rd;i.wk&&(i.wk=null),i.rd=null,r.wind(0),e(".cam").hidden=e(".top").hidden=e(".ht").hidden=!1,e(".hud").hidden=!0,ft(),_&&(_.t0?.t==="lay"?(ce(),_.o.S&&Ue(_.o)):Q(_.o)),wt()}function mn(){D(),at(null),i.wk={x:30,z:55.4,a:Math.PI,b:0},e(".cam").hidden=e(".top").hidden=!0,e(".ht").hidden=!1,I(s.touch?"Left thumb walks, right thumb looks":"W A S D or arrows to walk, drag to look"),e(".hud").hidden=!1,e(".hud").innerHTML='<button class="p" data-k="off">Stop walking</button>',ft()}function gn(_){let P=i.wk,B=0,J=0;se&&(B=pn((se.x-se.x0)/46,-1,1),J=pn((se.y0-se.y)/46,-1,1)),B+=(Et.d||Et.ArrowRight?1:0)-(Et.a||Et.ArrowLeft?1:0)+p.inp.x,J+=(Et.w||Et.ArrowUp?1:0)-(Et.s||Et.ArrowDown?1:0)-p.inp.y,P.a-=p.inp.rx*_*2.4,P.b=pn(P.b-p.inp.ry*_*1.6,-.9,1.1);let lt=Math.hypot(B,J);if(lt>.08){let Dt=2.7*Math.min(1,lt)*_/Math.max(1,lt),Lt=(Math.sin(P.a)*J-Math.cos(P.a)*B)*Dt,Gt=(Math.cos(P.a)*J+Math.sin(P.a)*B)*Dt,ee=(Pe,Fe)=>{if(!En(n.land,Math.floor(Pe),Math.floor(Fe)))return 0;if(n.at(Math.floor(Pe),Math.floor(Fe))!==2)return 1;let Nn=n.by.get(n.oid[Math.floor(Fe)*60+Math.floor(Pe)]);return Nn&&/flow|lamp|flag/.test(Nn.k)};ee(P.x+Lt*3,P.z)&&(P.x+=Lt),ee(P.x,P.z+Gt*3)&&(P.z+=Gt)}}let O={build(){Z()},tab(_){Z(_)},x(){if(d?.id==="card"&&c)return d.el.remove(),d=null,ce();if(c?.t==="lay")return O.te();D(),ft()},back(){let _=d?.back;d?.id==="paint"&&(n.dirty=1,A()),_?_():D()},pick(_){at({t:"put",k:_,x:i.tx,z:i.tz,r:0}),wt()},own(){at({t:"stn",x:i.tx,z:i.tz,r:0}),wt()},pre(_){at({t:"pre",k:_,x:i.tx,z:i.tz,r:0}),wt()},path(){at({t:"path"}),wt()},del(){at({t:"del"}),wt()},mv(){c.mv=!c.mv,ft(),wt()},done(){at(null),wt(),A(1)},rot(){c&&c.r!==void 0&&(c.r=c.r+1&3,c.gk="",r.tick(),wt())},ok(){ie()},un(){let _=R.pop();if(_)for(let[P,B]of _)n.path(P,B,0)===""&&(n.cash+=is-2);ft()},park(){d?.id==="park"&&!d.el||et()},goals(){St()},staff(){kt()},walk(){mn()},how(){Y()},money(){et()},spd(){u=[1,2,4,0][[0,1,2,4].indexOf(u)],ft()},quit(){p.stop(),s.onQuit?.()},snd(){let _=!r.off;r.mute(_),s.onMute?.(_),Bt(1)},yl(){i.yaw-=Math.PI/4},yr(){i.yaw+=Math.PI/4},zi(){i.dist=pn(i.dist*.8,7,70)},zo(){i.dist=pn(i.dist*1.25,7,70)},tilt(){i.pit=i.pit>1.1?.42:i.pit<.6?.82:1.35},fee(_){n.fee=pn(n.fee+ +_,0,60),r.tick(),et()},land(){let _=Di[n.land+1];!_||n.cash<_[1]||(n.pay(_[1]),n.land++,i.land(),n.pv++,n.dirty=1,r.win(),et(),A(1))},hire(_,P){n.staff[_]=pn(n.staff[_]+ +P.dataset.d,0,8),r.tick(),kt(),A()},reset(){if(d.sure!=="reset"){d.sure="reset";let J=d;et(),d.sure="reset";return}let _=n.gbits,P=n.name,B=new ys(hl().save());for(let J of Object.keys(B))n[J]=B[J];n.gbits=_,n.name=P,n.dirty=1,i.land(),D(),b("A fresh start"),A(1),ft()},pr(_){let P=d.o;P.p=pn(P.p+ +_,0,50),P.pset=1,r.tick(),Q(P)},tog(){let _=d.o;_.open=_.open?0:1,n.pv++,Q(_),A(1)},lk(){let _=d.o,P=n.link(_);if(!P)return b("There is no room for a path. Clear some space first",1);let B=P.length*is;if(n.cash<B)return b(`That path costs ${Xe(B)}`,1);for(let[J,lt]of P)n.path(J,lt,1);r.put(),b(`Path built for ${Xe(B)}`),Q(_),A(1)},fix(){let _=d.o;if(n.cash<250)return b("Not enough money",1);n.pay(250),_.brk=0,_.age=0,r.cash(),Q(_)},sell(){let _=d.o;if(d.sure!==_.id)return d.sure=_.id,Q(_);n.del(_.id),r.cash(),D(),ft(),A(1)},ride(){De(d.o)},edit(){let _=d.o;_.open=0,Nt(_)},paint(){q(d.o)},c0(_){let P=d.o;P.col=[_,P.col[1]],n.dirty=1,q(P)},c1(_){let P=d.o;P.col=[P.col[0],_],n.dirty=1,q(P)},wood(){let _=d.o;_.wd=_.wd?0:1,n.dirty=1,q(_)},sl(_){c.sl=+_,r.tick(),Xt()},sp(_){c.sp=c.sp===_?"-":_,r.tick(),Xt()},ly(_){Re(_)},tu(){let _=c.o,P=c.hist.pop()||1;for(let B=0;B<P;B++)n.undo(_);c.sl=_.t?te().s:3,i.mark.visible=!1,i.ts=null,r.tick(),ce()},tf(){Ne()},tt(){re()},te(){let _=c.o;if(!_.t){n.del(_.id,1),n.cash+=800,at(null),D(),ft(),wt();return}d?.el.remove(),d=null,at(null),_.S&&!_.open&&(_.open=1),Q(_),A(1)},cr(){De(d.o)},co(){let _=d.o;_.open=1,n.pv++,i.burst(_.s.x,2,_.s.z,40),r.win(),at(null),Q(_),A(1)},ck(){d.el.remove(),d=null,ce()},off(){qe()}};t.addEventListener("click",_=>{let P=_.target.closest("[data-k]");!P||P.disabled||(r.wake(),O[P.dataset.k]?.(P.dataset.v,P))}),t.addEventListener("contextmenu",_=>_.preventDefault());let Ce=new Map,Qt=null,se=null,ct=null,Te=0,Ut=0,Et={},C=e("canvas.v"),y=_=>[_.clientX,_.clientY],G=(_,P)=>{let B=i.ground(_,P);return B&&[Math.floor(B[0]),Math.floor(B[1])]},st=(_,P)=>{let B=G(_,P);if(!B)return;let J=T.l||B,lt=Math.max(1,Math.abs(B[0]-J[0])+Math.abs(B[1]-J[1])),[Dt,Lt]=J,Gt=(ee,Pe)=>{let Fe=ee+","+Pe;if(!T.s.has(Fe)){if(T.s.add(Fe),c.t==="path"){let Oe=n.path(ee,Pe,1);Oe===""?(T.L.push([ee,Pe]),r.tick()):Oe!==" "&&!T.w&&(T.w=1,b(Oe,1))}else if(n.at(ee,Pe)===1){let Oe=n.path(ee,Pe,0);Oe===""?r.tick():Oe!==" "&&b(Oe,1)}}};Gt(Dt,Lt);for(let ee=0;ee<lt;ee++)Dt!==B[0]&&(Lt===B[1]||Math.abs(B[0]-Dt)>=Math.abs(B[1]-Lt))?Dt+=Math.sign(B[0]-Dt):Lt!==B[1]&&(Lt+=Math.sign(B[1]-Lt)),Gt(Dt,Lt);T.l=B},nt=_=>{if(!o&&(r.wake(),C.setPointerCapture?.(_.pointerId),Ce.set(_.pointerId,[...y(_),_.button]),d&&!d.keep&&!c&&(D(),ft()),!i.rd)){if(i.wk){let P={id:_.pointerId,x0:_.clientX,y0:_.clientY,x:_.clientX,y:_.clientY};_.pointerType!=="mouse"&&_.clientX<i.W*.5&&!se?se=P:ct=P;return}if(Te=0,Ce.size===2){Ut=1,T=null;let[P,B]=[...Ce.values()];Qt={d:Math.hypot(P[0]-B[0],P[1]-B[1]),a:Math.atan2(B[1]-P[1],B[0]-P[0]),z:i.dist,y:i.yaw,p:i.pit,cy:(P[1]+B[1])/2,g:i.ground((P[0]+B[0])/2,(P[1]+B[1])/2)};return}Ut=0,Qt={x:_.clientX,y:_.clientY,g:i.ground(...y(_)),b:_.button},c&&(c.t==="path"||c.t==="del")&&!c.mv&&!_.button&&(T={s:new Set,L:[],l:null},c.t==="path"&&st(...y(_)))}},ut=_=>{if(o||i.rd)return;let P=Ce.get(_.pointerId);if(i.wk){se?.id===_.pointerId&&(se.x=_.clientX,se.y=_.clientY),ct?.id===_.pointerId&&(i.wk.a-=(_.clientX-ct.x)*.006,i.wk.b=pn(i.wk.b-(_.clientY-ct.y)*.005,-.9,1.1),ct.x=_.clientX,ct.y=_.clientY);return}if(!P){if(_.pointerType==="mouse"&&c&&c.r!==void 0&&c.t!=="lay"&&_.target===C){let lt=i.ground(...y(_));lt&&(c.x=lt[0],c.z=lt[1],wt())}return}let B=_.clientX-P[0],J=_.clientY-P[1];if(P[0]=_.clientX,P[1]=_.clientY,Te+=Math.abs(B)+Math.abs(J),Ce.size===2&&Qt?.d){let[lt,Dt]=[...Ce.values()],Lt=Math.hypot(lt[0]-Dt[0],lt[1]-Dt[1]),Gt=Math.atan2(Dt[1]-lt[1],Dt[0]-lt[0]);i.dist=pn(Qt.z*Qt.d/Math.max(30,Lt),7,70),i.yaw=Qt.y+(Gt-Qt.a),pt((lt[0]+Dt[0])/2,(lt[1]+Dt[1])/2);return}if(!(!Qt||Ce.size>1)){if(Qt.b===2||Qt.b===1){i.yaw-=B*.008,i.pit=pn(i.pit+J*.005,.25,1.45);return}if(T){(Te>5||c.t==="path")&&st(_.clientX,_.clientY);return}Ut||Te<7||pt(_.clientX,_.clientY)}},pt=(_,P)=>{i.goto9=null,i.camera(0);let B=i.ground(_,P);B&&Qt.g&&(i.tx+=pn(Qt.g[0]-B[0],-6,6),i.tz+=pn(Qt.g[1]-B[1],-6,6),i.camera(0))},j=_=>{if(se?.id===_.pointerId&&(se=null),ct?.id===_.pointerId&&(ct=null),!Ce.delete(_.pointerId)||o||i.rd||i.wk)return;if(Ce.size){let[J]=[...Ce.values()];Qt={x:J[0],y:J[1],g:i.ground(J[0],J[1]),b:0},T=null;return}let B=Te<9&&!Ut&&!_.button;if(T){c.t==="path"&&T.L.length?(R.push(T.L),ft()):c.t==="del"&&B?tt(...y(_)):c.t==="del"&&!B&&A(),T=null;return}!B||_.type==="pointercancel"||ht(...y(_),_.pointerType==="mouse")};function tt(_,P){let B=G(_,P),lt=i.pick(_,P)?.o;if(!lt&&B&&(lt=n.by.get(n.oid[B[1]*60+B[0]])),lt){if(lt.g!=="s"&&c.sure!==lt.id)return c.sure=lt.id,b(`Tap ${lt.k==="coaster"?lt.name:he[lt.k].n} again to remove it`);n.del(lt.id),r.cash();return}if(B){let Dt=n.path(B[0],B[1],0);Dt===""?r.tick():Dt!==" "&&b(Dt,1)}}function ht(_,P,B){if(c?.t==="lay")return;if(c&&c.r!==void 0){let lt=i.ground(_,P);if(!lt)return;c.x=lt[0],c.z=lt[1],wt(),(B||c.t==="put"&&he[c.k].g==="s")&&ie();return}if(c)return;let J=i.pick(_,P);if(J?.o){Q(J.o);return}if(J?.g){let lt=J.g;k("guest",lt.n,`<p>\u201C${Ci(lt.th)}\u201D</p><div class="mt">${[["Happy",lt.hap,"#3fae4a"],["Hungry",lt.hun,"#ff8a2a"],["Thirsty",lt.thi,"#4a8aff"],["Restroom",lt.wc,"#ffd35c"],["Queasy",lt.nau,"#8a9a2a"]].map(([Dt,Lt,Gt])=>`<span>${Dt}</span><i><u style="width:${Lt}%;background:${Gt}"></u></i><b>${Math.round(Lt)}%</b>`).join("")}</div><p style="margin-top:9px">${Xe(lt.cash)} left to spend. ${lt.done.length?`Went on ${lt.done.length} ride${lt.done.length>1?"s":""}.`:"Has not been on a ride yet."}</p>`)}}let rt=[[C,"pointerdown",nt],[window,"pointermove",ut],[window,"pointerup",j],[window,"pointercancel",j],[t,"wheel",_=>{_.target.closest(".pan")||(_.preventDefault(),i.dist=pn(i.dist*(_.deltaY>0?1.12:.89),7,70))},{passive:!1}],[window,"keydown",_=>{if(/INPUT|TEXTAREA/.test(_.target?.tagName||"")||_.ctrlKey||_.metaKey||_.altKey)return;let P=_.key.length===1?_.key.toLowerCase():_.key;/^(Arrow| )/.test(P)&&_.preventDefault(),_.stopImmediatePropagation(),_.repeat||(P==="Escape"?p.back():P==="r"?O.rot():P==="Enter"&&c&&c.r!==void 0?ie():P==="q"?O.yl():P==="e"?O.yr():P==="b"&&!a&&!c&&!i.wk&&!i.rd?Z():P===" "?O.spd():P==="f"?p.go():P==="+"||P==="="?O.zi():P==="-"&&O.zo()),Et[P]=1},!0],[window,"keyup",_=>{let P=_.key.length===1?_.key.toLowerCase():_.key;Et[P]=0},!0]];for(let[_,P,B,J]of rt)_.addEventListener(P,B,J);let ot=[1,.8,.62,.5],mt=()=>{let _=t.clientWidth||innerWidth,P=t.clientHeight||innerHeight,B=devicePixelRatio||1;i.size(_,P,(B>=2?1.35:1)*ot[v]),U()};window.addEventListener("resize",mt);let vt="";function Bt(_){let P=`<div><b class="${n.cash<0?"neg":""}">${Xe(n.cash)}</b><small>${n.inc>=0?"+":""}${Xe(n.inc)}/min</small></div><div><b>${n.in}</b><small>guests</small></div><div><b>${n.rating}</b><small>rating</small></div>`;(P!==vt||_)&&(vt=P,e(".st").innerHTML=P,e("[data-k=snd]").textContent=r.off?"\u{1F507}":"\u{1F50A}")}let it=0,qt=0,Rt=0,yt=_=>{let P=i.rd?_:f||c?.t==="lay"&&!1?0:_*u;if(P){let B=P;for(;B>0;){let J=Math.min(.1,B);n.step(J),B-=J}}if(g>0&&(g-=_)<=0&&(e(".ts").hidden=!0),n.ev.length){let B=n.ev.shift();!a&&!i.rd&&b(B[0])}if(E-=_,!a&&E<-28&&A(1),i.rd){let B=i.rd;if(B.t+=_,B.cs){let J=B.o.S.tl,lt=ms.at(J,B.t),Dt=Math.max(0,(ms.at(J,B.t+.05)-ms.at(J,B.t-.05))/.1),Lt=i.mdl.get(B.o.id).cu,Gt=Lt.o[Math.round(lt/Lt.d)%Lt.o.length],ee=Dt*Dt*.4/or,Pe=Gt.k[0]*ee*Gt.u[0]+(Gt.k[1]*ee+1)*Gt.u[1]+Gt.k[2]*ee*Gt.u[2];B.g=(B.g??1)+(Pe-(B.g??1))*Math.min(1,_*8),it-=_,it<0&&(it=.1,e("#mh").innerHTML=Math.round(Dt*Jr)+"<small>mph</small>",e("#gf").innerHTML=B.g.toFixed(1)+"<small>G</small>"),r.wind(Dt),qt-=_*Dt,Gt.f==="c"&&qt<0&&(qt=.34,r.clack()),Rt-=_,Gt.t[1]<-.55&&Dt>4.5&&Rt<0&&(Rt=1.6,r.scream())}B.t>B.dur+(B.cs?1.2:1)&&(B.t=0)}if(i.wk)gn(_);else if(!i.rd){let B=(Et.d||Et.ArrowRight?1:0)-(Et.a||Et.ArrowLeft?1:0)+p.inp.x,J=(Et.w||Et.ArrowUp?1:0)-(Et.s||Et.ArrowDown?1:0)-p.inp.y;if(B||J){i.goto9=null;let lt=i.dist*.75*_;i.tx+=(Math.cos(i.yaw)*B-Math.sin(i.yaw)*J)*lt,i.tz+=(-Math.sin(i.yaw)*B-Math.cos(i.yaw)*J)*lt,p.pad&&c&&c.r!==void 0&&(c.x=i.tx,c.z=i.tz,wt())}p.inp.rx&&(i.yaw-=p.inp.rx*_*1.8),p.inp.ry&&(i.pit=pn(i.pit+p.inp.ry*_,.25,1.45))}i.frame(_,P),Yt-=_,Yt<0&&(Yt=.5,Bt(),d?.id==="info"&&!a&&!d.sure&&Q(d.o))},Yt=0,Ie=_=>{if(o)return;l=requestAnimationFrame(Ie);let P=_-h;h=_,!(document.hidden||f)&&(P<120&&(x=x*.96+P*.04,x>30&&v<3&&_-p.t0>5e3&&(v++,p.t0=_,x=16,v>1&&(i.R.shadowMap.enabled=!1,i.s.traverse(B=>{if(B.material)for(let J of[].concat(B.material))J.needsUpdate=!0})),mt())),s.sim||(yt(Math.min(.1,P/1e3)),i.render()))};if(p.t0=performance.now(),p.ride9=_=>De(_),p.step=(_=1)=>{for(let P=0;P<_*30;P++)yt(1/30);i.render()},p.act=(_,P,B)=>O[_](P,B),p.tool=()=>c,p.pan=()=>d,p.pause=_=>{f=_?1:0,h=performance.now()},p.tap=(_,P)=>ht(_??i.W/2,P??i.H/2),p.back=()=>i.rd||i.wk?qe():c?.t==="lay"?d?.id==="card"?O.x():O.te():d?d.back?O.back():(D(),ft()):c?O.done():O.quit(),p.go=()=>{if(p.pad=1,!(i.rd||i.wk)){if(c?.t==="path"){let _=[Math.floor(i.tx),Math.floor(i.tz)],P=n.path(_[0],_[1],1);P===""?r.tick():P!==" "&&b(P,1);return}if(c?.t==="del")return tt(i.W/2,i.H/2);if(c&&c.r!==void 0)return ie();c||ht(i.W/2,i.H*(i.ofs?.4:.5))}},p.stop=()=>{if(!o){A(1),o=1,cancelAnimationFrame(l);for(let[_,P,B,J]of rt)_.removeEventListener(P,B,J);window.removeEventListener("resize",mt),r.mute(!0),i.end(),t.remove()}},!a&&s.away>5&&n.inc>0){let _=Math.min(480,s.away),P=Math.round(n.inc*.25*_);P>20&&(n.take(P),n.acc=0,setTimeout(()=>{o||(b(`Your park made ${Xe(P)} while you were away`),g=4,r.cash())},900))}for(let _=0;_<(s.save?40:0)*10;_++)n.step(.1);return n.ev=[],E=12,mt(),ft(),Bt(),wt(),s.help&&!a&&(Y(),s.onHelp?.()),i.frame(0,0),l=requestAnimationFrame(Ie),p}export{jn as DESIGN,Ni as GOALS,jr as K,ys as Park,zy as start,hl as starter};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
