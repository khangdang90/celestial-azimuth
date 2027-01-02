// test.js — chạy: node test.js   (đối chiếu ví dụ mẫu trong Meeus "Astronomical Algorithms")
const A = require('./astro.js');
let fail = 0;
function check(label, got, exp, tolDeg) {
  let d = got - exp; if (d > 180) d -= 360; if (d < -180) d += 360;
  const ok = Math.abs(d) <= tolDeg;
  if (!ok) fail++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${label}: got ${got.toFixed(5)} exp ${exp.toFixed(5)} diff ${(d * 3600).toFixed(1)}"`);
}
const T = jde => (jde - 2451545) / 36525;

// Sun — Meeus ex.25.a: 1992-10-13 0h TD, JDE 2448908.5 → RA 198.38083°, Dec −7.78507°
let s = A.sun(T(2448908.5));
check('Sun RA', s.ra, 198.38083, 0.002); check('Sun Dec', s.dec, -7.78507, 0.002);

// Moon — Meeus ex.47.a: 1992-04-12 0h TD, JDE 2448724.5 → RA 134.688470°, Dec 13.768368°, Δ 368409.7 km
let m = A.moon(T(2448724.5));
check('Moon RA', m.ra, 134.688470, 0.02); check('Moon Dec', m.dec, 13.768368, 0.02);
console.log('     Moon dist', m.distKm.toFixed(1), 'exp 368409.7 ; HP', (m.hp * 60).toFixed(2), "'");

// Venus — Meeus ex.33.a: 1992-12-20 0h TD, JDE 2448976.5 → RA 21h04m41.454s = 316.172725°, Dec −18°53′16.84″
let v = A.planet('venus', 2448976.5);
check('Venus RA', v.ra, 316.172725, 0.03); check('Venus Dec', v.dec, -18.888011, 0.03);

// Star — Meeus ex.23.a: θ Persei, 2028-11-13.19 TD (JDE 2462088.69) → α 41.5599583°, δ 49.3520694°
// μα = +0.03425 s/yr (toạ độ) → μα* = 0.03425*15000*cos(49.2284667°) mas/yr
const pmra = 0.03425 * 15000 * Math.cos(49.2284667 * Math.PI / 180);
let st = A.starApparent(41.0499417, 49.2284667, pmra, -89.5, 2462088.69);
check('θ Per RA', st.ra, 41.5599583, 0.0005); check('θ Per Dec', st.dec, 49.3520694, 0.0005);

// GMST — Meeus ex.12.b: 1987-04-10 19h21m00s UT → GMST 8h34m57.0896s = 128.737873°
const jd = 2446896.30625, nut0 = { dpsi: 0, eps: 23.44 };
check('GMST', A.gast(jd, nut0), 128.737873, 0.0001);

// Kiểm tra bảng sao với SHA/Dec làm tròn của Wikipedia "List of stars for navigation" (±1.5°)
const WIKI = { 1:[358,29],2:[354,-42],3:[350,56],4:[349,-18],5:[336,-57],6:[328,23],7:[316,-40],8:[315,4],9:[309,50],10:[291,16],11:[282,-8],12:[281,46],13:[279,6],14:[279,29],15:[276,-1],16:[271,7],17:[264,-53],18:[259,-17],19:[256,-29],20:[245,5],21:[244,28],22:[234,-59],23:[223,-43],24:[222,-70],25:[218,-9],26:[208,12],27:[194,62],28:[183,15],29:[176,-17],30:[174,-63],31:[172,-57],32:[167,56],33:[159,-11],34:[153,49],35:[149,-60],36:[149,-36],37:[146,19],38:[140,-61],39:[138,-16],40:[137,74],41:[127,27],42:[113,-26],43:[108,-69],44:[103,-16],45:[97,-37],46:[96,13],47:[91,51],48:[84,-34],49:[81,39],50:[76,-26],51:[63,9],52:[54,-57],53:[50,45],54:[34,10],55:[28,-47],56:[16,-30],57:[14,15],0:[319,89] };
const jdeNow = A.jdFromDate(new Date(Date.UTC(2002, 0, 1)));
let bad = 0;
for (const s of A.STARS) {
  const p = A.starApparent(s[3], s[4], s[5], s[6], jdeNow);
  const [sha, dec] = WIKI[s[0]];
  let dS = ((360 - p.ra) - sha + 540) % 360 - 180;
  if (s[0] === 0) dS = 0; // Polaris: SHA biến thiên mạnh, bỏ qua
  if (Math.abs(dS) > 1.5 || Math.abs(p.dec - dec) > 1.0) { bad++; console.log('STAR MISMATCH', s[1], (360 - p.ra).toFixed(2), p.dec.toFixed(2), 'wiki', sha, dec); }
}
console.log(bad ? `FAIL ${bad} sao lệch` : `OK   ${A.STARS.length} sao khớp bảng Wikipedia`);
if (bad) fail++;

