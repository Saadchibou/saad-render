// Follower City ep.4 — 100 -> 178 (78 new residents 101-178).
// Houses in 3 concentric RINGS around the fountain (not rows), facades facing centre.
// Then cooperation: planting trees, building a big football stadium (just started),
// building a mall (girls' makeup/clothes shops). City grows little by little.
// STYLE-LOCK ep2 v6: Enzo voice, music -16.5dB / SFX -17.7dB, names only above houses,
// one continuous camera, ~10 houses per frame, 1080x1920 30fps, houses grounded y=0.
import { M, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
export const FPS = 30, TOTAL = 1800, DECK = 0; // 80s
export const SHOTS = [{ id: 'one', a: 0, b: 1799 }];
export const shotAt = (f) => SHOTS[0];
const smooth = M.smooth;
export const PLAZA = [0, 0];
const houseDefs = [
  [101, "@adam.v2.2029", '#3a9ad8', 0, null],
  [102, "@raouf_nm112", '#e86a2a', 1, null],
  [103, "@v1__abdo___22", '#3f9a4a', 2, "teacher"],
  [104, "@khawla91324", '#e86a92', 0, null],
  [105, "@swi.__.nti.__.za", '#12808a', 1, null],
  [106, "@aya202715", '#f2b230', 2, null],
  [107, "@_1_ilyas", '#9a6fe0', 0, null],
  [108, "@mla12345y", '#35c2a0', 1, null],
  [109, "@mtzl__vv", '#5b7fd0', 2, null],
  [110, "@its_meee_sa3d", '#e85a4a', 0, null],
  [111, "@hosni2865", '#2ea88a', 1, null],
  [112, "@ka_wt_ar114", '#5cb8e8', 2, null],
  [113, "@marwa_ouanaya14", '#d94f7a', 0, null],
  [114, "@yasmina_d2014", '#e8a13a', 1, null],
  [115, "@imrane_bachar__", '#7ac74f', 2, null],
  [116, "@mo__mmed_farss", '#4a6fd0', 0, null],
  [117, "@mohamad241952", '#3a9ad8', 1, null],
  [118, "@nada._.lgr", '#e86a2a', 2, null],
  [119, "@frdaous_14", '#3f9a4a', 0, null],
  [120, "@nada532816", '#e86a92', 1, null],
  [121, "@sydrh412", '#12808a', 2, null],
  [122, "@toxico__o_", '#f2b230', 0, "mechanic"],
  [123, "@maysam_aborideh", '#9a6fe0', 1, null],
  [124, "@fati.malaabadla10", '#35c2a0', 2, null],
  [125, "@3skari.2008", '#5b7fd0', 0, null],
  [126, "@fatiharachid31", '#e85a4a', 1, null],
  [127, "@angelicspirit2027", '#2ea88a', 2, "restaurant"],
  [128, "@bennani____007", '#5cb8e8', 0, null],
  [129, "@doooooojaaa", '#d94f7a', 1, null],
  [130, "@ayoubb_bnn", '#e8a13a', 2, null],
  [131, "@smaail12372", '#7ac74f', 0, null],
  [132, "@fatima_zahra20131", '#4a6fd0', 1, null],
  [133, "@diniz_aaaaa", '#3a9ad8', 2, null],
  [134, "@____v1______x_________", '#e86a2a', 0, null],
  [135, "@mawhiba_madfona", '#3f9a4a', 1, null],
  [136, "@imrmarzak2014", '#e86a92', 2, null],
  [137, "@chochita_chams", '#12808a', 0, null],
  [138, "@za.yd1070", '#f2b230', 1, null],
  [139, "@coatwin__59", '#9a6fe0', 2, null],
  [140, "@mal_ika201116", '#35c2a0', 0, null],
  [141, "@siha_mvvvv", '#5b7fd0', 1, null],
  [142, "@abdo__vinome_15", '#e85a4a', 2, null],
  [143, "@omaima_ossad", '#2ea88a', 0, null],
  [144, "@nouhailabenjadd", '#5cb8e8', 1, null],
  [145, "@ranibelle___ranibelle", '#d94f7a', 2, null],
  [146, "@azerty88361", '#e8a13a', 0, null],
  [147, "@houriya_7070", '#7ac74f', 1, null],
  [148, "@hafsa__________2", '#4a6fd0', 2, null],
  [149, "@ismahan__princesse", '#3a9ad8', 0, null],
  [150, "@maryamblbaroudi", '#e86a2a', 1, null],
  [151, "@nissrin_elh_", '#3f9a4a', 2, null],
  [152, "@hmzbyh64", '#e86a92', 0, null],
  [153, "@its._.zakaria20", '#12808a', 1, null],
  [154, "@zakaryaachuor", '#f2b230', 2, null],
  [155, "@jal.5_dn", '#9a6fe0', 0, null],
  [156, "@zafix_10k", '#35c2a0', 1, null],
  [157, "@brahim_patissre", '#5b7fd0', 2, null],
  [158, "@faris_kasset0.4", '#e85a4a', 0, null],
  [159, "@wissal18049", '#2ea88a', 1, null],
  [160, "@its_me_zwiwna16", '#5cb8e8', 2, null],
  [161, "@hatim_2_9_2_3", '#d94f7a', 0, null],
  [162, "@ra._.ya._.n._.uh", '#e8a13a', 1, null],
  [163, "@adam_el_bouzaidi", '#7ac74f', 2, null],
  [164, "@bobo.50follow", '#4a6fd0', 0, null],
  [165, "@j_o_k_i_r_x_7637", '#3a9ad8', 1, null],
  [166, "@ghafouuur__09", '#e86a2a', 2, null],
  [167, "@yassni__16", '#3f9a4a', 0, null],
  [168, "@houdalila3", '#e86a92', 1, "cook"],
  [169, "@mostaphakarim6", '#12808a', 2, null],
  [170, "@mrakchiiabb", '#f2b230', 0, null],
  [171, "@its__yahya.11", '#9a6fe0', 1, null],
  [172, "@obsmahdi", '#35c2a0', 2, null],
  [173, "@gangoan2024", '#5b7fd0', 0, null],
  [174, "@lm3sab___11111", '#e85a4a', 1, null],
  [175, "@allllll9irch__v2", '#2ea88a', 2, null],
  [176, "@no____revex", '#5cb8e8', 0, null],
  [177, "@dimaalla6", '#d94f7a', 1, null],
  [178, "@_firdaus_1234_", '#e8a13a', 2, null],];
// rings: 101-126 R34, 127-152 R53, 153-178 R72 (26 each, full circle)
export const RINGS = [[101,126,34],[127,152,53],[153,178,72]];
const ringOf = (n) => RINGS.findIndex(([a,b]) => n>=a && n<=b);
export const CITY = {
  houses: houseDefs.map(([n, name, color, roof, role], i) => {
    const k = ringOf(n), R = RINGS[k][2], idx = n - RINGS[k][0];
    const a = (idx / 26) * Math.PI * 2 + k * 0.12; // slight stagger between rings
    const x = Math.cos(a) * R, z = Math.sin(a) * R;
    const rot = Math.atan2(-x, -z); // facade (+z local) faces the fountain
    return { i, n, x, z, y: 0, rot, name, color, roof, back: false, founder: false, role, ring: k, ang: a, R,
      w: role ? 7.2 : 5.6, d: 4.6, h: role ? 7.4 : 6.2 + (i % 3) * 0.6 };
  }),
  stalls: [0,1,2,3,4,5].map((i) => { const a = i/6*Math.PI*2+0.5;
    return { i, x: Math.cos(a)*13.5, z: Math.sin(a)*13.5, rot: Math.atan2(-Math.cos(a), -Math.sin(a)),
      awn: [['#c23b2e','#f4e3c2'],['#12808a','#f4e3c2'],['#e8a13a','#fff3d6'],['#3f9a4a','#f4e3c2'],['#7a4fd0','#f4e3c2'],['#d94f7a','#fff3d6']][i] }; }),
  lamps: Array.from({length:12},(_,i)=>{ const a=i/12*Math.PI*2; return [Math.cos(a)*17, Math.sin(a)*17]; }),
  palms: Array.from({length:8},(_,i)=>{ const a=i/8*Math.PI*2+0.4; return [Math.cos(a)*11, Math.sin(a)*11]; }),
};
// landmarks outside ring 3, south side (camera finale sees them with the city)
export const STADIUM = { x: -52, z: 108, rot: 0.35 };
export const MALL = { x: 54, z: 104, rot: -0.35 };
// saplings planted along the ring streets (between houses, inside each ring)
export const TREES = [];
for (const [a,b,R] of RINGS) for (let i=0;i<26;i+=2){ const ang=(i+0.5)/26*Math.PI*2 + ringOf(a)*0.12;
  TREES.push({ x: Math.cos(ang)*(R-7.5), z: Math.sin(ang)*(R-7.5), s: 0.8+((i*7)%5)*0.12 }); }
export const doorPos = (h, out = 1.15) => [h.x + Math.sin(h.rot)*(h.d/2+out), h.z + Math.cos(h.rot)*(h.d/2+out)];

// timeline 60s: intro 0-119, ring tours 120-1244 (375f each), build 1245-1649, finale 1650-1799
export const RING_A = 120, RING_LEN = 375, BUILD_A = 1245, FIN_A = 1650;
const HOUSE_ON = CITY.houses.map((h) => RING_A + h.ring*RING_LEN + ((h.n - RINGS[h.ring][0]) / 26) * RING_LEN * 0.92);
export const houseOn = (i) => HOUSE_ON[i];

const WHO = ['hero','sara','yassine','omar','lina','nour','karim','salma','adam','rami','dounia','bilal','ines','civA','civB','civC','workA','workB'];
export const RESIDENTS = CITY.houses
  .filter((h) => h.i % 2 === 0 || h.role)
  .map((h, k) => ({ who: WHO[k % WHO.length], house: h.i, appear: Math.max(5, HOUSE_ON[h.i] + 6), seed: 3 + k }));

const PRESETS = {
  arrival: { az: 118, el: 34, sky: '#c4d6f2', ground: '#9a8262', hemi: 1.12, sun: '#ffe9c4', sunI: 2.45, fog: '#e2d4b4', fogNear: 80, fogFar: 900,
    skyTop: '#4a90d8', skyHor: '#f0dcb0', sat: 0.95, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.2, shadowExt: 42 },
  day: { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.18, sun: '#fff1dc', sunI: 2.55, fog: '#cadcf0', fogNear: 90, fogFar: 1100,
    skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.12, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.18, shadowExt: 44 },
  golden: { az: 62, el: 20, sky: '#b8a8d8', ground: '#8a6a4c', hemi: 1.05, sun: '#ffc27e', sunI: 2.7, fog: '#f0c49a', fogNear: 80, fogFar: 950,
    skyTop: '#5a7ac8', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.003, sat: 1.16, gain: '#fff4e4', waterDeep: '#2e5a86', waterShal: '#6ab0c8', glint: '#ffe2a8', vig: 0.22, shadowExt: 44 },
};
export const LIGHTS = PRESETS;
const LKEYS = [[0,'arrival'],[400,'day'],[1450,'day'],[1680,'golden'],[1799,'golden']];
const hexLerp = (a,b,t) => { const pa=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)), pb=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));
  return '#'+pa.map((v,i)=>Math.round(lerp(v,pb[i],t)).toString(16).padStart(2,'0')).join(''); };
