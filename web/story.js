// Follower City ep.3 — 32 -> 100 founders. STYLE-LOCK (ep2 v6 / ep1 quality).
// Names ONLY as @ signs above houses/shops. NO name card/panel. One continuous camera,
// far passes showing ~10 houses at once (groups 33-42 ... 93-100), finale pull-back: all 100.
// v2: 52s, 1560f @30fps, 1080x1920 native. Same Enzo take continuous (no gaps), music -16.5dB / SFX -17.7dB.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
export const FPS = 30, TOTAL = 1560, DECK = 0; // v4: 52s flyover, ~10 houses/frame, same Enzo take unstretched
const TM = (f) => f * 1593 / 1559; // lighting timeline stretched
export const SHOTS = [{ id: 'one', a: 0, b: 1559 }];
export const shotAt = (f) => SHOTS[0];
const smooth = M.smooth;
export const PLAZA = [0, 16]; // v2 foreground plaza; new residents' streets behind it
const houseDefs = [
  [-64.0, 15, "@d_o_h_a___19__", '#3a9ad8', 0, null],
  [-48.0, 15, "@yas_mi_n16", '#e86a2a', 1, null],
  [-32.0, 15, "@omer__________35", '#3f9a4a', 2, null],
  [-16.0, 15, "@sp.yassir", '#e86a92', 0, null],
  [0.0, 15, "@__mar__yam69", '#12808a', 1, null],
  [16.0, 15, "@its__adem.br2011", '#f2b230', 2, null],
  [32.0, 15, "@1l45p", '#9a6fe0', 0, null],
  [48.0, 15, "@27rayan27", '#35c2a0', 1, null],
  [64.0, 15, "@zmagri_______tfa_", '#5b7fd0', 2, "bakery"],
  [-63.0, 24, "@assiabolkaid", '#e85a4a', 0, null],
  [-50.4, 24, "@ot5.n", '#2ea88a', 1, "mechanic"],
  [-37.8, 24, "@_mexi3", '#5cb8e8', 2, null],
  [-25.2, 24, "@nvm.xmmm", '#d94f7a', 0, null],
  [-12.6, 24, "@abdo.xx1666", '#e8a13a', 1, null],
  [0.0, 24, "@samirmohamedamine888", '#7ac74f', 2, null],
  [12.6, 24, "@maryam163070", '#4a6fd0', 0, null],
  [25.2, 24, "@a.a_lj505", '#3a9ad8', 1, null],
  [37.8, 24, "@_a10kt", '#e86a2a', 2, null],
  [50.4, 24, "@s_i_r_j_y_o._.59", '#3f9a4a', 0, null],
  [63.0, 24, "@abdou767841", '#e86a92', 1, null],
  [-66.0, 33, "@iyed_____dabbebi", '#12808a', 2, null],
  [-54.0, 33, "@a_b_d_o_141", '#f2b230', 0, null],
  [-42.0, 33, "@yaniiis_am", '#9a6fe0', 1, null],
  [-30.0, 33, "@wared_a_khamis", '#35c2a0', 2, "mechanic"],
  [-18.0, 33, "@qssc.a", '#5b7fd0', 0, null],
  [-6.0, 33, "@zoubir.__.31", '#e85a4a', 1, null],
  [6.0, 33, "@_pj0c", '#2ea88a', 2, null],
  [18.0, 33, "@bale___hmz", '#5cb8e8', 0, "mayor"],
  [30.0, 33, "@ine_salisa", '#d94f7a', 1, "tailor"],
  [42.0, 33, "@sm2015309", '#e8a13a', 2, null],
  [54.0, 33, "@abrahymalshakr", '#7ac74f', 0, null],
  [66.0, 33, "@abdelghani_belbashir_", '#4a6fd0', 1, null],
  [-66.0, 42, "@prim._avera", '#3a9ad8', 2, null],
  [-55.0, 42, "@yassin_iko_01", '#e86a2a', 0, "school"],
  [-44.0, 42, "@magouuuu7", '#3f9a4a', 1, null],
  [-33.0, 42, "@mrriou10", '#e86a92', 2, null],
  [-22.0, 42, "@ah_me2011", '#12808a', 0, null],
  [-11.0, 42, "@whikkkkbo", '#f2b230', 1, null],
  [0.0, 42, "@walid_17_16", '#9a6fe0', 2, null],
  [11.0, 42, "@ha__jora23", '#35c2a0', 0, null],
  [22.0, 42, "@fassy.ael", '#5b7fd0', 1, null],
  [33.0, 42, "@hamza_elguennouny", '#e85a4a', 2, "electrician"],
  [44.0, 42, "@norddine_47_17", '#2ea88a', 0, null],
  [55.0, 42, "@hodayfa__33", '#5cb8e8', 1, null],
  [66.0, 42, "@israe_touria", '#d94f7a', 2, null],
  [-68.25, 51, "@kakachi____04", '#e8a13a', 0, null],
  [-57.75, 51, "@swi____mo___m9", '#7ac74f', 1, null],
  [-47.25, 51, "@abed_is_9a", '#4a6fd0', 2, null],
  [-36.75, 51, "@mohammed_hanouch", '#3a9ad8', 0, null],
  [-26.25, 51, "@ilyas_20068", '#e86a2a', 1, null],
  [-15.75, 51, "@216_ghazi", '#3f9a4a', 2, null],
  [-5.25, 51, "@bouyanfiffadoua", '#e86a92', 0, null],
  [5.25, 51, "@fat._.ma._.hlm", '#12808a', 1, null],
  [15.75, 51, "@2015_n92", '#f2b230', 2, null],
  [26.25, 51, "@bensidikhamissa098", '#9a6fe0', 0, null],
  [36.75, 51, "@mehdi_ouberri_", '#35c2a0', 1, null],
  [47.25, 51, "@x._.ray._.67", '#5b7fd0', 2, null],
  [57.75, 51, "@redo___kr", '#e85a4a', 0, null],
  [68.25, 51, "@abdelouahebabdelouaheb1", '#2ea88a', 1, "cook"],
  [-70.0, 60, "@imon_hfby", '#5cb8e8', 2, null],
  [-60.0, 60, "@melis.sa232323", '#d94f7a', 0, null],
  [-50.0, 60, "@adam910397", '#e8a13a', 1, null],
  [-40.0, 60, "@nas_rou_9566", '#7ac74f', 2, null],
  [-30.0, 60, "@brahime_bak_57", '#4a6fd0', 0, null],
  [-20.0, 60, "@inas28499", '#3a9ad8', 1, null],
  [-10.0, 60, "@__luuux__0", '#e86a2a', 2, null],
  [0.0, 60, "@aymen.9013", '#3f9a4a', 0, null],
  [10.0, 60, "@lina.la40", '#e86a92', 1, null],
  [20.0, 60, "@prlan8477", '#12808a', 2, null],
  [30.0, 60, "@nihalll_elf", '#f2b230', 0, null],
  [40.0, 60, "@lfasya_2012", '#9a6fe0', 1, null],
  [50.0, 60, "@sousou353804", '#35c2a0', 2, null],
  [60.0, 60, "@elhaiknaoual", '#5b7fd0', 0, "teacher"],
  [70.0, 60, "@abde_znt9_48", '#e85a4a', 1, null],
  [-71.25, 69, "@yvvvhyvva", '#2ea88a', 2, "police"],
  [-61.75, 69, "@maysam_aborideh", '#5cb8e8', 0, null],
  [-52.25, 69, "@_ayman_700", '#d94f7a', 1, null],
  [-42.75, 69, "@yassine_abar1234", '#e8a13a', 2, null],
  [-33.25, 69, "@mehdi_el_mk", '#7ac74f', 0, "barber"],
  [-23.75, 69, "@djayjai_", '#4a6fd0', 1, null],
  [-14.25, 69, "@karm_ashrabi", '#3a9ad8', 2, null],
  [-4.75, 69, "@fatimazzahra._.aa", '#e86a2a', 0, "teacher"],
  [4.75, 69, "@elephant.62931961", '#3f9a4a', 1, null],
  [14.25, 69, "@othman__bourik7", '#e86a92', 2, null],
  [23.75, 69, "@tues___me", '#12808a', 0, null],
  [33.25, 69, "@zaka_riya_38", '#f2b230', 1, null],
  [42.75, 69, "@penguin.5313009", '#9a6fe0', 2, null],
  [52.25, 69, "@soso_dz1234567890", '#35c2a0', 0, null],
  [61.75, 69, "@samira__er09", '#5b7fd0', 1, null],
  [71.25, 69, "@unconnue._.20", '#e85a4a', 2, "teacher"],
  [-42.75, 78, "@maroin__officail", '#2ea88a', 0, null],
  [-33.25, 78, "@raef__21", '#5cb8e8', 1, null],
  [-23.75, 78, "@mhd.exxef", '#d94f7a', 2, null],
  [-14.25, 78, "@mhmdmshwr93", '#e8a13a', 0, null],
  [-4.75, 78, "@abrami.cn37", '#7ac74f', 1, null],
  [4.75, 78, "@fasi______naim_____17", '#4a6fd0', 2, null],
  [14.25, 78, "@rinconi__1253", '#3a9ad8', 0, "security"],
  [23.75, 78, "@ihsene_ben_256", '#e86a2a', 1, null],
  [33.25, 78, "@ysyn42185", '#3f9a4a', 2, null],
  [42.75, 78, "@sinjo.xx.1111", '#e86a92', 0, "beauty"]
];
export const CITY = {
  houses: houseDefs.map(([deg, R, name, color, roof, role], i) => {
    // v3 layout (Saad fix): wide alleys between houses (10.8m spacing, 5.2m alley),
    // 7 terraced rows of ~10 new residents (33-100), each row raised 3.4m so no
    // house/sign is covered by the row in front. Old 1-32 dim background behind.
    const n = i + 1; let x, z; const y = 0; // v4: every house sits on the ground
    if (n >= 33) {
      const rows = [[33,42],[43,52],[53,62],[63,72],[73,82],[83,92],[93,100]];
      const k = rows.findIndex(([a,b]) => n >= a && n <= b), cnt = rows[k][1]-rows[k][0]+1;
      x = (n - rows[k][0] - (cnt-1)/2) * 8.6; z = -8 - k*15;
    } else { const r2 = Math.floor(i/11), c2 = i%11; x = (c2-5)*8.6; z = -118 - r2*15; }
    return { i, n, x, z, y, rot: 0, name, color, roof, back: n < 33, founder: i < 10, role, deg, R,
      w: role ? 7.2 : 5.6, d: 4.6, h: role ? 7.4 : 6.2 + (i % 3) * 0.6 };
  }),
  stalls: [[-7.6, 20], [7.6, 20], [-8.8, 24], [8.8, 24], [-5.2, 12], [5.2, 12]]
    .map(([x, z], i) => ({ i, x, z, rot: Math.atan2(-x, PLAZA[1] - z), awn: [['#c23b2e', '#f4e3c2'], ['#12808a', '#f4e3c2'], ['#e8a13a', '#fff3d6'], ['#3f9a4a', '#f4e3c2'], ['#7a4fd0', '#f4e3c2'], ['#d94f7a', '#fff3d6']][i] })),
  lamps: [[-6.4, 22], [6.4, 22], [-9.5, 14], [9.5, 14], [-24, -1], [24, -1], [-24, -19], [24, -19], [-24, -37], [24, -37]],
  palms: [[-8.8, 26], [8.8, 26], [-12.5, 16], [12.5, 16], [-30, -2], [30, -2]],
};
export const doorPos = (h, out = 1.15) => [h.x, h.z + h.d / 2 + out];

