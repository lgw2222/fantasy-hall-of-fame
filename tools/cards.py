"""Builds cards.json (career and season numbers for the card backs) and prices.json
(how each player's card has moved over the last 30 days). Runs once a day from .github/workflows/cards.yml.
Sources: nflverse, sportsdataverse (ESPN box scores), the NBA season file, MLB Stats API."""
import os,sys,urllib.request,datetime,statistics
D=os.environ.get('CARD_DB','/tmp/carddb');os.makedirs(D,exist_ok=True)
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
NOW=datetime.datetime.utcnow().date()
FY=NOW.year if NOW.month>=9 else NOW.year-1   # football season
BY=NOW.year+1 if NOW.month>=10 else NOW.year  # basketball season, named by its last year
G='https://github.com/'
def get(u,f,fresh=False):
    p=os.path.join(D,f)
    if fresh or not os.path.exists(p) or os.path.getsize(p)<1000:
        with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'hof-cards'}),timeout=180) as r:open(p,'wb').write(r.read())
    return p
for y in range(1999,FY+1):get(G+f'nflverse/nflverse-data/releases/download/stats_player/stats_player_reg_{y}.csv',f'nf{y}.csv',y==FY)
get(G+f'nflverse/nflverse-data/releases/download/stats_player/stats_player_week_{FY}.csv','nfw.csv',True)
for y in range(2018,BY+1):get(G+f'sportsdataverse/sportsdataverse-data/releases/download/espn_nba_player_boxscores/player_box_{y}.csv',f'nb{y}.csv',y==BY)
get('https://raw.githubusercontent.com/peasant98/TheNBACSV/master/nbaNew.csv','nba.csv')
os.chdir(D)
import csv,json,re,unicodedata,collections
nk=lambda n:re.sub(r'(jr|sr|ii|iii|iv|v)$','',re.sub(r"[^a-z ]",'',unicodedata.normalize('NFD',n).encode('ascii','ignore').decode().lower()).strip()).replace(' ','').strip()
def nk(n):
    n=re.sub(r"[^a-z ]",'',unicodedata.normalize('NFD',n).encode('ascii','ignore').decode().lower()).strip()
    n=re.sub(r' (jr|sr|ii|iii|iv|v)$','',n);return n.replace(' ','')
F=lambda x:float(x or 0)
c=lambda x:f'{int(round(x)):,}'
out={'fb':{},'bb':{}}
P=collections.defaultdict(dict)
for y in range(1999,FY+1):
    for r in csv.DictReader(open(f'nf{y}.csv')):P[r['player_id']][y]=r
def line(rs,pg):
    s=lambda k:sum(F(r.get(k)) for r in rs);g=s('games')
    if pg=='QB':
        a=[c(s('passing_yards'))+' pass yds',c(s('passing_tds'))+' TD',c(s('passing_interceptions'))+' INT']
        if s('rushing_yards')>=100:a.append(c(s('rushing_yards'))+' rush yds')
        k=s('passing_yards')
    elif pg=='RB':
        a=[c(s('rushing_yards'))+' rush yds',c(s('rushing_tds'))+' TD',c(s('receptions'))+' rec',c(s('receiving_yards'))+' rec yds'];k=s('rushing_yards')+s('receiving_yards')
    elif pg in('WR','TE'):
        a=[c(s('receptions'))+' rec',c(s('receiving_yards'))+' yds',c(s('receiving_tds'))+' TD'];k=s('receiving_yards')
    elif pg=='K' :
        a=[f"{c(s('fg_made'))} of {c(s('fg_att'))} FG",f"long {int(max(F(r.get('fg_long')) for r in rs))}",c(s('pat_made'))+' XP'];k=s('fg_made')
    else:
        t=s('def_tackles_solo')+s('def_tackles_with_assist')
        a=[c(t)+' tackles',(f"{s('def_sacks'):.1f}")+' sacks',c(s('def_interceptions'))+' INT',c(s('def_pass_defended'))+' PD'];k=t+s('def_sacks')*6+s('def_interceptions')*8
    return ', '.join([f'{c(g)} games']+a),k,g