export const lightFor = (S, f) => {
  let a=LKEYS[0], b=LKEYS[LKEYS.length-1];
  for (let i=0;i<LKEYS.length-1;i++) if (f>=LKEYS[i][0] && f<=LKEYS[i+1][0]) { a=LKEYS[i]; b=LKEYS[i+1]; break; }
  const t=smooth(ramp(f,a[0],b[0])), A=PRESETS[a[1]], B=PRESETS[b[1]], L={};
  for (const k of Object.keys(B)) L[k]=typeof B[k]==='number'?lerp(A[k]??B[k],B[k],t):(String(B[k]).startsWith('#')?hexLerp(A[k]||B[k],B[k],t):B[k]);
  return L;
};

// ---------- camera: one continuous move ----------
// Ring tour: camera flies inside the ring, looking diagonally outward along the arc
// so ~10 facades + signs recede in frame together (never house-by-house).
const ringCam = (k, t) => {
  const R = RINGS[k][2], a = k*0.12 + smooth(t) * Math.PI * 2 * 0.92;
  const cr = Math.max(7, R - 29);
  return { pos: [Math.cos(a)*cr, 25 + Math.sin(t*Math.PI)*3, Math.sin(a)*cr],
           look: [Math.cos(a+0.48)*R, 2.6, Math.sin(a+0.48)*R], fov: 62 };
};
const buildCam = (t) => { // trees -> stadium -> mall, one sweep south
  const keys = [
    { pos: [Math.cos(2.2)*20, 11, Math.sin(2.2)*20+8], look: [Math.cos(2.75)*42, 1.5, Math.sin(2.75)*42], fov: 58 },
    { pos: [STADIUM.x+6, 24, STADIUM.z-58], look: [STADIUM.x, 4, STADIUM.z], fov: 58 },
    { pos: [MALL.x-18, 20, MALL.z-64], look: [MALL.x+2, 6, MALL.z], fov: 58 },
  ];
  const seg = Math.min(1.999, t*2), i = Math.floor(seg), u = smooth(seg-i), A=keys[i], B=keys[i+1];
  return { pos: A.pos.map((v,j)=>lerp(v,B.pos[j],u)), look: A.look.map((v,j)=>lerp(v,B.look[j],u)), fov: 58 };
};
export const camAt = (f) => {
  let c;
  if (f < RING_A) { const t=smooth(f/RING_A), end=ringCam(0,0);
    c = { pos:[lerp(0,end.pos[0],t), lerp(9,end.pos[1],t), lerp(30,end.pos[2],t)],
          look:[lerp(0,end.look[0],t), lerp(2.6,end.look[1],t), lerp(0,end.look[2],t)], fov:lerp(56,58,t) };
  } else if (f < BUILD_A) {
    const k = Math.min(2, Math.floor((f-RING_A)/RING_LEN)), t = ((f-RING_A)-k*RING_LEN)/RING_LEN;
    if (k<2 && t>0.9) { const A=ringCam(k,t), B=ringCam(k+1,0), u=smooth((t-0.9)/0.1);
      c={pos:A.pos.map((v,i)=>lerp(v,B.pos[i],u)), look:A.look.map((v,i)=>lerp(v,B.look[i],u)), fov:58};
    } else c = ringCam(k,t);
  } else if (f < FIN_A) {
    const t=(f-BUILD_A)/(FIN_A-BUILD_A);
    if (t<0.08) { const A=ringCam(2,1), B=buildCam(0), u=smooth(t/0.08);
      c={pos:A.pos.map((v,i)=>lerp(v,B.pos[i],u)), look:A.look.map((v,i)=>lerp(v,B.look[i],u)), fov:58};
    } else c = buildCam((t-0.08)/0.92);
  } else { const A=buildCam(1), t=smooth((f-FIN_A)/(TOTAL-1-FIN_A));
    c = { pos:[lerp(A.pos[0],0,t), lerp(A.pos[1],152,t), lerp(A.pos[2],248,t)],
          look:[lerp(A.look[0],0,t), lerp(A.look[1],0,t), lerp(A.look[2],42,t)], fov:lerp(58,56,t) };
  }
  c.shadowAt = c.look; return c;
};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
export const dofAt=(f)=>{ const C=camAt(f); return { focus: dist(C.pos,C.look), cinf: 1.1 }; };