// groups of ~10 new residents (33-100); camera dwell per group
export const GROUPS = [[33,42],[43,52],[53,62],[63,72],[73,82],[83,92],[93,100]]; // v3 rows of ~10, snake direction
export const GROUP_A = 75; // v4 intro 0..74, flyover tour 75..1304, finale 1305..1559
export const GROUP_LENS = [180, 180, 180, 180, 180, 180, 150]; // 6s per row of ~10, camera flies past
export const GROUP_STARTS = GROUP_LENS.reduce((acc, L) => [...acc, acc[acc.length-1] + L], [GROUP_A]).slice(0, 7);
const groupOf = (n) => GROUPS.findIndex(([a, b]) => n >= a && n <= b);
// houses 1-32 already alive at open; 33-100 light up as their group arrives
const HOUSE_ON = CITY.houses.map((h) => { if (h.n < 33) return -90; const k = groupOf(h.n);
  return GROUP_STARTS[k] + (h.n - GROUPS[k][0]) / (GROUPS[k][1] - GROUPS[k][0] + 1) * GROUP_LENS[k]; });
export const houseOn = (i) => HOUSE_ON[i];

const WHO = ['hero','sara','yassine','omar','lina','nour','karim','salma','adam','rami','dounia','bilal','ines','civA','civB','civC','workA','workB'];
// actors: every 2nd resident (perf) + all role owners in 33-100
export const RESIDENTS = CITY.houses
  .filter((h) => h.i % 2 === 0 || (h.role && h.n >= 33))
  .map((h, k) => ({ who: WHO[k % WHO.length], house: h.i, appear: Math.max(5, HOUSE_ON[h.i] + 6), seed: 3 + k }));