best={}
for pid,Y in P.items():
    last=max(Y)
    if last<FY-1:continue
    r=Y[last];pos=r['position'];pg={'FB':'RB','HB':'RB'}.get(pos,pos)
    if pg in('P','LS','OL','T','G','C','OT','OG'):continue
    if pg not in('QB','RB','WR','TE','K'):pg='D'
    ln,k,g=line(list(Y.values()),pg)
    b=max(Y,key=lambda y:line([Y[y]],pg)[1])
    bl=line([Y[b]],pg)[0]
    cur=line([Y[last]],pg)[0]
    e=[f'{min(Y)}–{last}' if min(Y)!=last else str(last),r['recent_team'],ln,f'{last}: {cur}',f'{b}: {bl}' if b!=last else '']
    n=nk(r['player_display_name']);sc=g+(1000 if last==FY else 0)
    if n not in best or best[n]<sc:best[n]=sc;out['fb'][n]=e
NN=dict(zip('SF LA GB CHI LV CLE CAR PIT JAX DEN DAL HOU DET SEA TB NE LAC CIN BUF PHI NO BAL MIN KC NYJ ATL NYG MIA IND ARI WAS TEN'.split(),'49ers Rams Packers Bears Raiders Browns Panthers Steelers Jaguars Broncos Cowboys Texans Lions Seahawks Buccaneers Patriots Chargers Bengals Bills Eagles Saints Ravens Vikings Chiefs Jets Falcons Giants Dolphins Colts Cardinals Commanders Titans'.split()))
IX=collections.defaultdict(list)
for pid,Y in P.items():
    last=max(Y);r=Y[last]
    if last<FY-1 or r['position'] in('QB','RB','WR','TE','FB','K','P','LS','OL','T','G','C','OT'):continue
    nm=r['player_display_name'];key='#'+pid[-6:]
    ln,k,g=line(list(Y.values()),'D');b=max(Y,key=lambda y:line([Y[y]],'D')[1])
    IX[nm[0].lower()+nk(nm.split(' ',1)[-1])].append([nm,NN.get(r['recent_team'],r['recent_team']),f'{min(Y)}–{last}' if min(Y)!=last else str(last),ln,f'{last}: '+line([Y[last]],'D')[0],f'{b}: '+line([Y[b]],'D')[0] if b!=last else ''])
out['df']=IX
for e in out['fb'].values():e[1]=NN.get(e[1],e[1])
# basketball
TB=dict(zip('IND ATL MIA BKN ORL CHA DET NY CHI PHI GS MEM OKC MIL DAL SA MIN DEN UTAH LAC SAC POR CLE BOS WSH TOR NO PHX HOU LAL'.split(),'Pacers,Hawks,Heat,Nets,Magic,Hornets,Pistons,Knicks,Bulls,76ers,Warriors,Grizzlies,Thunder,Bucks,Mavericks,Spurs,Timberwolves,Nuggets,Jazz,Clippers,Kings,Trail Blazers,Cavaliers,Celtics,Wizards,Raptors,Pelicans,Suns,Rockets,Lakers'.split(',')));OKT=set(TB)
B=collections.defaultdict(lambda:collections.defaultdict(lambda:[0]*6+[collections.Counter(),'']))
for y in range(2018,BY+1):
    for r in csv.DictReader(open(f'nb{y}.csv')):
        if r['season_type']!='2' or r['did_not_play']=='true' or not r['minutes'] or F(r['minutes'])<=0:continue
        if r['team_abbreviation'] not in OKT:continue
        s=B[nk(r['athlete_display_name'])][y];s[0]+=1
        for i,k in enumerate(['points','rebounds','assists','steals','blocks']):s[i+1]+=F(r[k])
        s[6][r['team_abbreviation']]+=1
for r in csv.DictReader(open('nba.csv',encoding='latin1')):
    if not r['SeasonStart']or not r['PlayerName']:continue
    n=nk(r['PlayerName'].replace('*',''));y=int(r['SeasonStart'])
    if y<2003 or n not in B:continue
    if r['Tm']!='TOT' and y in B[n] and B[n][y][7]=='tot':continue
    s=[int(F(r['G']))]+[F(r[k]) for k in('PTS','TRB','AST','STL','BLK')]+[collections.Counter({r['Tm']:1}),'tot' if r['Tm']=='TOT' else '']
    B[n][y]=s