// Đối chiếu JPL Horizons (airless, topocentric) — [body, JD UT, lon E, lat, Az, El] lấy ngày 2026-12-22
const HZ = [
  ['sun',2461397.0,106.7,10.75,248.781923,-19.795481],['sun',2461500.3,-40.5,-35.2,288.691299,15.200379],['sun',2462100.75,150,52,236.568759,-1.225843],
  ['moon',2461397.0,106.7,10.75,63.795169,41.332703],['moon',2461500.3,-40.5,-35.2,267.056418,-1.205406],['moon',2462100.75,150,52,132.116402,25.803843],
  ['venus',2461397.0,106.7,10.75,261.990835,-65.320861],['venus',2461500.3,-40.5,-35.2,259.133196,-0.973100],['venus',2462100.75,150,52,263.700229,-9.888737],
  ['mars',2461397.0,106.7,10.75,60.067696,-47.453766],['mars',2461500.3,-40.5,-35.2,60.495553,9.721162],['mars',2462100.75,150,52,311.990615,-20.110043],
  ['jupiter',2461397.0,106.7,10.75,64.411654,-36.294753],['jupiter',2461500.3,-40.5,-35.2,58.034503,13.383129],['jupiter',2462100.75,150,52,279.032838,-15.188327],
  ['saturn',2461397.0,106.7,10.75,224.029937,76.439344],['saturn',2461500.3,-40.5,-35.2,289.897788,18.355232],['saturn',2462100.75,150,52,83.369837,8.766524]
];
for (const [b, jd, lon, lat, az, el] of HZ) {
  const r = A.compute(b, new Date((jd - 2440587.5) * 86400000), lat, lon);
  const tol = b === 'moon' ? 0.05 : 0.03; // độ
  check(`${b} Zn @${jd}`, r.zn, az, tol / Math.cos(el * Math.PI / 180));
  check(`${b} Hc @${jd}`, r.hc, el, tol);
}