export const worldAt = (f) => ({
  houses: CITY.houses.map(()=>1), // alive+coloured from frame 0
  gold: CITY.houses.map(()=>0),
  crowns: CITY.houses.map(()=>0),
  stalls: CITY.stalls.map((s,i)=>smooth(ramp(f,60+i*13,95+i*13))),
  lamps: CITY.lamps.map((_,i)=>smooth(ramp(f,40+i*8,60+i*8))),
  fountain: smooth(ramp(f,20,70)),
  flags: smooth(ramp(f,100,170)),
  palms: smooth(ramp(f,60,180)),
  tower: smooth(ramp(f,40,100)),
  smoke: smooth(ramp(f,150,240)),
  trees: smooth(ramp(f, BUILD_A, BUILD_A+260)),          // saplings grow during build segment
  build: smooth(ramp(f, BUILD_A+120, FIN_A-40)),          // stadium + mall rise (just started)
  tumble: null, shutter: 0, f,
});

const R=(T,who,o,pos,extra={})=>({key:who+JSON.stringify(o),draw:(p)=>T.romanFront(p,who,o),x:pos[0],y:pos[1]||0,z:pos[2],ground:0,...extra});
const waveOpts=(f,seed)=>({R:'wave',wv:q(Math.sin(Math.floor(f/3)*0.55+seed),2)});
export const actorsAt=(f,T)=>{
  const out=[], fq=Math.floor(f/3)*3, tint=f>1700?'#ffe2c8':'#ffffff';
  for (const r of RESIDENTS){
    const h=CITY.houses[r.house], pop=M.back(ramp(f,r.appear,r.appear+20));
    if (pop<=0.01) continue;
    const id=idle(fq,r.seed), dirx=Math.sin(h.rot), dirz=Math.cos(h.rot);
    const tang=Math.sin(f*0.011+r.seed*1.7)*2.6;
    const x=h.x+dirx*5.4 - dirz*tang, z=h.z+dirz*5.4 + dirx*tang;
    const walking=Math.abs(Math.cos(f*0.011+r.seed*1.7))>0.3;
    const celebrate=f>1720, featured=!!h.role;
    const o={seed:r.seed,expr:celebrate?'laugh':(fq+r.seed)%150<60?'grin':'smile',blink:blinkAt(fq,r.seed),
      bob:q(id.bob+(walking?Math.abs(Math.sin(f*0.57+r.seed))*0.05:0),3),tilt:q(id.tilt,1),headTilt:q(id.headTilt,1),
      step:walking?q((f/11+r.seed*0.37)%1,2):0,
      ...(celebrate?{L:'up',R:'up'}:featured?waveOpts(f,r.seed):walking?{L:'hang',R:'hang'}:waveOpts(f,r.seed+40))};
    out.push(R(T,r.who,o,[x,Math.max(0,pop-1)*0.35,z],{s:0.98*Math.max(0.01,pop),tint,order:2}));
  }
  // cooperation crews (build segment): planters, stadium builders, mall builders + girls
  if (f>BUILD_A-60){
    const crews=[];
    for (let i=0;i<8;i++){ const tr=TREES[i*4]; crews.push({who:WHO[(i*3)%WHO.length],x:tr.x+1.1,z:tr.z+0.6,seed:40+i,pose:'reach'}); }
    for (let i=0;i<10;i++){ const a=i/10*Math.PI*2; crews.push({who:i%2?'workA':'workB',x:STADIUM.x+Math.cos(a)*24,z:STADIUM.z+Math.sin(a)*15,seed:60+i,pose:i%3?'lift':'reach'}); }
    for (let i=0;i<8;i++) crews.push({who:i%2?'workB':'workA',x:MALL.x-14+i*4,z:MALL.z-13,seed:80+i,pose:i%3?'reach':'lift'});
    for (let i=0;i<6;i++) crews.push({who:['sara','lina','nour','salma','dounia','ines'][i],x:MALL.x-10+i*4.2,z:MALL.z-18.5,seed:95+i,pose:'wave'});
    for (const c of crews){
      const id=idle(fq,c.seed), lift=q(0.5+0.5*Math.sin(f*0.09+c.seed),2);
      const o={seed:c.seed,expr:'grin',blink:blinkAt(fq,c.seed),bob:q(id.bob+Math.abs(Math.sin(f*0.12+c.seed))*0.04,3),
        tilt:q(id.tilt+(c.pose==='reach'?4:0),1),headTilt:q(id.headTilt,1),step:0,lift,
        ...(c.pose==='wave'?waveOpts(f,c.seed):c.pose==='lift'?{L:'lift',R:'lift'}:{L:'reach',R:'reach'})};
      out.push(R(T,c.who,o,[c.x,0,c.z],{s:1.05,tint,order:2}));
    }
  }
  return out;
};
const FX=(key,draw,pos,s,extra={})=>({key,draw,x:pos[0],y:pos[1],z:pos[2],s,blob:false,shadow:false,order:5,ground:0,...extra});
export const fxAt=(f,T)=>{
  const out=[];
  for (const h of CITY.houses){ const t0=HOUSE_ON[h.i];
    if (f>=t0 && f<t0+26){ const [dx,dz]=doorPos(h,0.7), t=q((f-t0)/26,2);
      out.push(FX('spark'+t,(p)=>T.fxSparkle(p,t),[dx,2.2,dz],1.7)); } }
  if (f>BUILD_A) for (let i=0;i<6;i++){ const tr=TREES[i*6], t=((f*0.01+i*0.37)%1);
    out.push(FX('leaf'+i%2,(p)=>T.fxNote(p,i%2,'#3f7a3a'),[tr.x+Math.sin(t*6+i)*0.5,2.4+t*1.6,tr.z],0.42,{alpha:Math.sin(t*Math.PI)})); }
  if (f>1700) for (let i=0;i<=5;i++){ const t0=1710+i*12;
    if (f>=t0 && f<t0+40){ const h=CITY.houses[[0,13,26,39,52,77][i]], t=q((f-t0)/40,2);
      out.push(FX('gspark'+t,(p)=>T.fxSparkle(p,t,'#ffe98a'),[h.x,h.h+1.6,h.z],2.4)); } }
  return out;
};