sy=lambda y:f'{y-1}-{str(y)[2:]}'
ln=lambda s:f'{s[0]:,} games, '+', '.join(f'{s[i]/max(1,s[0]):.1f} {k}' for i,k in((1,'pts'),(2,'reb'),(3,'ast'),(4,'stl'),(5,'blk')))
for n,Y in B.items():
    ys=sorted(Y)
    # a gap of 8 years or more means two different people
    for i in range(len(ys)-1,0,-1):
        if ys[i]-ys[i-1]>4:ys=ys[i:];break
    last=ys[-1]
    if last<BY-1:continue
    T=[sum(Y[y][i] for y in ys) for i in range(6)]
    el=[y for y in ys if Y[y][0]>=30] or ys
    b=max(el,key=lambda y:(Y[y][1]+Y[y][2]*.8+Y[y][3]*1.2)/Y[y][0])
    out['bb'][n]=[f'{ys[0]-1}–{last if last<BY else BY-1}',TB[Y[last][6].most_common(1)[0][0]],ln(T)+f', {int(T[1]):,} points',f'{sy(last)}: {ln(Y[last])}',f'{sy(b)}: {ln(Y[b])}' if b!=last else '']
AL={'bb':{'nicolasclaxton':'nicclaxton','alexandresarr':'alexsarr','ronholland':'ronaldholland','mohamedbamba':'mobamba','carltoncarrington':'bubcarrington','sviatoslavmykhailiuk':'svimykhailiuk'},'fb':{'chigoziemokonkwo':'chigokonkwo','joshuapalmer':'joshpalmer','andresborregales':'andyborregales','chrisbrazzell':'chrisbrazzell','nicksingleton':'nicholassingleton','drewogletree':'andrewogletree','djmontgomery':'davidmontgomery'}}
AL['fb'].pop('djmontgomery')
for s,m in AL.items():
    for a,b in m.items():
        if a not in out[s]:
            if b in out[s]:out[s][a]=out[s][b]

json.dump({'at':str(NOW),**out},open(OUT+'/cards.json','w'),ensure_ascii=False,separators=(',',':'))
print('cards',len(out['fb']),len(out['bb']),len(out['df']))

# ---- card prices: 100 is where a player's own usual level is. Hot streaks and better seasons push it up ----
days=[NOW-datetime.timedelta(d) for d in range(29,-1,-1)];PX={}
cl=lambda v,a,b:max(a,min(b,v))
def index(rec,prev,n,full):
    """rec: this season's games as (date, score), oldest first. prev: last season's average. n: how many games count as recent"""
    o=[]
    for d in days:
        g=[s for t,s in rec if t<=d]
        if len(g)<2:o.append(100);continue
        avg=sum(g)/len(g);base=prev if prev and prev>0 else avg;sure=min(1,len(g)/full)
        if base<=0 or avg<=0:o.append(100);continue
        last=g[-n:];form=cl(sum(last)/len(last)/avg-1,-.6,.6);yr=cl(avg/base-1,-.6,.8)
        o.append(round(100*cl(1+.55*form*min(1,len(g)/(n+2))+.5*yr*sure,.55,1.7)))
    return o
def fpts(r,pg):
    f=lambda k:F(r.get(k))
    if pg=='D':return f('def_tackles_solo')+f('def_tackles_with_assist')+f('def_sacks')*5+f('def_interceptions')*7+f('def_pass_defended')*2+f('def_fumbles_forced')*4+f('def_tds')*6+1
    if pg=='K':return f('fg_made')*3+f('pat_made')+1
    return f('fantasy_points_ppr')+1
off=('QB','RB','WR','TE','K');grp=lambda p:{'FB':'RB','HB':'RB'}.get(p,p)
k0=datetime.date(FY,9,1);k0+=datetime.timedelta((3-k0.weekday())%7+7)  # first Thursday after Labor Day
W=collections.defaultdict(list);inf={}
for r in csv.DictReader(open('nfw.csv')):
    if r['season_type']!='REG':continue
    pg=grp(r['position']);pg=pg if pg in off else 'D';w=int(r['week'])
    W[r['player_id']].append((k0+datetime.timedelta(7*(w-1)+4),fpts(r,pg)));inf[r['player_id']]=(r['player_display_name'],pg,r.get('team') or r.get('recent_team') or '')
seen={}
for pid,g in W.items():
    nm,pg,tm=inf[pid];g.sort();Y=P.get(pid,{});pr=Y.get(FY-1);prev=fpts(pr,pg)/max(1,F(pr['games'])) if pr and F(pr['games'])>=6 else 0
    x=index(g,prev,3,8);key='fb:'+(nk(nm) if pg!='D' else nm[0].lower()+nk(nm.split(' ',1)[-1])+'@'+NN.get(tm,tm))
    if key in seen and seen[key]>len(g):continue
    seen[key]=len(g);PX[key]=x