// Sai số la bàn
check('Error Zn 125.4 / brg 124.9 (E)', A.compassError(125.4, 124.9), 0.5, 1e-9);
check('Error Zn 0.3 / brg 359.8 (E)', A.compassError(0.3, 359.8), 0.5, 1e-9);
check('Error Zn 359.8 / brg 0.3 (W)', A.compassError(359.8, 0.3), -0.5, 1e-9);
// Độ sáng: thứ tự các sao sáng nhất (Hipparcos, sao đôi lấy độ sáng gộp)
const top = A.STARS.slice().sort((a, b) => a[7] - b[7]).slice(0, 8).map(s => s[1]).join(', ');
const topOk = top === 'Sirius, Canopus, Rigil Kentaurus, Arcturus, Vega, Capella, Rigel, Procyon'; if (!topOk) fail++;
console.log(`${topOk ? 'OK  ' : 'FAIL'} sao sáng nhất: ${top}`);
// Bắc Cực đêm vùng cực: Mặt Trời chỉ ló vài phút vẫn phải báo mọc và lặn
const sr = A.sunRiseSet(Date.UTC(2026, 11, 21), 67.40, 0), srOk = !!(sr.rise && sr.set); if (!srOk) fail++;
console.log(`${srOk ? 'OK  ' : 'FAIL'} mọc/lặn sát vòng cực 67.40 N`);
// Giới hạn sai số la bàn — [loại, Error, vĩ độ, vượt?, giới hạn]
for (const [ty, e, la, over, lim] of [['gyro', 0.7, 0, false, 0.75], ['gyro', -0.8, 0, true, 0.75], ['gyro', 1.4, -60, false, 1.5], ['gyro', 3, 61, false, null],
  ['gyro', 0.754, 0, false, 0.75], ['gyro', 0.756, 0, true, 0.75], ['mag', 5.004, 10, false, 5], ['mag', 5, 10, false, 5], ['mag', -5.1, 10, true, 5], ['mag', 6, 70, true, 5]]) {
  const r = A.compassLimit(ty, e, la);
  const ok = r.over === over && (lim === null ? r.limit === null : Math.abs(r.limit - lim) < 1e-6); if (!ok) fail++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} giới hạn ${ty} error ${e} lat ${la}: ${r.over ? 'vượt' : 'không vượt'}`);
}
// Mặt Trời mọc/lặn so với USNO (aa.usno.navy.mil, lấy 2026-12-23) — [ngày địa phương, lat, lon, múi giờ, mọc, lặn]
const hm = ms => new Date(ms + 30000).toISOString().slice(11, 16);
for (const [d, la, lo, z, rise, set] of [['2026-12-23', 10.75, 106.7, 7, '06:07', '17:37'], ['2026-06-21', 51.4779, 0, 0, '03:43', '20:21'], ['2026-12-23', -33.87, 151.21, 10, '04:42', '19:06'], ['2027-12-01', 66, 25, 2, '10:06', '14:12']]) {
  const s = A.sunRiseSet(Date.parse(d) - z * 36e5, la, lo), got = hm(s.rise + z * 36e5) + ' ' + hm(s.set + z * 36e5);
  const ok = got === rise + ' ' + set; if (!ok) fail++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} mọc/lặn ${d} ${la},${lo}: ${got} (USNO ${rise} ${set})`);
}

// New Moon — Meeus ex.49.a: JDE 2443192.65118 (1977-02-18 03:37:42 TD); app dùng ΔT cố định nên so theo JDE
const nmJde = A.jdFromDate(new Date(A.moonAge(new Date('1977-02-25T00:00:00Z')).newMoon)) + A.DELTA_T / 86400, nmMin = (nmJde - 2443192.65118) * 1440;
if (Math.abs(nmMin) > 2) fail++;
console.log(`${Math.abs(nmMin) > 2 ? 'FAIL' : 'OK  '} New Moon 1977-02-18: lệch ${nmMin.toFixed(2)} phút`);

// ---------- Thử ngẫu nhiên: quy tắc phải đúng với MỌI vị trí, thời điểm (hạt giống cố định nên lần nào chạy cũng như nhau) ----------
let seed = 20270102;
const rnd = (a, b) => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return a + ((x ^ (x >>> 14)) >>> 0) / 4294967296 * (b - a); };
const pick = arr => arr[Math.floor(rnd(0, arr.length))];
const S = d => Math.sin(d * Math.PI / 180), C = d => Math.cos(d * Math.PI / 180);
const wrap = d => ((d % 360) + 540) % 360 - 180; // hiệu hai góc, −180…180
const dir = (az, alt) => [C(alt) * S(az), C(alt) * C(az), S(alt)]; // Đông, Bắc, đỉnh đầu
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 180 / Math.PI; // góc giữa hai hướng (độ, khi nhỏ); không vướng lúc sát thiên đỉnh
const LATS = [0, 90, -90, 89.9999, -89.9999, 66.56, -23.44], LONS = [0, 180, -180, 179.9999, -179.9999];
function every(label, n, gen, bad) { // bad(ca thử) trả về chuỗi mô tả lỗi, hoặc '' nếu đúng
  for (let i = 0; i < n; i++) { const c = gen(), why = bad(c); if (why) { fail++; return console.log(`FAIL ${label}: ${why} — ca thử ${JSON.stringify(c)}`); } }
  console.log(`OK   ${label} (${n} ca)`);
}
const place = () => ({ id: pick(A.BODIES).id, t: Math.round(rnd(Date.UTC(2020, 0, 1), Date.UTC(2040, 0, 1))), lat: rnd(0, 1) < 0.3 ? pick(LATS) : rnd(-90, 90), lon: rnd(0, 1) < 0.3 ? pick(LONS) : rnd(-180, 180) });
const go = (c, lat = c.lat, lon = c.lon, t = c.t) => A.compute(c.id, new Date(t), lat, lon);
const geo = r => r.hcGeo === undefined ? r.hc : r.hcGeo; // Mặt Trăng: độ cao trước khi sửa parallax

