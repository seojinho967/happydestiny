/* 사주 계산 엔진: 만세력 라이브러리(Manse) 위에 용신 판정, 합충, 연도별 지수를 얹는다. */
const Engine = (() => {
  const M = typeof Manse !== 'undefined' ? Manse : globalThis.Manse;
  const HS = '갑을병정무기경신임계', HH = '甲乙丙丁戊己庚辛壬癸', BS = '자축인묘진사오미신유술해', BH = '子丑寅卯辰巳午未申酉戌亥';
  const EL = '목화토금수', EH = '木火土金水';
  const sEl = s => '목목화화토토금금수수'[HS.indexOf(s)], bEl = b => '수토목목토화화토금금토수'[BS.indexOf(b)];
  const sh = s => HH[HS.indexOf(s)], bh = b => BH[BS.indexOf(b)], hj = g => sh(g[0]) + bh(g[1]);
  // 지장간 비중(목화토금수)
  const MIX = { 자: [0, 0, 0, 0, 1], 축: [0, 0, .7, .1, .2], 인: [.7, .2, .1, 0, 0], 묘: [1, 0, 0, 0, 0], 진: [.18, 0, .7, 0, .12], 사: [0, .7, .1, .2, 0], 오: [0, .8, .2, 0, 0], 미: [.12, .18, .7, 0, 0], 신: [0, 0, .1, .7, .2], 유: [0, 0, 0, 1, 0], 술: [0, .12, .7, .18, 0], 해: [.3, 0, 0, 0, .7] };
  const pair = (L, a, b) => L.some(x => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a));
  const CH = ['자오', '축미', '인신', '묘유', '진술', '사해'], HA = ['자축', '인해', '묘술', '진유', '사신', '오미'], WJ = ['자미', '축오', '인유', '묘신', '진해', '사술'], HY = ['인사', '사신', '축술', '술미', '자묘'], SELF = '진오유해';
  const T3 = [['신자진', '수'], ['해묘미', '목'], ['인오술', '화'], ['사유축', '금']], B3 = [['인묘진', '목'], ['사오미', '화'], ['신유술', '금'], ['해자축', '수']];
  const SC = ['갑경', '을신', '병임', '정계'], SH = ['갑기', '을경', '병신', '정임', '무계'];
  const grp = b => T3.find(t => t[0].includes(b))[0];
  const yeokma = b => ({ 신자진: '인', 인오술: '신', 사유축: '해', 해묘미: '사' })[grp(b)];
  const dohwa = b => ({ 신자진: '유', 인오술: '묘', 사유축: '오', 해묘미: '자' })[grp(b)];
  const hwagae = b => ({ 신자진: '진', 인오술: '술', 사유축: '축', 해묘미: '미' })[grp(b)];
  const cheon = d => ({ 갑: '축미', 무: '축미', 경: '축미', 을: '자신', 기: '자신', 병: '해유', 정: '해유', 신: '인오', 임: '사묘', 계: '사묘' })[d];
  const un = (d, b) => {
    const st = { 갑: '해', 을: '오', 병: '인', 정: '유', 무: '인', 기: '유', 경: '사', 신: '자', 임: '신', 계: '묘' }[d];
    const i = BS.indexOf(b), j = BS.indexOf(st), yang = HS.indexOf(d) % 2 === 0;
    return ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'][((yang ? i - j : j - i) + 24) % 12];
  };
  const TG = (d, s) => M.getTenGod(d, s), BG = (d, b) => M.getBranchTenGod(d, b);
  const gz = y => { const i = ((y - 4) % 60 + 60) % 60; return HS[i % 10] + BS[i % 12]; };
  const KS = 'bwvpcmrojisehknt'; // 분야 기호
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* 용신: 억부(신강·신약) + 조후(계절) + 과다·부족을 더한 오행 가중치(-8~8) */
  function yongsin(ps, dm, override) {
    const p = [0, 0, 0, 0, 0];
    ps.forEach((x, i) => { if (i !== 2) p[EL.indexOf(sEl(x[0]))] += 1; const w = [1, 2.6, 1.4, 1.1][i]; MIX[x[1]].forEach((v, k) => p[k] += v * w); });
    const tot = p.reduce((a, b) => a + b, 0), sh_ = p.map(v => v / tot), me = EL.indexOf(sEl(dm));
    const sup = sh_[me] + sh_[(me + 4) % 5], strong = sup >= .47;
    const label = sup >= .62 ? '신강' : sup >= .47 ? '중화에 가까운 신강' : sup >= .33 ? '중화에 가까운 신약' : '신약';
    let W = [0, 1, 2, 3, 4].map(k => { // k: 일간 기준 0비겁 1식상 2재 3관 4인
      const e = (me + k) % 5; let v = strong ? [-5, 4, 4.5, 2.5, -5][k] : [5, -2.5, -4, -4, 6.5][k];
      v -= (sh_[e] - .2) * 11; return [e, v];
    }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const mb = ps[1][1], hot = '사오미'.includes(mb), cold = '해자축'.includes(mb);
    const k = !strong && ((hot && me === 1) || (cold && me === 4)) ? .2 : 1; // 약한 火(여름)·水(겨울) 일간은 조후를 줄여 본다
    if (hot) { W[4] += 5 * k; W[1] -= 4 * k; W[3] += 1.5 * k; } if (cold) { W[1] += 5 * k; W[4] -= 4 * k; W[0] += 1.5 * k; }
    if (override && EL.includes(override)) { const y = EL.indexOf(override); W = [0, 0, 0, 0, 0]; W[y] = 8; W[(y + 4) % 5] = 5; W[(y + 3) % 5] = -6; W[(y + 2) % 5] = -4; W[(y + 1) % 5] = 0; }
    const mx = Math.max(...W.map(Math.abs)); W = W.map(v => Math.round(v / mx * 80) / 10);
    const ord = [0, 1, 2, 3, 4].sort((a, b) => W[b] - W[a]);
    return { W, share: sh_, sup, strong, label, hot, cold, yong: ord[0], hui: ord[1], gi: ord[4], ord };
  }

  // 그때의 표준시 기준 경도(1908.4~1911, 1954.3.21~1961.8.9는 127.5°). 출생지 보정을 끄면 서머타임만 뺀 표준시가 된다.
  const stdLon = s => { const k = s.year * 1e4 + s.month * 100 + s.day; return (k >= 19080401 && k < 19120101) || (k >= 19540321 && k < 19610810) ? 127.5 : 135; };
  function chart(q) {
    const lunar = q.cal !== 'solar', b = { year: q.y, month: q.m, day: q.d, hour: q.unknown ? 12 : q.h, minute: q.unknown ? 0 : q.mi, isLunar: lunar, isLeapMonth: q.cal === 'leap', gender: q.sex };
    const sol = lunar ? M.lunarToSolar(q.y, q.m, q.d, q.cal === 'leap') : { year: q.y, month: q.m, day: q.d };
    const std = { dayBoundary: q.jasi || 'jasi', trueSolarTime: { longitude: stdLon(sol), applyEquationOfTime: false } };
    const opt = q.solarTime !== false && !q.unknown ? { ...std, trueSolarTime: { longitude: q.lon || 127.5 } } : std;
    const r = M.calculateFourPillars({ ...b, ...opt }), r0 = M.calculateFourPillars({ ...b, ...std }), o = r.toObject(), o0 = r0.toObject();
    let ps = [o.year, o.month, o.day, o.hour]; if (q.unknown) ps = ps.slice(0, 3);
    const lun = M.solarToLunar(sol.year, sol.month, sol.day), l = r.luckPillars;
    const st = new Date(Date.UTC(sol.year + l.startYears, sol.month - 1 + l.startMonths, sol.day + l.startDays));
    const c = { q, ps, dm: o.day[0], sol, lunar: lun, void: r.voidBranches, fwd: l.forward, start: [l.startYears, l.startMonths, l.startDays], dy: st.getUTCFullYear(), dmon: st.getUTCMonth() + 1 };
    c.luck = l.pillars.map((p, i) => ({ y: c.dy + i * 10, age: l.startYears + i * 10, g: p.korean }));
    c.ys = yongsin(ps, c.dm, q.yong); c.W = c.ys.W; c.female = q.sex === 'female';
    c.std = o0; c.notes = [];
    if (!q.unknown && (o0.hour !== o.hour || o0.day !== o.day)) c.notes.push(`출생지 시각 보정 여부에 따라 ${o0.day !== o.day ? '일주' : '시주'}가 달라집니다. 보정하지 않으면 ${hj(o0.day)}일 ${hj(o0.hour)}시입니다. 정확한 출생 시각을 확인해 주십시오.`);
    else if (!q.unknown) { const t = d => { let mm = q.h * 60 + q.mi + d; if (mm < 0 || mm > 1439) return null; try { const x = M.calculateFourPillars({ ...b, hour: Math.floor(mm / 60), minute: mm % 60, ...opt }).toObject(); return x.day + x.hour; } catch (e) { return null; } }, me = o.day + o.hour; if ([t(-15), t(15)].some(x => x && x !== me)) c.notes.push('출생 시각이 시(時)의 경계에서 15분 이내입니다. 기록이 조금만 달라도 시주가 바뀔 수 있습니다.'); }
    if (q.cal === 'lunar') { try { const x = M.lunarToSolar(q.y, q.m, q.d, true); c.notes.push(`${q.y}년에는 윤${q.m}월이 있었습니다. 윤달생이면 양력 ${x.year}년 ${x.month}월 ${x.day}일이 되어 사주가 달라집니다.`); } catch (e) { /* 윤달 없음 */ } }
    if (q.unknown) c.notes.push('태어난 시각을 모르므로 연·월·일 여섯 글자로 풀이하였으며, 대운 시작은 정오 출생으로 가정하였습니다.');
    return c;
  }
  const wS = (c, s) => c.W[EL.indexOf(sEl(s))], wB = (c, b) => MIX[b].reduce((a, v, k) => a + v * c.W[k], 0);

  /* 바깥에서 오는 간지 g와 원국의 관계. extra: 함께 작용하는 지지(대운 등) */
  function rel(c, g, extra) {
    const [s, b] = g, R = [], br = c.ps.map(p => p[1]);
    const set = new Set([...br, extra].filter(Boolean));
    for (const [L, k] of [[T3, '삼합'], [B3, '방합']]) for (const [t, e] of L) {
      const rest = [...t].filter(x => x !== b);
      if (t.includes(b) && rest.every(x => set.has(x)) && !(br.includes(b) && rest.every(x => br.includes(x)))) R.push({ k, e, t });
    }
    for (const t of ['축술미', '인사신']) if (t.includes(b) && [...t].filter(x => x !== b).every(x => set.has(x))) R.push({ k: '삼형', t });
    br.forEach((x, i) => {
      if (pair(CH, x, b)) R.push({ k: '충', i, x }); if (pair(HA, x, b)) R.push({ k: '합', i, x });
      if (pair(HY, x, b) && !R.some(r => r.k === '삼형' && r.t.includes(x))) R.push({ k: '형', i, x });
      if (x === b && SELF.includes(b)) R.push({ k: '자형', i, x }); if (pair(WJ, x, b)) R.push({ k: '원진', i, x });
      if (c.ps[i] === g) R.push({ k: '복음', i, x });
    });
    if (yeokma(br[0]) === b || yeokma(br[2]) === b) R.push({ k: '역마' }); if (dohwa(br[0]) === b || dohwa(br[2]) === b) R.push({ k: '도화' });
    if (cheon(c.dm).includes(b)) R.push({ k: '귀인' }); if (c.void.includes(b)) R.push({ k: '공망' });
    c.ps.forEach((p, i) => { if (pair(SC, p[0], s)) R.push({ k: '간충', i, x: p[0] }); if (pair(SH, p[0], s)) R.push({ k: '간합', i, x: p[0] }); });
    return R;
  }
  function raw(c, g, dw) {
    const R = rel(c, g, dw && dw[1]); let v = wS(c, g[0]) + wB(c, g[1]) * 1.3 + (dw ? (wS(c, dw[0]) + wB(c, dw[1])) * .35 : 0);
    const has = (k, i) => R.some(r => r.k === k && (i === undefined || r.i === i));
    for (const r of R) {
      if (r.k === '삼합' || r.k === '방합') v += c.W[EL.indexOf(r.e)] * (r.k === '삼합' ? .7 : .5);
      if (r.k === '충') v -= [1.5, 2.5, 3, 1][r.i]; if (r.k === '삼형') v -= 2.5; if (r.k === '형') v -= 1.5; if (r.k === '합' && r.i === 2) v += 1.5; if (r.k === '귀인') v += 1;
    }
    const a = TG(c.dm, g[0]), b = BG(c.dm, g[1]), f = m => (m[a] || 0) + (m[b] || 0) * 1.1, md = clamp(v / 9, -1.6, 1.6), t = {};
    t.b = f({ 정재: 1.5, 편재: 1.4, 식신: 1.2, 상관: .8, 비견: -.6, 겁재: -1.2, 편관: -.6 }) + md * 1.3;
    t.w = f(c.female ? { 정관: 1.5, 편관: .8, 상관: -1.1, 정재: .4, 편재: .3, 비견: -.4, 겁재: -.6 } : { 정재: 1.5, 편재: 1, 식신: .4, 비견: -.7, 겁재: -1.1, 정관: .3 })
      + (has('합', 2) ? 1.8 : 0) + (has('삼합') ? 1.2 : 0) - (has('충', 2) ? 2.2 : 0) - (has('형', 2) ? .8 : 0) - (has('원진', 2) ? .9 : 0) + (has('도화') ? .6 : 0) + (has('간합', 2) ? 1.2 : 0) + md * .6;
    t.v = (has('역마') ? 1.8 : 0) + (has('충') ? 1.2 : 0) + f({ 정인: .7, 편인: .5, 정재: .3, 편재: .4, 겁재: -.4 }) + md * 1.2 - (has('삼형') ? 1 : 0);
    t.p = f({ 정관: 1.6, 편관: .9, 정인: 1.2, 편인: .7, 상관: -1.4, 겁재: -.6, 정재: .4, 식신: .2 }) + (has('귀인') ? .6 : 0) + md * 1.1;
    t.c = R.reduce((q, r) => q + ({ 충: [1.2, 1.8, 2.2, 1][r.i], 형: 1, 삼형: 2.6, 자형: .7, 복음: 1, 원진: .6, 간충: .6 }[r.k] || 0), 0) - md * 1.6;
    // 많이 묻는 분야
    const land = '진술축미'.includes(g[1]) ? 1 : 0, any = k => R.filter(r => r.k === k).length;
    t.m = f({ 정재: 1.4, 편재: 1.6, 식신: 1, 상관: .6, 비견: -.7, 겁재: -1.5, 편관: -.4 }) + md * 1.4 - (has('삼형') ? .8 : 0);
    t.r = f(c.female ? { 정관: 1.4, 편관: 1, 식신: .4, 비견: -.4, 겁재: -.6 } : { 정재: 1.4, 편재: 1.2, 식신: .5, 비견: -.5, 겁재: -.9 }) + (has('도화') ? 1.5 : 0) + (has('합', 2) ? 1.6 : 0) + (has('간합', 2) ? 1 : 0) - (has('원진', 2) ? .8 : 0) - (has('충', 2) ? 1 : 0) + md * .5;
    t.j = f({ 정관: 1.5, 편관: .7, 정인: 1, 편인: .6, 정재: .6, 편재: .4, 식신: .3, 겁재: -.8 }) + (has('귀인') ? .9 : 0) - (has('충', 2) ? .4 : 0) + md * 1.1;
    t.o = f({ 정관: 1.3, 정인: .9, 편인: .5, 식신: .7, 정재: .6, 편재: .3, 편관: .2, 상관: -.7, 겁재: -.8 }) - (has('충', 1) ? 1 : 0) + (has('귀인') ? .5 : 0) - (has('삼형') ? .8 : 0) + md * 1.3;
    t.i = f({ 정관: .8, 편관: .6, 식신: .4, 상관: .5, 편재: .8, 정재: .6, 정인: .3 }) + (has('충', 1) ? 1.5 : 0) + (has('역마') ? 1.5 : 0) + (has('귀인') ? .6 : 0) - (has('삼형') ? .6 : 0) + md * 1.1;
    t.s = f({ 정인: 1.7, 편인: 1.2, 정관: .8, 식신: .7, 편재: -1, 정재: -.7, 겁재: -.3 }) + (has('귀인') ? .7 : 0) - (has('충', 2) ? .6 : 0) + md * .8;
    t.e = f({ 정인: 1.3, 편인: .8, 정재: 1, 편재: .9, 겁재: -1.2, 상관: -.3 }) + land * .7 + (has('역마') ? .4 : 0) - (has('삼형') ? 1.8 : 0) - any('형') * .5 + md * 1.1;
    t.h = f({ 식신: .7, 정인: .8, 편관: -1.1, 상관: -.4, 겁재: -.4 }) - (has('충', 2) ? 1.8 : 0) - (has('충') ? .6 : 0) - (has('삼형') ? 1.6 : 0) - any('형') * .5 - any('자형') * .4 + md * 1.9;
    t.k = f(c.female ? { 식신: 1.5, 상관: 1.1, 편인: -.9, 정인: -.4, 정재: .4 } : { 정관: 1.4, 편관: 1.1, 상관: -.9, 식신: -.3, 정재: .4 }) + (has('합', 3) ? 1.5 : 0) - (has('충', 3) ? 1.5 : 0) - (has('원진', 3) ? .7 : 0) + md * .7;
    t.n = f({ 정인: .8, 편인: .4, 비견: .4, 식신: .5, 정관: .4, 겁재: -.8, 상관: -.6, 편관: -.4 }) + (has('귀인') ? 1.8 : 0) + any('합') * .8 - any('충') * .7 - any('형') * .5 - any('원진') * .6 + md * .7;
    t.t = f({ 편재: .8, 식신: .5, 상관: .6, 편인: .6, 편관: .3 }) + (has('역마') ? 2.4 : 0) + (has('충') ? .8 : 0) - (has('삼형') ? .8 : 0) + md * .7;
    return { g, v, t, R, a, b };
  }
  /* 해당 연도의 대운: 하반기에 바뀌면 그해는 이전 대운으로 계산 */
  function dwAt(c, y) {
    let i = -1; c.luck.forEach((l, k) => { if (l.y <= y) i = k; }); if (i < 0) return [null, '—'];
    const ch = c.luck[i].y === y, cur = ch && c.dmon >= 7 ? c.luck[i - 1] : c.luck[i];
    return [cur ? cur.g : null, ch ? (i ? c.luck[i - 1].g : '') + '→' + c.luck[i].g : c.luck[i].g];
  }
  const Z = a => { const u = a.reduce((x, y) => x + y, 0) / a.length, s = Math.sqrt(a.reduce((x, y) => x + (y - u) ** 2, 0) / a.length) || 1; return x => (x - u) / s; };
  const star = z => z >= 1.15 ? 5 : z >= .4 ? 4 : z > -.55 ? 3 : z > -1.2 ? 2 : 1;
  const grade = x => x >= 80 ? '매우 좋음' : x >= 68 ? '좋음' : x >= 56 ? '보통' : x >= 46 ? '주의' : '신중';
  /* 0~99세 전체. 종합 지수는 평생 안의 상대값, 별점은 기준연도 전후 40년 안의 상대값 */
  function life(c, base) {
    const all = []; for (let y = c.sol.year; y <= c.sol.year + 99; y++) { const [d, dw] = dwAt(c, y); all.push({ y, age: y - c.sol.year, dw, ...raw(c, gz(y), d) }); }
    const fz = Z(all.map(r => r.v)); let sub = all.filter(r => r.y >= base - 7 && r.y <= base + 33); if (sub.length < 15) sub = all.slice(-41);
    const tz = {}; for (const k of KS) tz[k] = Z(sub.map(r => r.t[k]));
    return all.map(r => { const score = Math.round(clamp(62 + 11.5 * fz(r.v), 30, 93)), s = {}; for (const k of KS) s[k] = star(tz[k](r.t[k])); return { ...r, score, grade: grade(score), s }; });
  }
  /* 절기 기준 12개월: 간지, 시작일, 상대 평가 */
  function months(c, y) {
    const t = i => i < 24 ? M.getSolarTerm(y, i).date : M.getSolarTerm(y + 1, i - 24).date, k = d => new Date(+d + 324e5), f = d => `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
    const ys = HS.indexOf(gz(y)[0]), first = (ys % 5) * 2 + 2;
    const L = Array.from({ length: 12 }, (_, i) => { const a = k(t(2 + i * 2)), z = new Date(+k(t(4 + i * 2)) - 864e5); return { range: f(a) + '~' + f(z), ...raw(c, HS[(first + i) % 10] + BS[(2 + i) % 12], gz(y)) }; });
    const z = Z(L.map(x => x.v)); return L.map(x => ({ ...x, grade: grade(62 + 12 * z(x.v)) }));
  }
  const ipchun = y => { const d = new Date(+M.getSolarTerm(y, 2).date + 324e5); return `${y}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };
  return { HS, BS, EL, EH, MIX, sEl, bEl, sh, bh, hj, un, TG, BG, yeokma, dohwa, hwagae, cheon, chart, rel, raw, life, months, ipchun, gz, wS, wB, grade, yongsin };
})();
if (typeof module !== 'undefined') module.exports = Engine;
