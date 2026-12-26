// Wnętrza domów: sześć rodzajów izb, każdy dom ma własny układ sprzętów i kolorów. Rzeczy w środku klika się tak jak w mieście.
{
const {P,F,X,T,OAK,OAK2,PALE,flame,banner,torch,windowAt,rng}=SWIAT,{put,FLOOR,gap}=MIASTA,PI=Math.PI;
const pick=(R,a)=>a[R()*a.length|0],has=a=>a.filter(k=>F[k]);
const A=[-6,-5,3,4.5],B=[4,-5,9.5,1.5],DZ=[-2.9,-.5],WY=[-2.4,-.2];
const RODZAJE={
  osteria:{name:'L’osteria',pl:'Gospoda',intro:'Przy stole grają w scopę. Dosiądź się albo porozmawiaj.',who:['La locandiera','karczmarka','karczmarka']},
  casa:{name:'La casa',pl:'Dom mieszkalny',intro:'Odpocznij przy piecu albo usiądź do krosna z przymiotnikami.',who:['La contadina','gospodyni','mieszcz']},
  forno:{name:'Il forno',pl:'Piekarnia',intro:'Pachnie chlebem. Ciepły bochenek doda Ci serca przed walką.',who:['Il fornaio','piekarz','piekarz']},
  bottega:{name:'La bottega',pl:'Warsztat',intro:'Na kowadle wykujesz formy czasowników i naostrzysz miecz.',who:['Il fabbro','kowal','kowal']},
  biblioteca:{name:'La biblioteca',pl:'Izba z książkami',intro:'Na półce stoją książki do czytania, a na stołach księga miasta i rękopis bez przyimków.',who:['Il mercante','kupiec','kupiec']},
  stalla:{name:'La stalla',pl:'Stajnia',intro:'Pachnie sianem. Porozmawiaj ze stajennym, a wypożyczysz konia.',who:['Berto lo stalliere','stajenny','drwal']},
  cantina:{name:'La cantina',pl:'Piwnica',intro:'Wisi tu łańcuch ze słów, a w kącie coś szeleści.'}};
const KOLEJ=['osteria','casa','forno','bottega','casa','cantina','biblioteca','casa'];
const izby={
  osteria(S,R,k){
    put(S,-2.2,-4.4,0,2.6,1.2,g=>X.hearth(g,2.9));put(S,-5.2,-2.4,PI/2,3,.95,g=>X.board(g,3,has(['bicchiere','bottiglia','brocca','tazza','piatto']),{c:OAK2}));X.shelfWall(S.B.at(-5.95,0,-2.4,PI/2),has(['bottiglia','brocca','bicchiere','tazza']));put(S,-5.2,-4.5,0,1.1,.9,X.keg);
    for(const[x,z,q]of[[-4,2.4,['pane','formaggio','bicchiere']],[1.2,1.6,['zuppa','cucchiaio','bottiglia']]]){put(S,x,z,0,2,.95,g=>X.board(g,2,has(q)));for(const s of[-1,1]){X.bench(S.g(x,z+s*.95));S.block(x,z+s*.95,1.6,.35)}}
    X.rug(S.g(-1.4,-1.5,0,1,.02),3.4,2.2,...k);X.dog(S.g(-.6,-2.9,.7),'#c9a27a');X.picture(S.B.at(.9,1.5,-4.92),R()*3|0);torch(S.B.at(-4.2,0,-4.98),0,1.6,.02);
    put(S,6.4,-4.4,0,2.4,1.1,X.stove);put(S,8.8,-3.9,0,1,1,X.barrel);put(S,8.8,-2.6,0,1,1,X.barrel);X.sack(S.g(5,-4.2),2);S.solid(5,-4.2,.4);put(S,7.6,.4,0,2.4,.95,g=>X.board(g,2.4,has(['carota','cipolla','coltello','salsiccia','padella']),{c:OAK2}))},
  casa(S,R,k){const l=R()<.5;
    put(S,-4.4,-4.4,0,2.4,1.1,X.stove);X.shelfWall(S.B.at(-1.9,0,-4.95),has(l?['latte','burro','tazza','piatto']:['aglio','cipolla','brocca','tazza']));put(S,-1.9,-4.5,0,1.9,.9,g=>X.board(g,1.9,has(l?['pane','coltello','burro']:['uovo','padella','latte']),{c:OAK2}));
    put(S,-3.6,.6,0,2.3,.95,g=>X.board(g,2.3,has(l?['zuppa','cucchiaio','pane','bicchiere']:['torta','piatto','forchetta','brocca'])));for(const s of[-1,1]){X.bench(S.g(-3.6,.6+s*.95));S.block(-3.6,.6+s*.95,1.6,.35)}
    X.rug(S.g(1.1,1.9,0,1,.02),3,2.4,...k);put(S,2.1,3.2,-PI/2,1,1,g=>X.armchair(g,k[2]));put(S,1.6,-4.6,0,.7,.5,X.clock);windowAt(S.B.at(-5.98,1.3,-1.6,PI/2),{trim:'#d9ccb4',lit:0,flowers:0,ww:.8,wh:.95});X.picture(S.B.at(-5.93,1.5,1.4,PI/2),R()*3|0);X.cat(S.g(.6,1.4,.6),pick(R,['#efe9dd','#c98a4a','#4a4448']));X.broom(S.g(-5.5,3.6));X.pot(S.g(-5.4,2.5),'#d8324a');S.solid(-5.4,2.5,.4);
    put(S,6.2,-3.6,0,1.9,2.6,g=>X.bed(g,k[0]));put(S,8.6,-4.5,0,1.7,.8,X.wardrobe);X.lamp(S.g(4.7,-4.4));S.solid(4.7,-4.4,.3);X.rug(S.g(7.2,-.6,0,1,.02),2.8,1.8,k[2],k[1],k[0]);put(S,9,-.9,-PI/2,1.4,.8,X.chest);put(S,5.2,.9,0,1,.5,X.mirror);torch(S.B.at(2.4,0,-4.98),0,1.6,.02)},
  forno(S,R,k){
    put(S,-4.4,-4.4,0,2.4,1.1,X.stove);put(S,-1.4,-4.4,0,2.4,1.1,X.stove);X.shelfWall(S.B.at(-5.95,0,-1.6,PI/2),has(['pane','torta','pane','burro']));put(S,-5.2,-1.6,PI/2,2.4,.95,g=>X.board(g,2.4,has(['pane','burro','latte']),{c:OAK2}));
    put(S,-2,.8,0,3.2,1,g=>X.board(g,3.2,has(['pane','torta','uovo','burro','coltello'])));X.basket(S.g(.9,-.2),'pane');S.solid(.9,-.2,.4);X.sack(S.g(1.6,-4.3),2);S.solid(1.6,-4.3,.5);X.sack(S.g(-5.2,3.4),2);S.solid(-5.2,3.4,.5);X.broom(S.g(2.4,-4.6));X.cat(S.g(1.8,2.6,-.5),'#c98a4a');X.basket(S.g(-5.3,1.6),'uovo');S.solid(-5.3,1.6,.4);torch(S.B.at(.4,0,-4.98),0,1.6,.02);
    put(S,5.6,-4,0,1.6,1.1,g=>X.logs(g));put(S,8.7,-4.2,0,1,1,X.barrel);X.sack(S.g(7.4,-4.3),2);S.solid(7.4,-4.3,.5);put(S,7.6,-.2,0,2.4,.95,g=>X.board(g,2.4,has(['mela','limone','torta']),{c:OAK2}));X.bucket(S.g(5,.8));S.solid(5,.8,.35);put(S,9,-2.2,-PI/2,.9,.8,X.crate)},
  bottega(S,R,k){
    put(S,-4,-4,0,3.4,1.9,X.forge);put(S,.4,-4.4,0,3,1,g=>X.board(g,3,has(['sega','chiodo','pinza','pennello']),{c:OAK2,s:1.3}));X.ladder(S.g(-5.7,-1.4,PI/2),2.4);X.logs(S.g(-5,3.4));S.block(-5,3.4,1.3,1);X.axe(S.g(-3.2,3.3));S.solid(-3.2,3.3,.4);put(S,-2.6,.4,0,2.2,.95,g=>X.board(g,2.2,has(['chiodo','pinza','candela'])));put(S,1.8,2.6,0,1.2,.8,X.dummy);put(S,-5.3,.8,PI/2,1.5,.7,X.bench);torch(S.B.at(-1.5,0,-4.98),0,1.6,.02);
    put(S,6,-4.6,0,2.2,.7,X.rack);put(S,8.7,-4,0,.9,.8,X.crate);put(S,8.8,-2.7,0,1,1,X.barrel);put(S,7.8,.2,0,1.2,1,X.painting);put(S,5,.7,0,1.2,1,X.sword);X.bucket(S.g(4.7,-4.3));S.solid(4.7,-4.3,.35)},
  biblioteca(S,R,k){
    for(const x of[-5,-3,2])put(S,x,-4.7,0,2,.6,X.shelf);put(S,-.5,-4.5,0,2.4,1,g=>X.hearth(g,2.9));X.rug(S.g(-1.4,-.4,0,1,.02),5,3.6,...k);put(S,-1.4,-.4,0,2.6,.95,g=>X.board(g,2.6,has(['libro','candela','libro','tazza'])));put(S,-3.7,1.6,PI/2-.4,1,1,g=>X.armchair(g,k[0]));put(S,1.6,1.8,-PI/2,1,1,g=>X.armchair(g,k[2]));put(S,-5.6,.2,PI/2,.7,.5,X.clock);X.picture(S.B.at(-5.93,1.5,-2,PI/2),1);X.lamp(S.g(-5.3,3.6));S.solid(-5.3,3.6,.3);X.cat(S.g(.4,.9,.8),'#4a4448');
    put(S,5.4,-4.7,0,2,.6,X.shelf);put(S,8.4,-4.5,0,1.7,.9,g=>X.board(g,1.7,has(['libro','candela'])));X.picture(S.B.at(7.2,1.6,-4.92),0);X.lectern(S.g(7.6,-1.8));S.block(7.6,-1.8,1,.8);put(S,5,.8,0,1.2,.8,X.hourglass);put(S,9,-.2,-PI/2,1.4,.8,X.chest)},
  stalla(S,R,k){
    for(const[x,c,s]of[[-4.6,'#4a3226',.95],[-1.6,'#e9e3d6',1],[1.5,'#8a5a34',.95]]){X.horse(S.g(x,-3.3,.12),c,s);S.block(x,-3.3,1.1,2)}
    for(const x of[-3.1,0])put(S,x,-3.6,PI/2,2.4,.3,g=>X.fence(g,2.4));X.trough(S.g(-4.6,-1.5));S.block(-4.6,-1.5,1.6,.7);X.hay(S.g(-5.2,1.4));S.solid(-5.2,1.4,.8);X.hay(S.g(-5,3.2,.6));S.solid(-5,3.2,.8);X.bucket(S.g(2.6,-1.3));S.solid(2.6,-1.3,.35);X.broom(S.g(2.4,-4.6));X.basket(S.g(1.7,2.9),'mela');S.solid(1.7,2.9,.4);X.cat(S.g(.6,3.1,.6),'#c98a4a');torch(S.B.at(-3.1,0,-4.98),0,1.6,.02);torch(S.B.at(2.4,0,-4.98),0,1.6,.02);
    X.hay(S.g(5.2,-3.9));S.solid(5.2,-3.9,.8);X.hay(S.g(6.8,-4,.5));S.solid(6.8,-4,.8);put(S,8.7,-4.2,0,1,1,X.barrel);X.sack(S.g(8.8,-2.4),2);S.solid(8.8,-2.4,.5);X.ladder(S.g(9,-.6,-PI/2),2.2);X.basket(S.g(5.2,.8),'carota');S.solid(5.2,.8,.4);put(S,7.4,.4,0,2,.95,g=>X.board(g,2,has(['mela','carota','candela']),{c:OAK2}));X.dog(S.g(6.8,-1.6,.5),'#c9a27a')},
  cantina(S,R,k){
    for(const x of[-5,-3.6,-2.2])put(S,x,-4.4,0,1.1,1,X.keg);put(S,-.4,-4.4,0,1,1,X.barrel);put(S,.8,-4.3,0,1,1,X.barrel);put(S,-5.3,-2.4,PI/2,.9,.8,X.crate);put(S,-5.3,-1.2,PI/2,.9,.8,X.crate);X.sack(S.g(-5.2,.6),2);S.solid(-5.2,.6,.5);put(S,-3,1.4,0,2.2,.95,g=>X.board(g,2.2,has(['formaggio','prosciutto','bottiglia','candela'])));X.web(S.g(-5.9,3.2,PI/2).sub(0,1.7,.1));put(S,1.9,2.8,0,1.4,.9,X.chest);X.lantern(S.g(-5.3,3.8));S.solid(-5.3,3.8,.3);torch(S.B.at(-1.3,0,-4.98),0,1.6,.02);torch(S.B.at(1.9,0,-4.98),0,1.6,.02);
    put(S,5,-4.3,0,1,1,X.barrel);X.sack(S.g(6.4,-4.2),2);S.solid(6.4,-4.2,.5);put(S,8.8,-4.2,0,1,1,X.barrel);X.ladder(S.g(9,-2,-PI/2),2.2);X.basket(S.g(5,.7),'patata');S.solid(5,.7,.4);X.basket(S.g(6.2,.8),'mela');S.solid(6.2,.8,.4);X.mushrooms(S.g(8.7,.7));torch(S.B.at(7.6,0,-4.98),0,1.6,.02)}};
MIASTA.M.dom={
  bg:'#0d0a0c',place:1,paint:1,night:1,sun:['#ffe2b8',.75,[-.25,1,.5]],hemi:['#ffe6c4','#5a4634',.62],hero:['#ffcf8a',1.1,13],exp:1.3,detail:'dirt',pave:'slab',road:[116,112,98],lit:1,roads:[],plazas:[],bridges:[],npc:[],finds:[],beasts:[],cele:[],ludzie:[],bezPortalu:1,
  rooms:[A,B,[3,DZ[0],4,DZ[1]],[WY[0],4.5,WY[1],6.4]],spawn:[-1.3,3.2],wyjscie:[-1.3,5.4],
  wolne(x,z){return MIASTA.wolne(this,x,z,.3,.3)},
  h(x,z){const d=gap(this,x,z);return d<.05?0:-Math.min(5,(d-.05)*9)},
  tint:()=>[13,10,11],
  // d = {t miasto, i numer domu, k rodzaj, x, z powrót przed drzwi}
  ustaw(d){const r=RODZAJE[d?.k]?d.k:'casa',w=RODZAJE[r];this.k=r;this.nr=d?.i||0;this.skad=d?.t||'';this.ludzie=w.who?[{it:w.who[0],pl:w.who[1],obraz:w.who[2],i:'_'+this.skad+this.nr,p:r==='osteria'?[-3.9,-1.7]:r==='stalla'?[-1,-.7]:r==='forno'?[-2,-.6]:r==='bottega'?[-1.2,-1.9]:r==='biblioteca'?[-3.9,-1.9]:[-.6,-2.6]}]:[];this.cele=r==='osteria'?[{gracz:'carmela',name:'Zia Carmela',p:[.4,.3]},{gracz:'sandro',name:'Sandro',p:[2,.2]},{gracz:'gigi',name:'Gigi',p:[1.2,3.4]}]:r==='bottega'?[{cel:'kuznia',name:'L’incudine',p:[-3.9,-1.9]}]:r==='cantina'?[{cel:'lancuch',name:'La catena',p:[-.2,-2.3]}]:r==='forno'?[{cel:'chleb',name:'Il pane caldo',p:[-3.2,1.7]}]:r==='biblioteca'?[{cel:'ksiega',name:'Il libro della città',p:[-1.4,.6]},{cel:'most',name:'Il manoscritto',p:[1.7,-1.6]},{cel:'ksiazki',name:'Lo scaffale dei libri',p:[-3.6,-3.6]}]:r==='casa'?[{cel:'piec',name:'Il fuoco',p:[-4.4,-3.2]},{cel:'krosno',name:'Il telaio',p:[1.1,.4]}]:[];this.beasts=r==='cantina'?[[this.nr%2?'ragno':'topo',7.2,-1.6]]:[];this.bi='_'+this.skad+this.nr},
  build(S){const R=rng(this.nr*77+this.skad.length*13+(this.skad.charCodeAt(0)||1)+5),stone=this.k==='cantina',W='#9c958a',tynk=stone?0:pick(R,['#e6d6b4','#dcc7a0','#d9cdb8','#cfd2bc','#e0c0a0']),k=pick(R,[['#8c2f39','#d9b25a','#2f3f6a'],['#2f4a6a','#e0c98a','#7a2a3a'],['#3f5f3a','#d9b25a','#8c4a2f'],['#5a2d6a','#e0c98a','#2f5a5a']]);
    const pd=stone||this.k==='bottega'||this.k==='stalla';FLOOR(S,A,pd?'#8f887c':pick(R,['#a8794c','#98694a','#8f6a48']),pd);FLOOR(S,B,pd||this.k!=='casa'&&this.k!=='biblioteca'?'#8a8276':'#8f6248',pd||this.k!=='casa'&&this.k!=='biblioteca');FLOOR(S,[3,DZ[0],4,DZ[1]],'#7a5236');FLOOR(S,[WY[0],4.5,WY[1],6.4],'#a39a8c',1);
    const mur=(v,c,a,b,h,doors=[])=>{const q=[a,...doors.flat(),b];for(let i=0;i<q.length;i+=2){const l=q[i+1]-q[i];if(l<=0)continue;const m=(q[i]+q[i+1])/2,g=S.B.at(v?c:m,0,v?m:c,v?PI/2:0);g.tag('muro',g=>{g.box('rubble',W,0,-1.2,0,l,h+1.2,1);
        if(h>2){if(tynk)g.box('plaster',tynk,0,.75,.47,l,h-.75,.1);const n=Math.max(1,Math.round(l/2.2));g.box('wood',OAK,0,.68,.52,l,.14,.08);g.box('wood',OAK,0,h-.16,.52,l,.18,.12);for(let j=0;j<=n;j++)g.box('wood',OAK,-l/2+.1+j*(l-.2)/n,stone?0:.68,.52,.17,h-(stone?0:.68),.1);g.box('stone','#aaa294',0,h,0,l+.02,.14,1.08)}
        else{g.box('wood','#7a5236',0,h,0,l+.06,.14,1.1);for(const s of[-1,1])g.box('wood','#6b4630',s*(l/2-.08),-.1,.5,.2,h+.12,.16)}});S.block(v?c:m,v?m:c,v?1:l,v?l:1)}};
    mur(0,-5.5,-7,10.5,3.1);mur(1,-6.5,-5,5,3.1);mur(1,3.5,-5,4.5,1.05,[DZ]);mur(0,5,-6,4,.5,[WY]);mur(1,10,-5,2.5,.5);mur(0,2,4,10,.5);
    // próg z latarenkami i wycieraczką
    for(const x of[WY[0]-.15,WY[1]+.15]){const g=S.B.at(x,0,5.6);g.box('wood',OAK,0,-.6,0,.2,1.7,.2);g.box('wood',OAK2,0,1.1,0,.3,.1,.3);g.cyl('glow','#ffcf7a',0,1.2,0,.18,.24,{s:8,t:.7});g.B.lamps.push(new THREE.Vector3(x,1.6,5.6));S.solid(x,5.6,.15)}
    const m=S.g(-1.3,5.6);m.tag('tappeto',g=>{g.box('cloth','#8a6a3a',0,.03,0,1.5,.03,.9);g.box('cloth','#5a3f24',0,.045,0,1.25,.02,.66)});
    izby[this.k](S,R,k)}
};
Object.assign(MIASTA,{RODZAJE,KOLEJ});
}