every('Zn 0…360, Hc −90…90', 3000, place, c => { const r = go(c); return r.zn >= 0 && r.zn < 360 && r.hc >= -90 && r.hc <= 90 ? '' : `Zn ${r.zn} Hc ${r.hc}`; });
// Cách tính thứ hai, không dùng LHA hay arctan: chiếu véctơ của thiên thể lên trục Đông, Bắc, đỉnh đầu
every('Zn, Hc khớp cách tính bằng véctơ', 3000, place, c => {
  const r = go(c), th = r.ghaAries + c.lon, s = [C(r.dec) * C(r.ra), C(r.dec) * S(r.ra), S(r.dec)];
  const v = [dot(s, [-S(th), C(th), 0]), dot(s, [-S(c.lat) * C(th), -S(c.lat) * S(th), C(c.lat)]), dot(s, [C(c.lat) * C(th), C(c.lat) * S(th), S(c.lat)])];
  const d = gap(dir(r.zn, geo(r)), v); return d < 1e-5 ? '' : `lệch ${d}°`;
});
every('kinh độ cộng 360° không đổi kết quả', 1000, place, c => { const a = go(c), b = go(c, c.lat, c.lon + 360), d = gap(dir(a.zn, a.hc), dir(b.zn, b.hc)); return d < 1e-5 ? '' : `lệch ${d}°`; });
every('1 phút trời quay không quá 0.27°', 1000, place, c => { const a = go(c), b = go(c, c.lat, c.lon, c.t + 60000), d = gap(dir(a.zn, geo(a)), dir(b.zn, geo(b))); return d < 0.27 ? '' : `nhảy ${d}°`; });
every('parallax chỉ hạ Mặt Trăng, không quá HP', 500, () => ({ ...place(), id: 'moon' }), c => { const r = go(c), p = r.hcGeo - r.hc; return p > -1e-9 && p <= r.hp + 1e-9 ? '' : `hạ ${p}°, HP ${r.hp}°`; });
every('Bearing + Error = Zn, Error trong (−180, 180]', 3000, () => ({ zn: rnd(0, 1) < 0.3 ? pick([0, 0.01, 359.99, 180]) : rnd(0, 360), brg: rnd(0, 1) < 0.3 ? pick([0, 360, 359.99, 180]) : rnd(0, 360) }), c => {
  const e = A.compassError(c.zn, c.brg); return e > -180 && e <= 180 && Math.abs(wrap(c.brg + e - c.zn)) < 1e-9 ? '' : `Error ${e}`; });
every('lúc mọc/lặn mép trên Mặt Trời ở chân trời', 40, () => ({ t: Math.round(rnd(Date.UTC(2020, 0, 1), Date.UTC(2040, 0, 1))), lat: rnd(-60, 60), lon: rnd(-180, 180) }), c => {
  const s = A.sunRiseSet(c.t, c.lat, c.lon); if (!s.rise || !s.set) return 'thiếu giờ mọc hoặc lặn';
  for (const k of ['rise', 'set']) { const h = ms => { const r = A.compute('sun', new Date(ms), c.lat, c.lon); return r.hc + r.sd + 34 / 60; }; if (Math.abs(h(s[k])) > 0.01 || (h(s[k] + 60000) > h(s[k])) !== (k === 'rise')) return `${k} sai`; }
  return ''; });