const PRESETS = {
  dead: { az: 125, el: 38, sky: '#cfc4ae', ground: '#8a7a5c', hemi: 1.02, sun: '#e8dcc2', sunI: 2.0, fog: '#d8c8a8', fogNear: 55, fogFar: 520,
    skyTop: '#7a94b4', skyHor: '#e6d4ac', sat: 0.74, gain: '#f2e8d8', waterDeep: '#3a6a7a', waterShal: '#7ab0bc', glint: '#ffffff', vig: 0.26, shadowExt: 30 },
  arrival: { az: 118, el: 34, sky: '#c4d6f2', ground: '#9a8262', hemi: 1.12, sun: '#ffe9c4', sunI: 2.45, fog: '#e2d4b4', fogNear: 65, fogFar: 700,
    skyTop: '#4a90d8', skyHor: '#f0dcb0', sat: 0.95, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.2, shadowExt: 30 },
  day: { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.18, sun: '#fff1dc', sunI: 2.55, fog: '#cadcf0', fogNear: 75, fogFar: 900,
    skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.12, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.18, shadowExt: 32 },
  golden: { az: 62, el: 20, sky: '#b8a8d8', ground: '#8a6a4c', hemi: 1.05, sun: '#ffc27e', sunI: 2.7, fog: '#f0c49a', fogNear: 60, fogFar: 760,
    skyTop: '#5a7ac8', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.003, sat: 1.16, gain: '#fff4e4', waterDeep: '#2e5a86', waterShal: '#6ab0c8', glint: '#ffe2a8', vig: 0.22, shadowExt: 32 },
  dusk: { az: 48, el: 7, sky: '#7a7ab8', ground: '#5c4a44', hemi: 0.92, sun: '#ff9a5c', sunI: 1.9, fog: '#c88a7a', fogNear: 48, fogFar: 640,
    skyTop: '#2e3a72', skyHor: '#f08a5c', sunDisc: '#ffd9a8', sunSize: 0.004, sat: 1.1, gain: '#ffe8d8', waterDeep: '#24486e', waterShal: '#4a86a8', glint: '#ffd9a8', vig: 0.3, shadowExt: 34 },
};
export const LIGHTS = PRESETS;
const LKEYS = [[0, 'dead'], [90, 'dead'], [220, 'arrival'], [420, 'day'], [1050, 'day'], [1300, 'golden'], [1593, 'golden']];
const hexLerp = (a, b, t) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], t)).toString(16).padStart(2, '0')).join('');
};
export const lightFor = (S, f0) => { const f = TM(f0);
  let a = LKEYS[0], b = LKEYS[LKEYS.length - 1];
  for (let i = 0; i < LKEYS.length - 1; i++) if (f >= LKEYS[i][0] && f <= LKEYS[i + 1][0]) { a = LKEYS[i]; b = LKEYS[i + 1]; break; }
  const t = smooth(ramp(f, a[0], b[0])), A = PRESETS[a[1]], B = PRESETS[b[1]], L = {};
  for (const k of Object.keys(B)) L[k] = typeof B[k] === 'number' ? lerp(A[k] ?? B[k], B[k], t) : (String(B[k]).startsWith('#') ? hexLerp(A[k] || B[k], B[k], t) : B[k]);
  return L;
};


