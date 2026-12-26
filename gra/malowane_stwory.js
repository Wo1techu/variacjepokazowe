// Malowane stwory: cztery klatki na postać (spokój, ruch, atak, trafienie), obraz stoi przodem do kamery tak jak ludzie.
{
const O=window.STWORY||{},TX={},tex=n=>TX[n]||(TX[n]=(()=>{const t=new THREE.TextureLoader().load(O[n].src);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})());
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// H: wysokość w spokoju; co: ile sekund trwa klatka spokojna i ruch; lot: unosi się nad ziemią
const OP={topo:{H:1.35,co:[1.6,.5]},ragno:{H:1.75,co:[1.1,.35]},pipistrello:{H:1.9,co:[.16,.16],lot:1.15},serpente:{H:1.9,co:[1.2,.8]},lupo:{H:2.15,co:[1.8,.9]},scheletro:{H:2.75,co:[1.5,.8]},fantasma:{H:2.75,co:[1.1,1.1],lot:.35},orso:{H:3.35,co:[1.7,1.1]},drago:{H:4.7,co:[1.9,1.2]},
  ortisei:{H:4.5,co:[1.8,1.1],b:1},venezia:{H:3.9,co:[1.9,1.1],b:1},firenze:{H:4.2,co:[1.4,.9],b:1,lot:.12},vernazza:{H:4.2,co:[1.5,1.2],b:1},roma:{H:4.5,co:[1.8,1],b:1},napoli:{H:3.9,co:[1.7,.9],b:1},alberobello:{H:4.4,co:[1.6,1],b:1},diavolo:{H:4.4,co:[1.4,1.2],b:1,lot:.15},taormina:{H:5,co:[1.4,1.2],b:1,lot:.15}};
const zrob=(id,mats,skala)=>{const o=O[id],p=OP[id],root=new THREE.Group(),h=new THREE.Group(),K=o.k;
  const g=new THREE.PlaneGeometry(1,1).translate(0,.5,0),n=g.attributes.normal,uv=g.attributes.uv,U0=[...uv.array];for(let i=0;i<4;i++)n.setXYZ(i,0,.55,.83);
  const m=new THREE.MeshLambertMaterial({map:tex(id),emissive:0xffffff,emissiveIntensity:.34,emissiveMap:tex(id),transparent:true,alphaTest:.25,side:THREE.DoubleSide});m.onBeforeCompile=mats.plain.onBeforeCompile;m.customProgramCacheKey=mats.plain.customProgramCacheKey;
  const s=new THREE.Mesh(g,m);h.add(s);root.add(h);
  // cień na ziemi, w tę samą stronę co cienie ludzi i domów
  const g2=new THREE.PlaneGeometry(1,1),cp=g2.attributes.position,cu=g2.attributes.uv,cien=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({map:m.map,color:0,transparent:true,opacity:.36,depthWrite:false,side:THREE.DoubleSide}));cien.renderOrder=1;cien.frustumCulled=false;h.add(cien);root.scale.setScalar(skala);
  let kl=-1,stan='',czas=0,zegar=Math.random()*2,drz=false;const w=p.H/o.h*o.w,wy=p.H/o.h*o.H; // o.h: wysokość postaci w spokoju, o.w/o.H: komórka arkusza
  const klatka=k=>{if(k===kl)return;kl=k;for(let i=0;i<4;i++){uv.setX(i,(k+U0[i*2])/K);cu.setX(i,uv.getX(i))}uv.needsUpdate=cu.needsUpdate=true};klatka(0);
  return{root,body:h,wys:wy+(p.lot||0),szer:w,h:p.H*(p.b?1:1.05)+(p.lot||0),t:id.length*1.3,malowany:1,atak(){stan='a';czas=.75},traf(){stan='t';czas=.6},szykuj(v){drz=!!v},
    pose(dt){this.t+=dt;zegar+=dt;const swiat=root.parent&&root.parent.type!=='Scene',cam=swiat?Math.PI/4:0,r=root.rotation.y-cam,flip=Math.sin(r)>.02&&swiat?-1:1,st=swiat?1.167:1;
      if(czas>0){czas-=dt;if(czas<=0)stan=''}const c=p.co,q=zegar%(c[0]+c[1]);klatka(stan==='a'?2:stan==='t'?3:this.bieg?(zegar/.17|0)%2:drz||(!calm&&q>c[0])?1:0);
      const od=stan==='t'?Math.sin(Math.max(0,czas)/.6*Math.PI):0,ud=stan==='a'?Math.sin(Math.max(0,czas)/.75*Math.PI):0,dech=calm?0:Math.sin(this.t*2)*.012;
      s.scale.set(w*flip*(1-dech*.6+ud*.06),wy*st*(1+dech+ud*.03),1);s.position.set((swiat?(.5-o.x)*w*flip:0)+(od*.28-ud*.34)*flip+(drz&&!calm?Math.sin(this.t*46)*.045:0),(this.bieg&&!calm&&!p.lot?Math.abs(Math.sin(this.t*11))*.13:0)+(p.lot||0)*(1+(calm?0:Math.sin(this.t*2.1)*.13))-o.d/o.h*p.H*st,0);
      m.emissive.setRGB(1+od*1.6+(drz?.5+.5*Math.sin(this.t*9):0),1+od*.5,1+od*.5);
      const e=swiat?p.H*.045/.52:0;s.position.z=e;cien.visible=swiat;if(swiat){const cx=s.position.x,hw=w/2*flip,L=p.H*.42,z=-p.H*.3;cp.setXYZ(0,cx-hw+L,0,z);cp.setXYZ(1,cx+hw+L,0,z);cp.setXYZ(2,cx-hw,0,0);cp.setXYZ(3,cx+hw,0,0);cp.needsUpdate=true;cien.position.set(0,.05,e+o.d/o.h*p.H)}h.rotation.y=cam-root.rotation.y}}};
const beast=POSTACIE.beast,foe=POSTACIE.foe;
POSTACIE.beast=(id,mats)=>O[id]?zrob(id,mats,1):beast(id,mats);
POSTACIE.foe=(id,mats)=>O[id]?zrob(id,mats,1):foe(id,mats);
}