// Amplitude — ví dụ trong Bowditch, chương Azimuths and Amplitudes: Lat 51°24.6′N, Dec 19°40.4′N, Mặt Trời lặn
// celestial horizon: W 32.6° N; visible horizon: Table 23 sửa 1.1° → W 33.7° N. Số trong sách tra bảng rồi nội suy nên cho lệch 0.1°
const bw = h => A.amplitude(19 + 40.4 / 60, 51 + 24.6 / 60, false, h);
check('Amplitude celestial', bw(0).amp, 32.6, 0.1); check('Amplitude visible', bw(-0.7).amp, 33.7, 0.1); check('Amplitude lặn → Zn', bw(0).zn, 302.6, 0.1);
check('Amplitude mọc, Dec S', A.amplitude(-23.4, 0, true, 0).zn, 113.4, 1e-6);
const noAmp = A.amplitude(20, 75, true, 0) === null && A.amplitude(0, 90, true, 0) === null; if (!noAmp) fail++;
console.log(`${noAmp ? 'OK  ' : 'FAIL'} Mặt Trời không mọc/lặn → không có Amplitude`);
// Tìm lúc tâm Mặt Trời ở đúng độ cao đã chọn rồi so với Zn tính theo góc giờ (cách khác hẳn công thức Amplitude)
every('Amplitude khớp Zn lúc Mặt Trời ở chân trời', 200, () => ({ t: Math.round(rnd(Date.UTC(2020, 0, 1), Date.UTC(2040, 0, 1))), lat: rnd(-60, 60), lon: rnd(-180, 180), h: pick([0, -0.7]), rise: rnd(0, 1) < 0.5 }), c => {
  const at = ms => A.compute('sun', new Date(ms), c.lat, c.lon), n = c.t + wrap(-at(c.t).lha) / 15 * 36e5; // n = lúc Mặt Trời qua kinh tuyến
  let up = n, dn = n + (c.rise ? -12 : 12) * 36e5; for (let i = 0; i < 40; i++) { const m = (up + dn) / 2; if (at(m).hc > c.h) up = m; else dn = m; }
  const r = at(up), a = A.amplitude(r.dec, c.lat, c.rise, c.h); return a && Math.abs(r.hc - c.h) < 1e-3 && Math.abs(wrap(a.zn - r.zn)) < 0.005 ? '' : `Amplitude ${a && a.zn}, Zn ${r.zn}, Hc ${r.hc}`; });
// Chữ hiện trên màn hình: lấy đúng hàm trong index.html ra thử, đọc ngược lại phải ra số cũ
const src = require('fs').readFileSync(__dirname + '/index.html', 'utf8'), show = new Function(src.match(/function dm\(x[\s\S]*?\n  }/)[0] + src.match(/const zn1 = .*\s*const zn2 = .*/)[0] + '\nreturn { dm, zn1, zn2 };')();
every('độ-phút và Zn hiện đúng, không có 60.0′ hay 360°', 5000, () => ({ x: rnd(0, 1) < 0.3 ? pick([0, 59.9999, 359.9999, 359.95, 359.949, 359.995, 359.9949, 9.99999]) : rnd(0, 360) }), c => {
  const s = show.dm(c.x), m = s.match(/^(\d+)°(\d\d\.\d)′$/), z = show.zn1(c.x), y = show.zn2(c.x);
  return m && +m[1] < 360 && +m[2] < 60 && Math.abs(wrap(+m[1] + m[2] / 60 - c.x)) <= 0.0501 / 60 && /^\d{3}\.\d$/.test(z) && +z < 360 && Math.abs(wrap(z - c.x)) <= 0.0501 && /^\d+\.\d\d$/.test(y) && +y < 360 && Math.abs(wrap(y - c.x)) <= 0.00501 ? '' : `${s} / ${z} / ${y}`; });

// Số phiên bản phải giống nhau ở 3 chỗ, nếu không app offline hỏng hoặc thanh cập nhật hiện hoài
const fs = require('fs'), rd = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
const vs = [rd('sw.js').match(/VERSION = 'azimuth-v(\d+)'/)[1], rd('index.html').match(/APP_VER = 'azimuth-v(\d+)'/)[1], rd('index.html').match(/astro\.js\?v=(\d+)"/)[1]];
if (new Set(vs).size > 1) fail++;
console.log(`${new Set(vs).size > 1 ? 'FAIL' : 'OK  '} phiên bản sw.js / APP_VER / ?v= : ${vs.join(' / ')}`);

console.log(fail ? `\n${fail} FAIL` : '\nTẤT CẢ ĐẠT');
process.exit(fail ? 1 : 0);