// ---------- camera: far group passes (~10 houses), one continuous move, no cuts ----------
// For each group the camera rides high/far inside the ring, sweeping tangentially so
// ~10 facades + @ signs are in frame together, receding along the arc; signs pass
// readable in the near/mid field. Keys are interpolated smoothly (no cuts, no house-by-house).
const polar = (R, deg, y) => { const th = deg * Math.PI / 180; return [PLAZA[0] + R * Math.sin(th), y, PLAZA[1] - R * Math.cos(th)]; };
// v2 camera: close street tracking along each new-resident row (33-100 only).
// Cam 19m in front of facades, y7.5, fov62: front sign (7m billboard) ~330px wide
// on 1080 frame, rows behind visible above => ~10 houses in frame, names readable.
const rowCam = (k, t) => {
  // v4 flyover: high + far, sweeping along the row so ~10 houses (this row +
  // rows behind) are in frame together; signs stay clear of the houses in front.
  const [a, b] = GROUPS[k], hs = CITY.houses.slice(a - 1, b), dir = k % 2 === 0 ? 1 : -1;
  const z = hs[0].z, x0 = hs[0].x, x1 = hs[hs.length-1].x;
  const x = lerp(dir > 0 ? x0 + 4 : x1 - 4, dir > 0 ? x1 - 4 : x0 + 4, smooth(t));
  return { pos: [x - dir * 8, 21 + Math.sin(t * Math.PI) * 2.5, z + 40],
           look: [x + dir * 2, 3.5, z - 4], fov: 58 };
};
export const camAt = (f) => {
  let c;
  if (f < GROUP_A) { // plaza intro, glide to first row (33-42)
    const t = smooth(f / GROUP_A), end = rowCam(0, 0);
    c = { pos: [lerp(0, end.pos[0], t), lerp(5.5, end.pos[1], t), lerp(46, end.pos[2], t)],
          look: [lerp(0, end.look[0], t), lerp(2.6, end.look[1], t), lerp(12, end.look[2], t)], fov: lerp(56, 60, t) };
  } else if (f < 1305) {
    const k = GROUP_STARTS.findIndex((st, i) => f >= st && f < st + GROUP_LENS[i]);
    const t = (f - GROUP_STARTS[k]) / GROUP_LENS[k];
    if (k < 6 && t > 0.88) { // continuous glide up to next street, no cut
      const A = rowCam(k, t), B = rowCam(k + 1, 0), u = smooth((t - 0.88) / 0.12);
      c = { pos: A.pos.map((v, i) => lerp(v, B.pos[i], u)), look: A.look.map((v, i) => lerp(v, B.look[i], u)), fov: 60 };
    } else c = rowCam(k, t);
  } else { // finale: rise far back, ALL 100 golden in frame, contest voice ends here
    const A = rowCam(6, 1), t = smooth((f - 1305) / 254);
    c = { pos: [lerp(A.pos[0], 0, t), lerp(A.pos[1], 74, t), lerp(A.pos[2], 148, t)],
          look: [lerp(A.look[0], 0, t), lerp(A.look[1], 0, t), lerp(A.look[2], -70, t)], fov: lerp(58, 56, t) };
  }
  c.shadowAt = c.look; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: 1.1 }; }; // v2 less blur

