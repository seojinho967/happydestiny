/* 화면: 사람 목록, 입력, 풀이 탭, 저장 */
{
  const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), rich = s => esc(s).split('**').map((x, i) => i % 2 ? `<b>${x}</b>` : x).join('');
  const E = Engine, KEY = 'pyeongsaeng-saju-v1';
  const PLACES = [['서울', 126.98], ['인천', 126.7], ['수원·경기 남부', 127.03], ['의정부·경기 북부', 127.05], ['춘천', 127.73], ['강릉', 128.88], ['원주', 127.92], ['청주', 127.49], ['충주', 127.93], ['대전', 127.38], ['세종', 127.29], ['천안', 127.15], ['전주', 127.15], ['군산', 126.74], ['광주', 126.85], ['목포', 126.39], ['여수·순천', 127.66], ['대구', 128.6], ['영천', 128.94], ['경주', 129.22], ['포항', 129.34], ['안동', 128.73], ['구미', 128.34], ['부산', 129.08], ['울산', 129.31], ['창원·마산', 128.68], ['진주', 128.11], ['제주', 126.53], ['평양', 125.75], ['직접 입력', 0]];
  // 직접 입력한 지역 이름에서 경도를 찾는다(시·군 중심의 대략값, 0.1°는 24초 차이).
  const TOWN = '성남127.14 용인127.18 고양126.83 파주126.78 김포126.72 부천126.77 안산126.83 안양126.95 시흥126.8 광명126.86 화성126.83 평택127.11 오산127.08 이천127.44 여주127.64 안성127.28 하남127.21 구리127.13 남양주127.22 양평127.49 가평127.51 포천127.2 동두천127.06 양주127.05 연천127.07 과천126.99 군포126.94 의왕126.97 수원127.03 의정부127.03 강화126.49 속초128.59 동해129.11 삼척129.17 태백128.99 홍천127.89 횡성127.98 영월128.46 평창128.39 정선128.66 철원127.31 화천127.71 양구127.99 인제128.17 양양128.62 제천128.19 보은127.73 옥천127.57 영동127.78 증평127.58 진천127.44 괴산127.79 음성127.69 단양128.37 공주127.12 보령126.61 아산127 서산126.45 논산127.1 계룡127.25 당진126.65 금산127.49 부여126.91 서천126.69 청양126.8 홍성126.66 예산126.85 태안126.3 익산126.96 정읍126.86 남원127.39 김제126.88 완주127.16 진안127.42 무주127.66 장수127.52 임실127.29 순창127.14 고창126.7 부안126.73 나주126.71 광양127.7 여수127.66 순천127.49 담양126.99 곡성127.29 구례127.46 고흥127.28 보성127.08 화순126.99 장흥126.91 강진126.77 해남126.6 영암126.7 무안126.48 함평126.52 영광126.51 장성126.78 완도126.76 진도126.26 신안126.38 김천128.11 영주128.62 상주128.16 문경128.19 경산128.74 의성128.7 청송129.06 영양129.11 영덕129.37 청도128.73 고령128.26 성주128.28 칠곡128.4 예천128.45 봉화128.73 울진129.4 울릉130.91 군위128.57 통영128.43 사천128.06 김해128.89 밀양128.75 거제128.62 양산129.04 의령128.26 함안128.41 창녕128.49 남해127.89 하동127.75 산청127.87 함양127.73 거창127.91 합천128.17 창원128.68 마산128.57 진해128.71 서귀포126.56 개성126.55 함흥127.54 원산127.44 신의주124.4 청진129.78 해주125.71'.split(' ').map(x => [x.replace(/[\d.]+$/, ''), +x.match(/[\d.]+$/)[0]]);
  const ALL = [...PLACES.filter(x => x[1] && !/·/.test(x[0])), ...TOWN];
  function lonOf(t) {
    t = t.trim(); if (/고성/.test(t)) return /강원/.test(t) ? 128.47 : /경남|경상남/.test(t) ? 128.32 : 0;
    if (/경기/.test(t) && /광주/.test(t)) return 127.26;
    for (const w of t.split(/[\s,]+/)) { const x = ALL.find(([n]) => w.startsWith(n) && /^(시|군|읍|도|특별시|광역시|특별자치시|특별자치도)?$/.test(w.slice(n.length))); if (x) return x[1]; }
    return 0;
  }
  const TABS = [['summary', '요약'], ['chart', '사주'], ['ziwei', '자미두수'], ['yuk', '육효'], ['nature', '성향'], ['career', '직업'], ['luck', '대운'], ['year', '올해'], ['life', '평생'], ['topics', '분야별'], ['ask', '질문'], ['match', '궁합'], ['days', '길일']];
  const SAMPLE = { id: 'sample', name: '홍길동', sample: true, sex: 'male', cal: 'solar', y: 1985, m: 3, d: 21, h: 10, mi: 20, place: '서울', lon: 126.98, marital: '' };
  const d0 = new Date(); const Y0 = d0.getFullYear() + (d0.getMonth() >= 9 ? 1 : 0); let S = { people: [], cur: null, year: Y0, topic: 'b' }, A = null, edit = null, timer;
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Array.isArray(v.people)) S = { ...S, people: v.people.map(clean).filter(Boolean), cur: v.cur }; } catch (e) { /* 저장소를 쓸 수 없으면 메모리에만 둔다 */ }
  function store() { try { localStorage.setItem(KEY, JSON.stringify({ people: S.people, cur: S.cur })); } catch (e) { say('이 화면에서는 명단이 저장되지 않습니다. 명단 저장으로 보관하십시오.'); } }
  function clean(p) { // 불러온 자료 검증
    if (!p || typeof p !== 'object') return null; const n = (v, a, b) => Number.isInteger(+v) && +v >= a && +v <= b ? +v : null, y = n(p.y, 1900, 2100), m = n(p.m, 1, 12), d = n(p.d, 1, 31); if (!y || !m || !d) return null;
    const lon = +p.lon >= 60 && +p.lon <= 180 ? +p.lon : 127.5, one = (v, L, x) => L.includes(v) ? v : x;
    return { id: String(p.id || Math.random().toString(36).slice(2)), name: String(p.name || '이름 없음').slice(0, 20), sex: one(p.sex, ['male', 'female'], 'female'), cal: one(p.cal, ['solar', 'lunar', 'leap'], 'solar'), y, m, d, h: n(p.h, 0, 23) ?? 12, mi: n(p.mi, 0, 59) ?? 0, unknown: !!p.unknown, place: String(p.place || '').slice(0, 30), lon, marital: one(p.marital, ['', 'single', 'married'], ''), solarTime: p.solarTime !== false, jasi: one(p.jasi, ['jasi', 'midnight', 'splitJasi'], 'jasi'), yong: one(p.yong, ['', ...E.EL], '') };
  }
  const list = () => S.people.length ? S.people : [SAMPLE], who = () => list().find(p => p.id === S.cur) || list()[0];
  function say(t, ms = 5000) { const m = $('msg'); m.textContent = t; m.hidden = false; clearTimeout(timer); if (ms) timer = setTimeout(() => m.hidden = true, ms); }
  const tag = c => c.fill && c.fill !== 'FFFFFF' ? `<span class="tag" style="background:#${c.fill}">${esc(c.t)}</span>` : rich(c.t);
  function html(bs) {
    bs = bs.filter(b => !b.doc); // 문서에만 넣는 내용
    let o = '', ul = false; for (const b of bs) { if (b.k !== 'li' && ul) { o += '</ul>'; ul = false; }
      if (b.k === 'h1') o += `<h2>${esc(b.t.replace(/^\d+\. /, ''))}</h2>`; if (b.k === 'h2') o += `<h3>${esc(b.t)}</h3>`; if (b.k === 'p') o += `<p${b.id ? ` id="${b.id}"` : ''}${b.small ? ' class="small"' : ''}>${rich(b.t)}</p>`; if (b.k === 'li') { if (!ul) { o += '<ul>'; ul = true; } o += `<li>${rich(b.t)}</li>`; }
      if (b.k === 'bars') o += b.rows.map(([n, v, l]) => `<div class="bn"><span>${esc(n)}</span><div class="bar"><i style="width:${v}%"></i></div><b>${esc(l)}</b></div>`).join('');
      if (b.k === 'table') { const c = i => (b.center || []).includes(i) ? ' class="c"' : ''; o += `<div class="scroll"><table class="${b.grid ? 'gr' : b.wide || (b.head && b.w.length > 2 && Math.max(...b.w) >= 3.4) ? 'st' : ''}" style="--mw:${b.grid ? b.w.length * 4.2 : b.w.length > 5 ? 38 : b.w.length > 2 ? 22 : 0}rem"><colgroup>${b.w.map(x => `<col style="width:${(x / b.w.reduce((m, n) => m + n, 0) * 100).toFixed(1)}%">`).join('')}</colgroup>${b.head ? `<thead><tr>${b.head.map((h, i) => `<th${c(i)}>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.rows.map(r => `<tr>${r.map((x, i) => `<td${c(i)}${b.head ? ` data-l="${esc(b.head[i])}"` : ''}><div>${typeof x === 'object' ? tag(x) : i === 0 && b.label ? `<b>${esc(x)}</b>` : rich(x)}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
    } return o + (ul ? '</ul>' : '');
  }
  const kin = a => { a.kin = S.people.filter(p => p.id !== a.q.id); return a; };
  const grade = r => `<span class="tag" style="background:#${Report.GC[r.grade]}">${r.grade}</span>`;
  function lifeView() {
    const chart = `<svg id="chart" role="img" aria-label="연도별 종합 지수 그래프"></svg><p class="small">파란색은 60점 이상, 빨간색은 60점 미만입니다. 본인의 평생 안에서 비교한 상대값입니다.</p>`;
    const ten = Report.model(A).filter((b, i, a) => { const h = a.findIndex(x => x.k === 'h1' && x.t.startsWith('8.')); const e = a.findIndex(x => x.k === 'h1' && x.t.startsWith('9.')); return i >= h && i < e; });
    return `<h2>평생 운세</h2><p><b>앞으로의 상승기는 ${A.hi.join('·')}년, 신중해야 할 해는 ${A.low.join('·')}년입니다.</b></p>${chart}${html(ten)}<h2>연도별 평생 운세표</h2><div class="rows">` + A.life.map(r => `<div class="row${r.y === A.year ? ' now' : ''}"${r.y === A.year ? ' id="nowrow"' : ''}><div><b>${r.y}</b><div class="s">만 ${r.age}세</div></div><div><span class="han">${E.hj(r.g)}</span> ${r.g} <span class="s">대운 ${r.dw}</span><div class="bar"><i class="${r.score < 60 ? 'lo' : ''}" style="width:${r.score}%"></i></div></div><div style="text-align:right"><b>${r.score}</b><br>${grade(r)}</div><div class="t s">${esc(Report.flow(r))}</div></div>`).join('') + '</div>';
  }
  const isM = k => !'bwvpc'.includes(k), tName = k => isM(k) ? More.name(k, A.sen) : A.TN[k], tLine = (k, r) => isM(k) ? More.line(k, r, A.c, A.sen) : Text.line(k, r, A.c, A.sen);
  let D = { y: 0, m: 0, k: 'v' }, X = { b: null, t: 'family', all: false, off: [] }, qg = '';
  const qk = x => x.q.replace(/\d/g, ''), qo = new Set(); // 펼친 질문을 기억해 연도를 바꿔도 유지한다
  function askView(n) {
    const L = More.faq(A), gs = [...new Set(L.map(x => x.g))]; if (!gs.includes(qg)) qg = '';
    const want = n ? gs.slice(0, n).map(g => L.find(x => x.g === g)) : L.filter(x => !qg || x.g === qg), all = want.every(x => qo.has(qk(x)));
    return `<h2>${n ? '많이 묻는 질문' : '많이 묻는 질문 ' + L.length + '가지'}</h2>` + (n ? '' : `<p>궁금한 질문을 누르면 답이 열립니다.</p><div class="seg"><button data-g="" aria-pressed="${!qg}">전체</button>${gs.map(g => `<button data-g="${g}" aria-pressed="${g === qg}">${More.QG[g]}</button>`).join('')}</div><p><button data-qa="${all ? 0 : 1}">${all ? '모두 접기' : '모두 펼치기'}</button></p>`) + '<div class="rows">' + want.map(x => `<details class="qa" data-q="${esc(qk(x))}"${qo.has(qk(x)) ? ' open' : ''}><summary>${esc(x.q)}</summary><p><b>${esc(x.a)}</b></p><p>${esc(x.r)}</p>${x.k && !(A.sen && 'roji'.includes(x.k)) ? `<button data-go="${x.k}">${esc(tName(x.k))} 연도별 보기</button>` : ''}</details>`).join('') + '</div>' + (n ? '<p><a href="#ask">질문 전체 보기</a></p>' : '');
  }
  const old = p => new Date().getFullYear() - p.y;
  const famOf = () => list().filter(p => !X.off.includes(p.id)).map(p => Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, A.year))));
  function famView() {
    const L = famOf(); return `<h2>가족 전체 궁합</h2><p>함께 볼 사람을 고르십시오.</p><div class="seg">${list().map(p => `<button data-f="${esc(p.id)}" aria-pressed="${!X.off.includes(p.id)}">${esc(p.name)}</button>`).join('')}</div>` + (L.length < 2 ? '<p>두 사람 이상을 고르십시오.</p>' : html(Nature.famBlocks(L)) + '<div class="seg"><button class="go" data-fx="pdf">가족 궁합 PDF 저장</button><button class="go" data-fx="word">가족 궁합 Word 저장</button></div>');
  }
  function matchView() {
    const sw = list().length > 1 ? `<div class="seg"><button data-md="0" aria-pressed="${!X.all}">두 사람</button><button data-md="1" aria-pressed="${X.all}">가족 전체</button></div>` : ''; return sw + (X.all && list().length > 1 ? famView() : pairView());
  }
  function pairView() {
    const L = list().filter(p => p.id !== A.q.id); if (!L.length) return '<h2>궁합</h2><p>비교할 사람이 없습니다. <b>새로 입력</b>에서 한 분을 더 등록하십시오.</p>';
    const p = L.find(x => x.id === X.b) || L[0], kid = old(p) < 19 || old(A.q) < 19; X.b = p.id; const TY = { love: '연인·부부', family: '가족', work: '동업·직장', friend: '친구' }; if (kid && (X.t === 'love' || X.t === 'work')) X.t = 'family';
    const B = Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, A.year))), r = More.match(A, B, X.t), ul = a => a.length ? `<ul>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p>특별히 두드러지는 점은 없습니다.</p>';
    return `<h2>${esc(A.q.name)} 님과 궁합 보기</h2><div class="g2 pickb"><div class="f"><label for="mb">상대</label><select id="mb">${L.map(x => `<option value="${esc(x.id)}"${x.id === p.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div><div class="f"><label for="mt">관계</label><select id="mt">${Object.entries(TY).filter(([k]) => !(kid && (k === 'love' || k === 'work'))).map(([k, n]) => `<option value="${k}"${k === X.t ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <div class="big"><b>${r.score}</b><span>점 · ${r.grade}</span></div><div class="bar"><i class="${r.score < 60 ? 'lo' : ''}" style="width:${r.score}%"></i></div><p style="margin-top:14px"><b>${esc(r.tip)}</b></p><h3>잘 맞는 점</h3>${ul(r.good)}<h3>배려할 점</h3>${ul(r.care)}<p class="small">궁합은 일간·일지·띠·용신을 견준 참고 자료입니다. 관계의 결정은 서로의 대화와 존중을 기준으로 하십시오.</p>`;
  }
  function dayView() {
    const n = new Date(); if (!D.y) D = { ...D, y: n.getFullYear(), m: n.getMonth() + 1 }; const ks = Object.keys(More.USE).filter(k => !(A.now.age < 19 && 'webj'.includes(k)) && !(A.sen && k === 'j')); if (!ks.includes(D.k)) D.k = ks[0];
    const L = More.days(A, D.y, D.m, D.k), from = D.y === n.getFullYear() && D.m === n.getMonth() + 1 ? n.getDate() : 1, best = L.filter(r => r.d >= from).sort((a, b) => b.v - a.v).slice(0, 5).map(r => r.d), td = More.days(A, n.getFullYear(), n.getMonth() + 1, 'n')[n.getDate() - 1], word = ['무리하지 말고 쉬어 가는 날', '말과 지출을 줄이는 날', '평소대로 차분히 보내는 날', '미뤄 둔 일을 하기 좋은 날', '중요한 일을 추진하기 좋은 날'];
    return `<h2>오늘의 운세</h2><div class="note"><b>${n.getMonth() + 1}월 ${n.getDate()}일(${td.wd}) ${E.hj(td.g)}일 ${Report.star(td.n)}</b><br>${word[td.n - 1]}입니다. ${esc(Text.KEY[td.x.a])}의 기운이 들어옵니다.</div><h2>좋은 날 고르기</h2><div class="seg">${ks.map(k => `<button data-u="${k}" aria-pressed="${k === D.k}">${More.USE[k]}</button>`).join('')}</div>
    <div class="yr mon"><button data-m="-1" aria-label="이전 달">‹</button><output>${D.y}년 ${D.m}월</output><button data-m="1" aria-label="다음 달">›</button></div><p><b>${More.USE[D.k]}에 좋은 날: ${best.sort((a, b) => a - b).map(d => d + '일').join(', ')}</b></p><div class="rows">` + L.map(r => `<div class="row${best.includes(r.d) ? ' now' : ''}"><div><b>${r.d}일 (${r.wd})</b><div class="s">음 ${r.lunar}</div></div><div><span class="han">${E.hj(r.g)}</span> ${r.g} <span class="s">${esc(r.tag)}</span>${r.son && D.k === 'v' ? '<br><span class="tag" style="background:#E6F0FB">손 없는 날</span>' : ''}</div><div>${tag({ t: Report.star(r.n), fill: Report.SF[r.n] })}</div></div>`).join('') + '</div><p class="small">그달 안에서 비교한 상대 평가입니다. 가족의 일정과 계약 조건을 먼저 확인하십시오.</p>';
  }
  // 요약에 보여 주는 행운 숫자. 날짜가 바뀌면 오늘의 숫자를 새로 그린다
  function luckyView() {
    const n = new Date(), a = More.lucky(A.c), b = More.lucky(A.c, n), y = A.c.ys, el = e => `${E.EL[e]}(${E.EH[e]})`, ol = (r, t) => `<ol aria-label="${t}">${r.n.map(x => `<li class="e${E.EL[x.e]}">${x.v}</li>`).join('')}</ol>`;
    return `<section class="lk"><h2>나의 행운 숫자</h2><h3>평생 숫자</h3>${ol(a, '평생 숫자')}<p class="small">나에게 필요한 기운인 용신 ${el(y.yong)} 숫자 4개와 희신 ${el(y.hui)} 숫자 2개입니다. 언제 보아도 같습니다.</p><h3>오늘의 숫자 · ${n.getMonth() + 1}월 ${n.getDate()}일</h3>${ol(b, '오늘의 숫자')}<p class="small">용신 숫자 3개와 희신 숫자 2개에, 오늘 일진 ${b.g}(${E.hj(b.g)})의 ${el(b.de)} 숫자 1개를 더했습니다. 날마다 바뀝니다.</p><p class="small">전통 오행의 숫자를 응용해 재미로 고른 것으로, 복권 당첨 확률과는 관계가 없습니다.</p></section>`;
  }
  /* 자미두수 명반: 지지의 자리를 고정한 4×4 표 */
  const ZB = '사오미신진  유묘  술인축자해';
  function ziView(sec) {
    const z = Ziwei.chart(A.c); if (!z) return sec; const d = Ziwei.dae(z, A.year), y = Ziwei.year(z, A.year);
    const one = (s, c) => `<span class="${c}">${s.n}${s.m ? `<em>${s.m}</em>` : ''}</span>`, cell = p => `<button data-z="${p.n}" class="zc${p.n === '명궁' ? ' me' : ''}" aria-label="${Ziwei.nm(p.n)} 풀이로 이동"><b>${Ziwei.nm(p.n)}</b><span class="zs">${p.M.map(s => one(s, 'zm')).join('') || '<span class="zn">주성 없음</span>'}${p.m.map(s => one(s, Ziwei.GOOD[s.n] ? 'zg' : 'zx')).join('')}</span><small>${p === d ? '<i>10년</i> ' : ''}${p === y.p ? '<i>올해</i> ' : ''}${p.body ? '<i>신궁</i> ' : ''}${p.g}${p.z} ${p.age[0]}~${p.age[1]}</small></button>`;
    const mid = `<div class="zmid"><b>${esc(A.q.name)}</b><span>${esc(z.ju)}</span><span>음력 ${z.b.ly}. ${z.b.lm}. ${z.b.d}.${z.b.leap ? ' 윤달' : ''}</span><span>${E.BS[z.b.t]}시생</span></div>`;
    const g = [...ZB].map((b, i) => b === ' ' ? (i === 5 ? mid : '') : cell(z.P.find(p => p.z === b))).join('');
    return `<h2>자미두수</h2><p>태어난 날과 시각으로 별을 12궁에 놓고 봅니다. 칸을 누르면 그 궁의 풀이로 갑니다.</p><div class="zg4">${g}</div><p class="small">큰 글씨는 주성, <span class="zg">초록색</span>은 돕는 별, <span class="zx">붉은색</span>은 주의할 별입니다. 록·권·과·기는 별의 변화이고, 숫자는 그 궁이 이끄는 나이(세는나이)입니다.</p>` + sec.replace(/^<h2>.*?<\/h2>/, '');
  }
  /* 육효 점: 동전 세 개를 여섯 번 던진다. 기록은 이 기기에만 둔다 */
  const YKEY = 'pyeongsaeng-yuk-v1'; let YL = [], Q = { k: 'money', q: '', v: [], real: false, id: null, n: -1 };
  try { YL = JSON.parse(localStorage.getItem(YKEY) || '[]').map(Yuk.clean).filter(Boolean).slice(0, 50); } catch (e) { YL = []; }
  const yStore = () => { try { localStorage.setItem(YKEY, JSON.stringify(YL)); } catch (e) { say('이 화면에서는 점괘 기록이 저장되지 않습니다. PDF나 Word로 보관하십시오.'); } };
  const yBar = (y, m) => `<span class="yb${y ? '' : ' yin'}${m ? ' mv' : ''}" role="img" aria-label="${y ? '양효' : '음효'}${m ? ', 움직임' : ''}"><i></i><i></i></span>`;
  function yAdd(n) {
    if (Q.v.length > 5) return; Q.v.push(Yuk.val(n)); Q.n = n;
    if (Q.v.length === 6) { const t = new Date(), r = Yuk.clean({ v: Q.v, k: Q.k, q: Q.q.trim(), sex: A.q.sex, who: A.q.sample ? '' : A.q.name, t: { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate(), h: t.getHours(), mi: t.getMinutes() } }); if (!r) { Q.v = []; Q.n = -1; say('컴퓨터나 휴대전화의 날짜를 확인하십시오.'); view(); return; } YL = [r, ...YL].slice(0, 50); yStore(); Q = { ...Q, v: [], n: -1, q: '', id: r.id }; view(); scrollTo({ top: Math.min(scrollY, $('body').offsetTop) }); return; }
    view(); const b = $('ytoss') || $('view').querySelector('[data-yn]'); if (b) b.focus({ preventScroll: true });
  }
  function yukView() {
    const hist = YL.length ? `<h2>지난 점괘</h2>${YL.map(r => { const k = Yuk.cast(r.v, r.t), j = Yuk.judge(r); return `<div class="per"><button data-yo="${esc(r.id)}"><b>${esc(r.q || Yuk.CAT[r.k][0])}</b><small>${Yuk.when(r.t)} · ${k.name}${k.cname ? ' → ' + k.cname : ''} · ${Yuk.GR[j.n]}</small></button><button data-yd="${esc(r.id)}" aria-label="${esc(r.q || Yuk.CAT[r.k][0])} 점괘 삭제">삭제</button></div>`; }).join('')}<p class="small">최근 50개까지 이 기기에만 저장합니다.</p>` : '';
    const r = YL.find(x => x.id === Q.id); if (r) {
      const k = Yuk.cast(r.v, r.t); return `<h2>${esc(r.q || Yuk.CAT[r.k][0])}</h2><p class="small">${r.who ? esc(r.who) + ' 님 · ' : ''}${Yuk.when(r.t)}</p><div class="yk"><p><b>${k.name}</b>${k.cname ? ` → <b>${k.cname}</b>` : ' (변하지 않음)'}</p>${[5, 4, 3, 2, 1, 0].map(i => { const x = k.L[i], m = k.mv.includes(i + 1), c = m && k.C[i]; return `<div class="yl"><span class="s">${x.sh}</span><span>${x.kin} ${x.g}${x.b}</span>${yBar(x.y, m)}<b>${i + 1 === k.shi ? '나' : i + 1 === k.ying ? '상대' : ''}</b><span class="s">${c ? `→ ${c.kin} ${c.g}${c.b}` : ''}</span></div>`; }).join('')}</div>${html(Yuk.blocks(r))}<div class="seg"><button class="go" data-yx="pdf">이 점괘 PDF 저장</button><button class="go" data-yx="word">이 점괘 Word 저장</button><button data-yo="">새로 점치기</button></div>${hist}`;
    }
    const kid = old(A.q) < 19, ks = Object.keys(Yuk.CAT).filter(k => !(kid && ['love', 'biz', 'child'].includes(k))); if (!ks.includes(Q.k)) Q.k = ks[0]; const n = Q.v.length;
    return `<h2>주역 육효 점</h2><p>지금 궁금한 일 하나를 정하고 동전 세 개를 여섯 번 던져 봅니다. 같은 질문을 되풀이해서 점치지 마십시오.</p><h3>1. 무엇이 궁금하십니까?</h3><div class="seg">${ks.map(k => `<button data-yk="${k}" aria-pressed="${k === Q.k}">${Yuk.CAT[k][0]}</button>`).join('')}</div>${Q.k === 'love' ? `<p class="small">${esc(A.q.name)} 님(${A.q.sex === 'female' ? '여성' : '남성'})을 기준으로 봅니다. 다른 분의 일이면 사람을 먼저 바꾸십시오.</p>` : ''}<div class="f pickb"><label for="yq">질문 내용(적지 않아도 됩니다)</label><input id="yq" maxlength="60" autocomplete="off" value="${esc(Q.q)}" placeholder="예: 이번 계약을 해도 될까요?"></div>
    <h3>2. 동전을 던지십시오</h3><div class="seg"><button data-yr="0" aria-pressed="${!Q.real}">화면에서 던지기</button><button data-yr="1" aria-pressed="${Q.real}">실제 동전 결과 넣기</button></div>${n ? `<div class="yk">${[5, 4, 3, 2, 1, 0].map(i => `<div class="yl y2"><span class="s">${Yuk.LN[i]}</span>${i < n ? yBar(Q.v[i] % 2, Q.v[i] === 6 || Q.v[i] === 9) : '<span></span>'}<span class="s">${i < n ? ['그림 3', '숫자 1 · 그림 2', '숫자 2 · 그림 1', '숫자 3'][Q.v[i] - 6] : ''}</span></div>`).join('')}</div>` : ''}<p role="status">${Q.n >= 0 && !Q.real ? `<span class="coin">${[0, 1, 2].map(i => `<i class="${i < Q.n ? 'h' : ''}">${i < Q.n ? '숫자' : '그림'}</i>`).join('')}</span>` : ''}${n ? `${n}번 던졌습니다. ${6 - n}번 남았습니다.` : '아래에서 위로 한 줄씩, 여섯 번 만에 괘가 완성됩니다.'}</p>${Q.real ? `<p><b>${n + 1}번째</b>: 동전 세 개 가운데 <b>숫자 면</b>이 나온 개수를 누르십시오.</p><div class="seg">${[0, 1, 2, 3].map(i => `<button data-yn="${i}">${i}개</button>`).join('')}</div>` : `<div class="seg"><button class="go" id="ytoss" data-yt="1">동전 던지기 (${n + 1}/6)</button></div>`}${n ? '<div class="seg"><button data-yc="1">처음부터 다시</button></div>' : ''}${hist}`;
  }
  function yClick(d) {
    if (d.yk) { Q.k = d.yk; view(); } else if (d.yr) { Q.real = d.yr === '1'; Q.n = -1; view(); } else if (d.yt) yAdd(Yuk.toss()); else if (d.yn) yAdd(+d.yn); else if (d.yc) { Q.v = []; Q.n = -1; view(); } else if (d.yo !== undefined) { Q.id = d.yo || null; view(); scrollTo({ top: Math.min(scrollY, $('body').offsetTop) }); }
    else if (d.yx) { const r = YL.find(x => x.id === Q.id); if (r) out(`육효_${Yuk.CAT[r.k][0].replace(/·/g, '')}_${r.t.y}-${String(r.t.m).padStart(2, '0')}-${String(r.t.d).padStart(2, '0')}_${String(r.t.h).padStart(2, '0')}${String(r.t.mi).padStart(2, '0')}.${d.yx === 'pdf' ? 'pdf' : 'docx'}`, () => Exporter[d.yx]([{ yuk: r }])); }
    else if (d.yd) { const r = YL.find(x => x.id === d.yd); if (!r) return; $('cx').textContent = `${r.q || Yuk.CAT[r.k][0]} 점괘(${Yuk.when(r.t)})를 이 기기에서 삭제합니다. 되돌릴 수 없습니다.`; $('cy').onclick = () => { YL = YL.filter(x => x.id !== r.id); if (Q.id === r.id) Q.id = null; yStore(); $('cd').close(); view(); }; $('cd').showModal(); }
  }
  let day0 = new Date().toDateString(); const newDay = () => { const t = new Date().toDateString(); if (t !== day0 && !document.hidden) { day0 = t; view(); } };
  document.addEventListener('visibilitychange', newDay); setInterval(newDay, 60000);
  function topicView() {
    const mk = More.keys(A), all = ['b', 'w', 'v', 'p', 'c', ...mk]; if (!all.includes(S.topic)) S.topic = 'b'; const k = S.topic, p = A.pick(k).join(', '), q = A.pick(k, 1).join(', '); return `<h2>${A.year}~${A.end}년 분야별 운세</h2><div class="seg">${all.map(x => `<button data-k="${x}" aria-pressed="${x === k}">${tName(x)}</button>`).join('')}</div><p>${k === 'c' ? `<b>특히 살필 해는 ${p}년입니다.</b>` : p ? `<b>유리한 해는 ${p}년</b>, 신중해야 할 해는 ${q}년입니다.` : '성장기에 해당합니다.'}</p><div class="rows">` +
      A.fut.map(r => { const l = tLine(k, r), v = k === 'c' ? { t: Report.CL[r.s.c], fill: Report.CF[r.s.c] } : { t: Report.star(l.n), fill: Report.SF[l.n] }; return `<div class="row${r.y === A.year ? ' now' : ''}"><div><b>${r.y}</b><div class="s">${E.hj(r.g)} ${r.g}</div></div><div><b>${esc(l.a)}</b></div><div>${tag(v)}</div><div class="t">${esc(l.t)}</div></div>`; }).join('') + '</div>';
  }
  function draw() { const s = $('chart'); if (!s) return; const W = s.clientWidth, H = 230, L = A.life, w = (W - 34) / L.length, y = v => 14 + (95 - v) * 2.75; s.setAttribute('viewBox', `0 0 ${W} ${H}`); let o = ''; for (const v of [40, 60, 80]) o += `<line x1="30" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="13" fill="var(--soft)">${v}</text>`; const step = W < 520 ? 20 : 10;
    L.forEach((r, i) => { const x = 32 + i * w, t = Math.min(y(r.score), y(60)); o += `<rect x="${x + w * .12}" y="${t}" width="${w * .76}" height="${Math.max(1.5, Math.abs(y(r.score) - y(60)))}" fill="${r.score >= 60 ? '#2a78d6' : '#e34948'}"${r.y === A.year ? ' stroke="var(--ink)" stroke-width="1.5"' : ''}><title>${r.y}년 ${r.score}점 ${r.grade}</title></rect>`; if (r.y % step === 0) o += `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle" font-size="13" fill="var(--soft)">${r.y}</text>`; }); s.innerHTML = o; }
  const ro = new ResizeObserver(() => draw());
  function tab() { const h = location.hash.slice(1); return TABS.some(t => t[0] === h) ? h : 'summary'; }
  function view() {
    if (!A) return; const t = tab(); $('tabs').innerHTML = TABS.map(([k, n]) => `<a href="#${k}"${k === t ? ' aria-current="page"' : ''}>${k === 'year' ? `연도별 운세(${A.year})` : n}</a>`).join(''); tabSee();
    const m = Report.model(A), sec = (...ns) => { const o = []; let on = false; for (const b of m) { if (b.k === 'h1') on = ns.includes(parseInt(b.t, 10)); if (on) o.push(b); } return html(o); };
    const smp = A.q.sample ? '<div class="note">예시 자료입니다. 위의 <b>새로 입력</b>을 누르시면 본인과 가족의 풀이를 볼 수 있습니다.</div>' : '';
    $('view').innerHTML = smp + (t === 'summary' ? sec(1) + luckyView() + askView(4) + sec(15) : t === 'chart' ? sec(2, 3, 4) : t === 'ziwei' ? ziView(sec(14)) : t === 'yuk' ? yukView() : t === 'nature' ? sec(11) : t === 'career' ? sec(12) + (A.sen || A.now.age < 19 ? '' : '<p><button data-go="o">직업운 연도별 보기</button> <button data-go="j">취업운 연도별 보기</button> <button data-go="i">이직운 연도별 보기</button></p>') : t === 'luck' ? sec(5) : t === 'year' ? sec(6) : t === 'life' ? lifeView() : t === 'topics' ? topicView() : t === 'ask' ? askView() : t === 'match' ? matchView() : dayView());
    ro.disconnect(); if ($('chart')) { ro.observe($('chart')); draw(); }
  }
  function render(top) {
    const q = who(); S.cur = q.id; S.year = Math.max(q.y + (q.cal === 'solar' ? 0 : 1), Math.min(q.y + 98, S.year));
    try { A = kin(Report.analyze(q, S.year)); } catch (e) { say('풀이를 만들지 못했습니다: ' + e.message, 9000); return; }
    const c = A.c, names = ['연주', '월주', '일주', '시주']; $('nm').textContent = q.name; $('bi').textContent = Report.birth(A) + (q.place ? ' · ' + q.place : ''); $('sm').textContent = `${c.ys.label} · 용신 ${E.EH[c.ys.yong]} · 희신 ${E.EH[c.ys.hui]}`;
    $('yo').textContent = `${A.year}년 ${A.now.score}점 ${A.now.grade}`; $('y0').hidden = S.year === Y0 || Y0 > q.y + 98 || Y0 < q.y + 1; $('y0').textContent = `${Y0}년으로 돌아가기`;
    $('ps').innerHTML = [3, 2, 1, 0].map(i => { const p = c.ps[i]; return `<div class="pl"><small>${names[i]}</small>${p ? [[p[0], E.sh(p[0]), E.sEl(p[0])], [p[1], E.bh(p[1]), E.bEl(p[1])]].map(([k, h, e]) => `<div class="g e${e}"><span class="han">${h}</span><span>${k}·${e}</span></div>`).join('') : '<div class="g" style="background:#ffffff22"><span class="han">?</span><span>시각</span></div><div class="g" style="background:#ffffff22"><span class="han">?</span><span>미상</span></div>'}</div>`; }).join('');
    $('quick').innerHTML = list().length > 1 ? list().map(p => `<button data-id="${esc(p.id)}" aria-pressed="${p.id === q.id}">${esc(p.name)}</button>`).join('') : '';
    view(); if (top) scrollTo(0, 0);
  }
  /* 입력 */
  $('i-place').innerHTML = PLACES.map(p => `<option>${p[0]}</option>`).join('');
  $('towns').innerHTML = [...TOWN.map(x => x[0]), '강원 고성', '경남 고성', '경기 광주'].sort().map(x => `<option value="${x}">`).join('');
  function lonShow() {
    const on = $('i-place').value === '직접 입력', t = $('i-pn').value.trim(), v = on && t ? lonOf(t) : 0; $('pnf').hidden = !on; $('lonf').hidden = !on || !!v || !(t || $('i-lon').value);
    $('pnm').textContent = v ? `경도 ${v}°가 자동으로 적용됩니다.` : /고성/.test(t) ? '‘강원 고성’이나 ‘경남 고성’으로 적어 주십시오.' : t ? '목록에 없는 지역입니다. 시·군 이름으로 바꾸거나 아래에 경도를 넣어 주십시오.' : '시·군 이름을 적으면 경도를 자동으로 찾습니다. 예: 김해, 충남 공주시';
  } function unk() { $('i-h').disabled = $('i-mi').disabled = $('i-unk').checked; }
  function open(p) {
    edit = p && !p.sample ? p.id : null; $('ft').textContent = edit ? '정보 수정' : '새로 입력'; $('fe').textContent = ''; const v = edit ? p : { name: '', sex: 'female', cal: 'solar', y: '', m: '', d: '', h: '', mi: '', place: '서울', lon: 126.98, marital: '', jasi: 'jasi', yong: '' };
    for (const k of ['name', 'sex', 'cal', 'y', 'm', 'd', 'h', 'mi', 'jasi']) $('i-' + k).value = v[k]; $('i-mar').value = v.marital; $('i-yong').value = v.yong || ''; $('i-unk').checked = !!v.unknown; $('i-sun').checked = v.solarTime !== false;
    const k = PLACES.find(x => x[0] === v.place && x[1]); $('i-place').value = k ? k[0] : '직접 입력'; $('i-pn').value = k ? '' : v.place; $('i-lon').value = k ? '' : v.lon; lonShow(); unk(); $('ld').close(); $('fd').showModal();
  }
  const form = () => { const g = i => $('i-' + i).value.trim(), pl = PLACES.find(x => x[0] === g('place')); return { id: edit || Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: g('name'), sex: g('sex'), cal: g('cal'), y: g('y'), m: g('m'), d: g('d'), h: g('h'), mi: g('mi') || '0', unknown: $('i-unk').checked, place: pl[1] ? pl[0] : g('pn'), lon: pl[1] || lonOf(g('pn')) || g('lon'), marital: g('mar'), solarTime: $('i-sun').checked, jasi: g('jasi'), yong: g('yong') }; };
  $('ff').onsubmit = ev => {
    ev.preventDefault(); const f = form(), bad = (t, i) => { $('fe').textContent = t; $(i).focus(); }, num = (v, a, b) => /^\d+$/.test(v) && +v >= a && +v <= b;
    if (!f.name) return bad('이름을 입력하십시오.', 'i-name'); if (!num(f.y, 1900, 2100)) return bad('연도는 1900~2100 사이의 네 자리로 입력하십시오.', 'i-y'); if (!num(f.m, 1, 12)) return bad('월은 1~12로 입력하십시오.', 'i-m'); if (!num(f.d, 1, 31)) return bad('일을 확인하십시오.', 'i-d');
    if (!f.unknown && !num(f.h, 0, 23)) return bad('시는 0~23으로 입력하십시오. 오후 6시는 18입니다.', 'i-h'); if (!f.unknown && !num(f.mi, 0, 59)) return bad('분은 0~59로 입력하십시오.', 'i-mi'); if (!(+f.lon >= 60 && +f.lon <= 180)) return f.place && f.lon ? bad('경도는 60~180 사이의 숫자로 입력하십시오.', 'i-lon') : bad(f.place ? '이 지역의 경도를 찾지 못했습니다. 가까운 시·군 이름을 적어 주십시오.' : '출생지의 시·군 이름을 적어 주십시오.', 'i-pn');
    const p = clean(f); try { Engine.chart(p); } catch (e) { return bad(f.cal === 'leap' ? '그해에는 해당 윤달이 없습니다. 달력 종류를 확인하십시오.' : '달력에 없는 날짜입니다. 생년월일을 확인하십시오.', 'i-d'); }
    const i = S.people.findIndex(x => x.id === p.id); if (i >= 0) S.people[i] = p; else S.people.push(p); S.cur = p.id; store(); $('fd').close(); location.hash = 'summary'; render(true);
  };
  function people() { $('list').innerHTML = S.people.length ? S.people.map((p, i) => `<div class="per"><button data-o="${i}"><b>${esc(p.name)}</b><small>${p.cal === 'solar' ? '양력' : p.cal === 'leap' ? '음력 윤달' : '음력'} ${p.y}. ${p.m}. ${p.d}. ${p.unknown ? '시각 모름' : `${String(p.h).padStart(2, '0')}:${String(p.mi).padStart(2, '0')}`}</small></button><button data-e="${i}" aria-label="${esc(p.name)} 수정">수정</button><button data-x="${i}" aria-label="${esc(p.name)} 삭제">삭제</button></div>`).join('') : '<p>아직 등록한 사람이 없습니다. <b>새로 입력</b>으로 추가하거나 명단 파일을 불러오십시오.</p>'; }
  $('list').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const { o, e, x } = b.dataset; if (o) { S.cur = S.people[o].id; store(); $('ld').close(); render(true); } if (e) open(S.people[e]); if (x) { const p = S.people[x]; $('cx').textContent = `${p.name} 님의 정보를 이 기기에서 삭제합니다. 되돌릴 수 없습니다.`; $('cy').onclick = () => { S.people = S.people.filter(y => y.id !== p.id); store(); $('cd').close(); people(); render(); }; $('cd').showModal(); } };
  $('people').onclick = () => { people(); $('ld').showModal(); }; $('add').onclick = () => open(); $('fc').onclick = () => $('fd').close(); $('lc').onclick = () => $('ld').close(); $('cn').onclick = () => $('cd').close(); $('i-place').onchange = () => { lonShow(); if (!$('pnf').hidden) $('i-pn').focus(); }; $('i-pn').oninput = lonShow; $('i-unk').onchange = unk;
  $('quick').onclick = ev => { const b = ev.target.closest('button'); if (b) { S.cur = b.dataset.id; store(); render(true); } };
  $('yp').onclick = () => { S.year--; render(); }; $('yn').onclick = () => { S.year++; render(); }; $('y0').onclick = () => { S.year = Y0; render(); $('yn').focus(); };
  $('view').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const d = b.dataset; if (Object.keys(d).some(k => k[0] === 'y')) yClick(d); else if (d.z) { const e = $('z-' + d.z); if (e) e.scrollIntoView({ behavior: 'smooth' }); else say('성장기에는 이 궁의 풀이를 보여 드리지 않습니다.'); } else if (d.k) { S.topic = d.k; view(); } else if (d.go) { S.topic = d.go; location.hash = 'topics'; } else if (d.qa) { $('view').querySelectorAll('.qa').forEach(x => d.qa === '1' ? qo.add(x.dataset.q) : qo.delete(x.dataset.q)); view(); } else if (d.g !== undefined) { qg = d.g; view(); } else if (d.md) { X.all = d.md === '1'; view(); } else if (d.f) { X.off = X.off.includes(d.f) ? X.off.filter(x => x !== d.f) : [...X.off, d.f]; view(); } else if (d.fx) { const L = famOf(); out(`가족_궁합_분석서.${d.fx === 'pdf' ? 'pdf' : 'docx'}`, () => Exporter[d.fx]([{ fam: L }])); } else if (d.u) { D.k = d.u; view(); } else if (d.m) { const x = new Date(D.y, D.m - 1 + +d.m, 1); if (x.getFullYear() >= 1900 && x.getFullYear() <= 2099) { D.y = x.getFullYear(); D.m = x.getMonth() + 1; view(); } } };
  $('view').addEventListener('toggle', ev => { const q = ev.target.dataset && ev.target.dataset.q; if (q) ev.target.open ? qo.add(q) : qo.delete(q); }, true);
  $('view').oninput = ev => { if (ev.target.id === 'yq') Q.q = ev.target.value; };
  $('view').onchange = ev => { if (ev.target.id === 'mb') { X.b = ev.target.value; view(); } if (ev.target.id === 'mt') { X.t = ev.target.value; view(); } };
  $('imp').onclick = () => $('impf').click(); $('impf').onchange = async ev => { try { const v = JSON.parse(await ev.target.files[0].text()), L = (Array.isArray(v) ? v : v.people).map(clean).filter(p => { try { return p && Engine.chart(p); } catch (e) { return false; } }); let n = 0; L.forEach(p => { const same = S.people.findIndex(x => x.id === p.id || (x.name === p.name && x.y === p.y && x.m === p.m && x.d === p.d)); if (same >= 0) S.people[same] = { ...p, id: S.people[same].id }; else S.people.push(p); n++; }); if (n && !S.people.some(p => p.id === S.cur)) S.cur = S.people[0].id; store(); people(); render(); say(`${n}명을 불러왔습니다.`); } catch (e) { say('명단 파일을 읽지 못했습니다. 이 앱에서 저장한 JSON 파일인지 확인하십시오.'); } ev.target.value = ''; };
  /* 저장 */
  function ready(file) { $('msg').hidden = true; $('sx').textContent = file.name; $('sy').onclick = async () => { try { await navigator.share({ files: [file] }); $('sd').close(); say('파일을 내보냈습니다.'); } catch (e) { if (e.name !== 'AbortError') say('공유창을 열지 못했습니다. 다시 눌러 주십시오.'); } }; $('sd').showModal(); }
  $('sn').onclick = () => $('sd').close();
  let busy = false; async function out(name, make) { if (busy) return; busy = true; const bs = ['pdf', 'doc', 'allb'].map($); bs.forEach(b => b.disabled = true); say('파일을 만드는 중입니다.', 0); await new Promise(r => setTimeout(r, 40)); try { if (typeof pdfMake === 'undefined' || typeof docx === 'undefined' || typeof FONT_VFS === 'undefined') throw new Error('저장 기능을 불러오는 중입니다. 잠시 후 다시 누르십시오.'); const r = await Exporter.save(name, await make()); if (r.file) ready(r.file); else say(r); } catch (e) { say(e && e.message ? e.message : '파일을 만들지 못했습니다.', 9000); } busy = false; bs.forEach(b => b.disabled = false); }
  const one = () => `${A.q.name}_사주분석서_${A.year}`, all = () => list().map(p => kin(Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, S.year)))));
  const withFam = () => { const L = all(); return L.length > 1 ? [...L, { fam: L }] : L; };
  $('pdf').onclick = () => out(one() + '.pdf', () => Exporter.pdf([A])); $('doc').onclick = () => out(one() + '.docx', () => Exporter.word([A]));
  $('allb').onclick = () => { $('ax').textContent = `등록한 ${list().length}명의 풀이와 가족 궁합을 한 파일로 묶어 저장합니다.`; $('ad').showModal(); };
  document.body.insertAdjacentHTML('beforeend', '<dialog id="ad" aria-labelledby="at"><div class="b"><h2 id="at">전체 저장</h2><p id="ax"></p><div class="end" style="flex-wrap:wrap"><button id="an">취소</button><button class="go" id="ap">PDF로 저장</button><button class="go" id="aw">Word로 저장</button></div></div></dialog>');
  $('an').onclick = () => $('ad').close(); $('ap').onclick = () => { $('ad').close(); out(`가족_사주분석서_${S.year}.pdf`, () => Exporter.pdf(withFam())); }; $('aw').onclick = () => { $('ad').close(); out(`가족_사주분석서_${S.year}.docx`, () => Exporter.word(withFam())); };
  $('exp').onclick = () => S.people.length ? out('사주_명단.json', async () => new Blob([JSON.stringify({ app: '평생사주', people: S.people }, null, 1)], { type: 'application/json' })) : say('저장할 명단이 없습니다.');
  // 고른 메뉴가 늘 보이도록 옮긴다(화면 크기가 바뀔 때도)
  function tabSee() { const n = $('tabs'), c = n.querySelector('[aria-current]'); if (c) n.scrollLeft = c.offsetLeft - (n.clientWidth - c.offsetWidth) / 2; }
  addEventListener('resize', tabSee);
  addEventListener('hashchange', () => { view(); scrollTo({ top: Math.min(scrollY, $('body').offsetTop) }); });
  const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ year: S.year, topic: S.topic, cur: S.cur, f: $('fd').open ? { ...form(), edit } : null }));
  const start = d => { if (d && d.year) { S.year = d.year; S.topic = d.topic || 'b'; if (d.cur) S.cur = d.cur; } render(); if (d && d.f) { open(); edit = d.f.edit; for (const k of ['name', 'sex', 'cal', 'y', 'm', 'd', 'h', 'mi', 'jasi', 'yong']) $('i-' + k).value = d.f[k]; $('i-unk').checked = d.f.unknown; unk(); } };
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.claude && !window.Capacitor && !window.AndroidApp) navigator.serviceWorker.register('sw.js').catch(() => { /* 오프라인 저장 불가 */ });
}