S=collections.defaultdict(list)
sc=lambda r:F(r['points'])+1.2*F(r['rebounds'])+1.5*F(r['assists'])+3*(F(r['steals'])+F(r['blocks']))-F(r['turnovers'])
for y in(BY-1,BY):
    for r in csv.DictReader(open(f'nb{y}.csv')):
        if r['season_type']!='2' or r['did_not_play']=='true' or F(r['minutes'])<=0 or r['team_abbreviation'] not in OKT:continue
        S[nk(r['athlete_display_name']),y].append((datetime.date.fromisoformat(r['game_date'][:10]),sc(r)))
for (n,y),g in list(S.items()):
    if y!=BY:continue
    g.sort();p=S.get((n,BY-1),[]);PX['bb:'+n]=index(g,sum(s for _,s in p)/len(p) if len(p)>=15 else 0,7,20)
for a,b in AL['bb'].items():
    if 'bb:'+b in PX:PX['bb:'+a]=PX['bb:'+b]
for a,b in AL['fb'].items():
    if 'fb:'+b in PX:PX['fb:'+a]=PX['fb:'+b]
# baseball: this season against the last one, plus the last 30 days while games are on
def mlb():
    A='https://statsapi.mlb.com/api/v1/stats?sportIds=1&playerPool=ALL&limit=3000&'
    j=lambda q:json.load(urllib.request.urlopen(A+q,timeout=90))['stats'][0]['splits']
    y=NOW.year if NOW.month>=5 else NOW.year-1;on=4<NOW.month<11
    for gr in('hitting','pitching'):
        val=(lambda s:F(s.get('ops','0').replace('-','') or 0)) if gr=='hitting' else (lambda s:1/(1.5+F(str(s.get('era','9')).replace('-','') or 9)))
        size=(lambda s:F(s.get('plateAppearances'))) if gr=='hitting' else (lambda s:F(s.get('inningsPitched'))*3)
        def tab(q):
            o={}
            for x in j(q):
                n=nk(x['player']['fullName'])
                if n not in o or size(x['stat'])>size(o[n]):o[n]=x['stat']
            return o
        a=tab(f'stats=season&group={gr}&season={y}');b=tab(f'stats=season&group={gr}&season={y-1}')
        c=tab(f'stats=byDateRange&group={gr}&season={y}&startDate={(NOW-datetime.timedelta(21)).strftime("%m/%d/%Y")}&endDate={NOW.strftime("%m/%d/%Y")}') if on else {}
        for n,s in a.items():
            if size(s)<60:continue
            v=val(s);x=1
            if n in b and size(b[n])>=60 and val(b[n])>0:x+=.6*cl(v/val(b[n])-1,-.5,.6)
            if n in c and size(c[n])>=25 and v>0:x+=.6*cl(val(c[n])/v-1,-.5,.5)
            t=round(100*cl(x,.55,1.7))
            if 'ba:'+n not in M or size(s)>M['ba:'+n][1]:M['ba:'+n]=(t,size(s))
M={}
old={}
try:old=json.load(open(OUT+'/prices.json'))
except Exception:pass
try:
    mlb()
    od=old.get('days',[]);op=old.get('p',{})
    for k,(t,_) in M.items():
        h=dict(zip(od,op.get(k,[])))
        x=[h.get(str(d)) for d in days];x[-1]=t
        f=next(v for v in x if v is not None)
        for i in range(30):
            if x[i] is None:x[i]=x[i-1] if i and x[i-1] is not None else f
        PX[k]=x
except Exception as e:
    print('mlb skipped',e)
    for k,v in old.get('p',{}).items():
        if k.startswith('ba:'):PX[k]=v
json.dump({'at':str(NOW),'days':[str(d) for d in days],'p':{k:v for k,v in PX.items() if min(v)!=100 or max(v)!=100}},open(OUT+'/prices.json','w'),separators=(',',':'))
print('prices',len(PX),{s:sum(k.startswith(s) for k in PX) for s in('fb:','bb:','ba:')})
for k in('fb:joshallen','fb:jamarrchase','fb:nbosa@49ers','bb:victorwembanyama','bb:lebronjames','bb:lukadoncic','bb:cooperflagg'):print(k,PX.get(k))