export const worldAt = (f0) => { const f = TM(f0); return ({
  houses: CITY.houses.map(() => 1), // v4: whole city alive + coloured from frame 0
  // all 100 are founders: golden wash sweeps in during finale
  gold: CITY.houses.map((h) => smooth(ramp(f0, 1340 + h.i * 0.9, 1450 + h.i * 0.9)) * 0.85),
  crowns: CITY.houses.map((h) => h.founder ? M.back(ramp(f0, 1400 + h.i * 8, 1470 + h.i * 8)) : 0),
  stalls: CITY.stalls.map((s, i) => smooth(ramp(f, 60 + i * 13, 95 + i * 13))),
  lamps: CITY.lamps.map((_, i) => smooth(ramp(f, 40 + i * 8, 60 + i * 8))),
  fountain: smooth(ramp(f, 30, 80)),
  flags: smooth(ramp(f, 120, 180)),
  palms: smooth(ramp(f, 80, 200)),
  tower: smooth(ramp(f, 50, 110)),
  smoke: smooth(ramp(f, 150, 240)),
  tumble: null, shutter: 0, f,
}); };

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1] || 0, z: pos[2], ground: 0, ...extra });
const waveOpts = (f, seed) => ({ R: 'wave', wv: q(Math.sin(Math.floor(f / 3) * 0.55 + seed), 2) });
export const actorsAt = (f0, T) => { const f = f0;
  const out = [], fq = Math.floor(f / 3) * 3;
  const tint = f > 1380 ? '#ffe2c8' : '#ffffff';
  for (const r of RESIDENTS) {
    const h = CITY.houses[r.house];
    const pop = M.back(ramp(f, r.appear, r.appear + 20));
    if (pop <= 0.01) continue;
    const id = idle(fq, r.seed);
    let walking = false, x, z = h.z + 5.6;
    if (r.house % 2 === 0) {
      const ph = f * 0.011 + r.seed * 1.7;
      x = h.x + Math.sin(ph) * 3.1;
      walking = Math.abs(Math.cos(ph)) > 0.25;
    } else x = h.x + Math.sin(f * 0.01 + r.seed) * 0.7;
    if (h.n <= 16 && f < 100) { // opening gathering around fountain
      const ga = (h.i / 16) * Math.PI * 2 + 0.4;
      const gx = PLAZA[0] + Math.cos(ga) * 4.8, gz = PLAZA[1] + Math.sin(ga) * 4.8;
      const t = smooth(ramp(f, 55, 100));
      x = lerp(gx, x, t); z = lerp(gz, z, t);
      if (t > 0.05 && t < 0.95) walking = true;
    }
    const celebrate = f > 1380;
    const featured = !!h.role;
    const step = walking ? q((f / 11 + r.seed * 0.37) % 1, 2) : 0;
    const o = { seed: r.seed, expr: celebrate ? 'laugh' : (fq + r.seed) % 150 < 60 ? 'grin' : 'smile', blink: blinkAt(fq, r.seed),
      bob: q(id.bob + (walking ? Math.abs(Math.sin(f * 0.57 + r.seed)) * 0.05 : 0) + (celebrate ? Math.abs(Math.sin(fq * 0.3 + r.seed)) * 0.04 : 0), 3),
      tilt: q(id.tilt, 1), headTilt: q(id.headTilt, 1), step,
      ...(celebrate ? { L: 'up', R: 'up' } : featured ? waveOpts(f, r.seed) : walking ? { L: 'hang', R: 'hang' } : waveOpts(f, r.seed + 40)) };
    out.push(R(T, r.who, o, [x, (h.y || 0) + Math.max(0, pop - 1) * 0.35, z], { s: 0.98 * Math.max(0.01, pop), tint, order: 2 }));
  }
  return out;
};

const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ground: 0, ...extra });
export const fxAt = (f0, T) => { const f = f0;
  const out = [], fq = Math.floor(f / 3) * 3;
  for (const h of CITY.houses) { // sparkle when a new house lights up
    const t0 = HOUSE_ON[h.i];
    if (h.n >= 33 && f >= t0 && f < t0 + 26) {
      const [dx, dz] = doorPos(h, 0.7), t = q((f - t0) / 26, 2);
      out.push(FX('spark' + t, (p) => T.fxSparkle(p, t), [dx, (h.y || 0) + 2.2, dz], 1.7));
    }
  }
  if (f > 1350) for (let i = 0; i <= 5; i++) { const t0 = 1360 + i * 24;
    if (f >= t0 && f < t0 + 40) { const h = CITY.houses[[0, 8, 33, 58, 81, 99][i]], t = q((f - t0) / 40, 2);
      out.push(FX('gspark' + t, (p) => T.fxSparkle(p, t, '#ffe98a'), [h.x, (h.y || 0) + h.h + 1.6, h.z], 2.4)); }
  }
  if (f >= 90) for (let i = 0; i < 6; i++) { // chimney / shop smoke
    const h = CITY.houses[[1, 8, 33, 58, 81, 96][i]], t = ((f * 0.008 + i * 0.27) % 1);
    out.push(FX('smoke' + q(t, 1), (p) => T.fxPuff(p, t), [h.x + 1.2 + t * 1.6, (h.y || 0) + h.h + 0.9 + t * 2.6, h.z], 0.9 + t * 1.3, { alpha: 0.5 * (1 - t) }));
  }
  if (f > 60 && f < 1300) for (let i = 0; i < 3; i++) {
    const t = ((f * 0.01 + i * 0.37) % 1), st = CITY.stalls[i * 2];
    out.push(FX('note' + i % 2, (p) => T.fxNote(p, i % 2, '#7a4a1e'), [st.x + Math.sin(t * 6 + i) * 0.4, 2.6 + t * 1.8, st.z], 0.42, { alpha: Math.sin(t * Math.PI) }));
  }
  return out;
};
