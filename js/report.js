/* 분석 결과를 화면·Word·PDF가 함께 쓰는 문서 모델(블록 배열)로 만든다. */
const Report = (() => {
  const E = Engine, T = Text, HJ = E.EH, H = i => HJ[i], el = i => E.EL[i];
  const star = n => n ? '★'.repeat(n) + '☆'.repeat(5 - n) : '—';
  const CL = ['', '낮음', '보통', '다소 높음', '높음', '매우 높음'];
  const GC = { '매우 좋음': 'CFE3F8', '좋음': 'E6F0FB', '보통': 'F3F3F1', '주의': 'FCE9DC', '신중': 'F8D3D0' };
  const SF = ['F3F3F1', 'F8D3D0', 'FCE9DC', 'FFFFFF', 'E6F0FB', 'CFE3F8'], CF = ['', 'FFFFFF', 'F3F3F1', 'FCF3EA', 'FCE9DC', 'F8D3D0'];
  const GN = ['비겁', '식상', '재성', '관성', '인성'];
  const DM = {
    갑: ['큰 나무', '곧고 진취적이며 앞장서는 힘이 있습니다. 한번 정한 방향으로 꾸준히 자라나는 성품입니다.'], 을: ['화초와 덩굴', '유연하고 섬세하며 환경에 잘 적응합니다. 부드럽게 보이지만 끈질긴 생명력이 있습니다.'],
    병: ['태양', '밝고 솔직하며 사람을 따뜻하게 대합니다. 숨기는 것이 적고 먼저 나서서 돕는 성품입니다.'], 정: ['등불', '온화하고 집중력이 높습니다. 조용하지만 필요한 곳을 정확히 비추는 세심한 성품입니다.'],
    무: ['큰 산', '믿음직하고 중심이 흔들리지 않습니다. 포용력이 있고 맡은 일을 끝까지 책임집니다.'], 기: ['기름진 밭', '포근하고 알뜰하며 사람을 키우는 힘이 있습니다. 겉은 부드럽고 속은 단단합니다.'],
    경: ['바위와 무쇠', '의리와 결단력이 있고 옳고 그름이 분명합니다. 말보다 행동이 앞섭니다.'], 신: ['보석', '깔끔하고 감각이 예민하며 기준이 분명합니다. 완성도와 품위를 중시합니다.'],
    임: ['큰 강과 바다', '생각이 넓고 지혜로우며 변화에 강합니다. 사람과 정보를 폭넓게 받아들입니다.'], 계: ['비와 샘물', '감수성과 직관이 뛰어납니다. 조용히 스며들어 주변을 살리는 성품입니다.']
  };
  const DOM = ['자립심과 경쟁심이 강해 스스로 결정할 때 힘이 납니다.', '표현력과 재능이 두드러져 말·글·솜씨로 인정받습니다.', '현실 감각이 뛰어나고 돈과 일의 흐름을 빨리 읽습니다.', '책임감과 규율이 강해 조직과 공적인 일에서 신뢰를 얻습니다.', '배움과 생각이 깊어 자격·문서·전문 지식이 자산이 됩니다.'];
  const LACK = ['동료나 형제에게 기대기보다 혼자 해결하려 하므로, 협력할 사람을 만들어 두는 것이 좋습니다.', '속마음과 재능을 밖으로 드러내는 데 시간이 걸리므로, 기록하고 표현하는 습관이 도움이 됩니다.', '돈을 직접 좇기보다 기술·신용으로 수입을 만드는 구조이므로, 꾸준한 저축 방식이 맞습니다.', '틀에 매이는 일을 답답해하므로, 스스로 규칙과 마감일을 정해 두어야 합니다.', '받쳐 주는 기운이 약해 쉽게 지칠 수 있으므로, 휴식과 배움의 시간을 따로 두어야 합니다.'];
  const PAIRS = [[['자립심과 추진력', '고집과 경쟁심'], ['위기에서 버티는 힘', '도움을 청하지 않음']], [['표현력과 재능', '말이 앞서기 쉬움'], ['문제를 푸는 창의력', '쉽게 지치거나 싫증을 냄']], [['현실 감각과 실행력', '일을 한꺼번에 벌임'], ['돈의 흐름을 읽는 눈', '쉬는 시간이 부족함']], [['책임감과 신뢰', '스스로를 몰아붙임'], ['규칙과 약속을 지킴', '거절을 어려워함']], [['학습력과 신중함', '생각이 많아 실행이 늦음'], ['깊은 이해와 배려', '걱정을 오래 품음']]];
  const JOB = [['교육·출판·인사', '목재·원예·의류', '건축·디자인'], ['IT·전자·영상', '광고·문화·조명', '조리·에너지'], ['부동산·건설·농업', '컨설팅·중개', '행정·관리'], ['금융·회계', '기계·금속·정밀 기술', '법률·보안·의료 기술'], ['무역·물류·유통', '연구·데이터·기획', '음료·수산·여행']];
  const JOBG = ['독립적으로 책임지는 역할', '기술과 표현을 살리는 전문직', '영업·재무처럼 숫자가 드러나는 일', '조직의 관리자나 공적인 업무', '자격과 지식을 바탕으로 한 자문·교육'];
  const HEALTH = ['간·눈·근육의 피로와 긴장', '심장·혈액 순환·수면', '소화기와 체중, 피로 회복', '호흡기·피부·대장', '신장·방광·허리와 냉증'];
  const LIFE = ['공부·독서·숲길 산책, 초록색, 동쪽', '햇볕·운동·밝은 조명, 붉은색, 남쪽', '규칙적인 식사·저축·자격, 노란색, 중앙', '정리정돈·전문 기술·동료, 흰색, 서쪽', '휴식·수분·물가 산책, 검정·남색, 북쪽'];
  const LESS = ['고집과 과한 생각 줄이기', '과로·언쟁·한낮 무리 줄이기', '걱정과 떠안는 일 줄이기', '날카로운 말과 충동 지출 줄이기', '밤샘·지나친 걱정·추위 줄이기'];
  const NAT = { 합: '서로 끌어당겨 결속과 도움을 뜻합니다', 충: '서로 부딪혀 변화와 이동을 뜻합니다', 형: '서로를 다듬는 긴장으로, 문서와 말다툼을 살펴야 합니다', 원진: '가까울수록 서운함이 생기기 쉬운 관계입니다', 자형: '같은 글자가 겹쳐 자책과 고집을 줄여야 합니다', 삼형: '세 글자가 모인 강한 긴장으로, 문서·건강·다툼을 살펴야 합니다', 방합: '같은 계절의 세 글자가 모여 한 기운이 매우 강해집니다', 천간합: '겉으로 드러난 마음과 뜻이 서로 끌립니다', 천간충: '생각과 결정이 부딪히기 쉬워 서두르지 않아야 합니다', 반합: '함께 모여 기운을 키웁니다', 삼합: '세 글자가 모여 매우 강한 기운을 이룹니다' };

  // 조사: 한자는 읽는 소리로 받침을 판단한다
  const RD = { 木: '목', 火: '화', 土: '토', 金: '금', 水: '수' }; [...'子丑寅卯辰巳午未申酉戌亥'].forEach((h, i) => RD[h] = E.BS[i]); [...'甲乙丙丁戊己庚辛壬癸'].forEach((h, i) => RD[h] = E.HS[i]);
  const J = (w, a, b) => { const ch = RD[w.slice(-1)] || w.slice(-1), k = (ch.charCodeAt(0) - 44032) % 28; return w + (k ? a : b); };
  function analyze(q, year) {
    const c = E.chart(q), life = E.life(c, year), now = life.find(r => r.y === year); if (!now) throw new RangeError('운세 연도는 태어난 해부터 99세까지 고를 수 있습니다.');
    const sen = now.age >= 75, span = sen ? 10 : 20, end = Math.min(year + span - 1, c.sol.year + 99), fut = life.filter(r => r.y >= year && r.y <= end), last = sen ? Math.min(c.sol.year + 99, end + 4) : Math.max(c.sol.year + 90, Math.min(end, c.sol.year + 99));
    const TN = sen ? { b: '재물·생활운', w: '가족·인연운', v: '거처·이동운', p: '명예·활동운', c: '조심해야 할 운' } : { b: '사업·재물운', w: '결혼·배우자운', v: '이사·이동운', p: '승진·명예운', c: '조심해야 할 운' };
    const n = Math.min(4, Math.ceil(fut.length / 5) || 1), pick = (k, lo) => { let f = fut; if ('wbrkmjeoi'.includes(k)) f = fut.filter(r => r.age >= 19); return [...f].sort((a, b) => lo ? a.s[k] - b.s[k] || a.t[k] - b.t[k] : b.s[k] - a.s[k] || b.t[k] - a.t[k]).slice(0, n).map(r => r.y).sort(); };
    const months = E.months(c, year), hi = [...fut].sort((a, b) => b.score - a.score).slice(0, 3).map(r => r.y).sort(), low = [...fut].sort((a, b) => a.score - b.score).slice(0, 3).map(r => r.y).sort();
    const cnt = [0, 1, 2, 3, 4].map(i => c.ps.reduce((a, x) => a + (E.sEl(x[0]) === el(i)) + (E.bEl(x[1]) === el(i)), 0)), me = E.EL.indexOf(E.sEl(c.dm)), g5 = [0, 1, 2, 3, 4].map(k => cnt[(me + k) % 5] - (k === 0 ? 1 : 0));
    return { q, c, year, life: life.filter(r => r.y <= last), fut, now, sen, TN, pick, months, hi, low, cnt, me, g5, end, nx: narrate({ c, now, sen, cnt, me, g5, months, fut, hi, low, year, q }) };
  }
  function natal(c) {
    const o = [], P = ['연', '월', '일', '시'], b = c.ps.map(p => p[1]), pr = (L, x, y) => L.includes(x + y) || L.includes(y + x), K = (i, j) => `${P[i]}지 ${E.bh(b[i])}·${P[j]}지 ${E.bh(b[j])}`;
    const T3 = [['신자진', 4], ['해묘미', 0], ['인오술', 1], ['사유축', 3]]; let used = [];
    for (const [t, e] of T3) if ([...t].every(x => b.includes(x))) { o.push(['삼합', `${[...t].map(E.bh).join('')} 삼합(${H(e)})`]); used = [...t]; }
    for (const [t, e] of [['인묘진', 0], ['사오미', 1], ['신유술', 3], ['해자축', 4]]) if ([...t].every(x => b.includes(x))) o.push(['방합', `${[...t].map(E.bh).join('')} 방합(${H(e)})`]);
    const hy3 = ['축술미', '인사신'].filter(t => [...t].every(x => b.includes(x))); hy3.forEach(t => o.push(['삼형', `${[...t].map(E.bh).join('')} 삼형`]));
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
      const x = b[i], y = b[j]; if (pr(['자축', '인해', '묘술', '진유', '사신', '오미'], x, y)) o.push(['합', K(i, j) + '의 합']); if (pr(['자오', '축미', '인신', '묘유', '진술', '사해'], x, y)) o.push(['충', K(i, j) + '의 충']);
      if (x === y && '진오유해'.includes(x)) o.push(['자형', K(i, j) + '의 자형']); if (pr(['인사', '사신', '축술', '술미', '자묘'], x, y) && !hy3.some(t => t.includes(x) && t.includes(y))) o.push(['형', K(i, j) + '의 형']); if (pr(['자미', '축오', '인유', '묘신', '진해', '사술'], x, y)) o.push(['원진', K(i, j) + '의 원진']);
      for (const [t, e] of T3) if (x !== y && t.includes(x) && t.includes(y) && (x === t[1] || y === t[1]) && !used.includes(x)) o.push(['반합', `${K(i, j)}의 반합(${H(e)})`]);
      const s = c.ps[i][0], u = c.ps[j][0], V = `${P[i]}간 ${E.sh(s)}·${P[j]}간 ${E.sh(u)}`; if (pr(['갑기', '을경', '병신', '정임', '무계'], s, u)) o.push(['천간합', V + '의 합']); if (pr(['갑경', '을신', '병임', '정계'], s, u)) o.push(['천간충', V + '의 충']);
    }
    return (o.length ? o : [['', '뚜렷한 합·충 없음']]).map(([k, t]) => k ? `**${t}** : ${NAT[k]}.` : '**합·충이 뚜렷하지 않은 사주** : 큰 굴곡 없이 차분한 구조로 봅니다.');
  }
  function narrate({ c, now, sen, cnt, me, g5, months, fut, hi, low, year, q }) {
    const y = c.ys, yo = H(y.yong), hu = H(y.hui), gi = H(y.gi), W = c.W, top = g5.indexOf(Math.max(...g5)), miss = [0, 1, 2, 3, 4].filter(k => g5[k] === 0 && k > 0), F = c.female, idx = k => (me + k) % 5;
    const cur = [...c.luck].reverse().find(l => l.y + (c.dmon - 1) / 12 <= year + .1), nxt = c.luck.find(l => l.y + (c.dmon - 1) / 12 > year + .1);
    const verdict = { '매우 좋음': '적극적으로 추진하기 좋은 해', '좋음': '계획한 일을 실행하기 좋은 해', '보통': '무리 없이 기반을 다지는 해', '주의': '속도를 줄이고 정비해야 하는 해', '신중': '확장보다 지키고 정리해야 하는 해' }[now.grade];
    const good = months.filter(m => m.grade === '매우 좋음' || m.grade === '좋음').map(m => m.range), bad = months.filter(m => m.grade === '신중').map(m => m.range);
    const wv = W[idx(2)], [d1, d2] = DM[c.dm], ds = c.ps[2][1], dt = E.BG(c.dm, ds), N = c.ps.length * 2;
    const nm = c.luck.length && nxt ? E.hj(nxt.g) + ' ' + nxt.g : '';
    const best = c.luck.filter(l => l.y <= c.sol.year + 88);
    const o = {
      verdict,
      concl: `${year}년은 ${verdict}이며, 앞으로 ${fut.length}년 가운데 ${hi.join('·')}년이 상승기입니다.`,
      why: [`**${year}년의 기운** : ${E.hj(now.g)}(${now.g})년은 ${J(now.a, '과', '와')} ${J(now.b, '이', '가')} 들어오는 해입니다. 종합 지수는 ${now.score}점(${now.grade})입니다.`,
        `**사주의 중심 과제** : ${y.label} 사주로, ${J(yo, '과', '와')} ${hu}의 기운이 균형을 잡아 줍니다. ${J(gi, '이', '가')} 강한 해에는 무리를 줄여야 합니다.`,
        `**조심할 시기** : ${low.join('·')}년은 지수가 낮으므로 큰 계약과 이동을 미리 조정하는 편이 좋습니다.`],
      char: [`${E.sh(c.dm)}${H(me)} 일간은 ${d1}에 비유합니다. ${d2}`, `일지 ${J(E.bh(ds), '은', '는')} ${J(dt, '으로', '로')}, 가까운 사람 앞에서 드러나는 모습입니다. ${DOM[T.G(dt)]} 사주 전체로는 ${GN[top]}이 가장 두드러집니다. ${T.G(dt) === top ? '' : DOM[top]}`.trim()],
      pairs: [...PAIRS[top], ...PAIRS[T.G(dt) === top ? (top + 1) % 5 === 0 ? 1 : (top + 4) % 5 : T.G(dt)]],
      use: `나를 돕는 기운(비겁·인성)의 비중은 약 ${Math.round(y.sup * 100)}%로 ${y.label}에 해당합니다. ${y.hot ? '여름에 태어나 열기를 식히는 기운을 함께 고려하였습니다. ' : y.cold ? '겨울에 태어나 따뜻한 기운을 함께 고려하였습니다. ' : ''}따라서 ${J(yo, '을', '를')} 용신으로, ${J(hu, '을', '를')} 희신으로 봅니다.${q.yong ? ' (용신은 사용자가 직접 지정하였습니다.)' : ''}`,
      lack: miss.map(k => LACK[k]),
      money: `${g5[2] === 0 ? '재성이 겉으로 드러나지 않아 전문성과 신용으로 수입을 만드는 유형입니다.' : g5[2] >= 3 ? '재성이 많아 돈의 기회와 활동이 많은 유형입니다. 벌기보다 지키는 구조를 만드는 것이 중요합니다.' : '재성이 알맞게 있어 현실적인 돈 관리에 강점이 있습니다.'} ${wv >= 3 ? '재물의 기운이 유리하게 작용하므로 기회가 오면 준비된 범위에서 추진할 만합니다.' : wv <= -3 ? '재물의 기운이 부담으로 작용하므로 투자 한도를 정하고 보증과 동업을 피해야 합니다.' : '무리한 투자보다 규칙적인 저축과 분산이 맞습니다.'}`,
      job: sen ? `${LIFE[y.yong].split(',')[0]}처럼 ${yo}의 기운을 채우는 활동이 잘 맞습니다. 하루 일정을 가볍게 하고 가까운 사람과 함께하는 활동을 권합니다.` : `${J(JOBG[top], '이', '가')} 잘 맞습니다. 용신 ${yo}의 기운으로 보면 ${JOB[y.yong].join(', ')} 분야가 어울리고, 희신 ${hu}의 ${JOB[y.hui][0]} 분야도 좋습니다.${g5[1] + g5[2] >= 4 && !y.strong ? ' 개인사업은 규모를 작게 시작하는 편이 안전합니다.' : y.strong && g5[1] + g5[2] >= 2 ? ' 독립적인 사업이나 전문 서비스도 가능합니다.' : ' 조직과 자격의 울타리 안에서 성과가 안정됩니다.'}`,
      love: now.age < 19 ? '성장기이므로 결혼운은 풀이하지 않습니다. 가족과 친구 사이의 믿음을 쌓는 시기로 봅니다.' : (() => { const k = F ? 3 : 2, n = g5[k], nm2 = F ? '관성' : '재성', b = E.rel(c, '갑' + ds, null); let s = `${F ? '여성' : '남성'} 사주에서 배우자를 뜻하는 ${nm2}이 ${n === 0 ? '겉으로 드러나지 않아, 인연이 천천히 깊어지는 편입니다' : n >= 3 ? '많아, 이성의 관심이 많고 상대의 영향도 크게 받는 편입니다' : '알맞게 있어, 관계가 비교적 안정적입니다'}.`; s += ` 배우자 자리(일지)는 ${dt}입니다. ${['서로의 독립된 시간을 존중할 때 편안합니다.', '함께 즐기는 활동과 다정한 말이 관계를 살립니다.', '생활 계획과 돈 관리를 함께 정하면 좋습니다.', '책임을 나누고 기대를 말로 확인하는 것이 중요합니다.', '서로 배우고 돌보는 관계가 잘 맞습니다.'][T.G(dt)]}`; return sen ? '가족과의 인연을 중심으로 봅니다. ' + ['또래와 형제의 왕래가 힘이 됩니다.', '자녀·손주와 함께하는 시간이 즐거움이 됩니다.', '생활을 함께 챙겨 주는 가족이 큰 복입니다.', '집안의 어른으로서 존중받습니다.', '보살핌을 받고 마음을 나누는 복이 있습니다.'][T.G(dt)] : s; })(),
      health: `${J(H(cnt.indexOf(Math.max(...cnt))), '이', '가')} 많고 ${cnt.some(x => x === 0) ? J(cnt.map((x, i) => x === 0 ? H(i) : '').filter(Boolean).join('·'), '이', '가') + ' 없는' : J(H(cnt.indexOf(Math.min(...cnt))), '이', '가') + ' 적은'} 사주입니다. 전통 오행론에서는 ${[...new Set([cnt.indexOf(Math.max(...cnt)), cnt.indexOf(Math.min(...cnt))])].map(i => HEALTH[i]).join(', ')}에 관심을 두는 것이 좋다고 봅니다. 상징적 해석이며 의학적 진단이 아니므로, 증상이 있으면 의료진과 상담하십시오.`,
      turn: nxt ? `다음 대운은 **${nxt.y}년 ${c.dmon}월경** 시작하는 ${nm} 대운입니다. ${T.dwText(c, nxt)} ${nxt.y - year <= 2 ? '전환이 가까우므로 계약·채무·관계를 미리 정리해 두는 것이 좋습니다.' : '그때까지 자격·저축·건강의 기반을 마련해 두는 것이 좋습니다.'}` : '큰 전환 없이 현재 대운의 흐름이 이어집니다.', cur,
      y1: [`${E.hj(now.g)}년은 천간 ${now.a}(${T.KEY[now.a]})과 지지 ${now.b}(${T.KEY[now.b]})의 해입니다.`, `**원국과의 관계** : ${T.tagWord({ ...now, age: 30 }) || '뚜렷한 합·충이 없어 비교적 잔잔합니다'}.`, `**주의할 점** : ${T.line('c', now, c, sen).t}`, `**좋은 달** : ${good.slice(0, 4).join(', ') || '뚜렷이 두드러지는 달은 없습니다'}${bad.length ? ' / **신중한 달** : ' + bad.join(', ') : ''}`],
      natal: natal(c)
    };
    return o;
  }
  const kd = x => `${x.year}년 ${x.month}월 ${x.day}일`;
  const hm = q => q.unknown ? '출생 시각 미상' : `${q.h < 12 ? '오전' : '오후'} ${q.h === 0 ? 0 : q.h > 12 ? q.h - 12 : q.h}시 ${String(q.mi).padStart(2, '0')}분`;
  const birth = a => (a.q.cal === 'solar' ? `양력 ${kd(a.c.sol)} (음력 ${kd(a.c.lunar)}${a.c.lunar.isLeapMonth ? ' 윤달' : ''})` : `음력 ${a.q.y}년 ${a.q.cal === 'leap' ? '윤' : ''}${a.q.m}월 ${a.q.d}일 (양력 ${kd(a.c.sol)})`) + ', ' + hm(a.q);
  const F = (t, fill) => ({ t: String(t), fill });

  /* 문서 모델: h1·h2·p·li·table·chart */
  function model(a) {
    if (a.fam) return [{ k: 'title', t: '가족 궁합 분석서', s: a.fam.map(x => x.q.name).join(', ') }, ...Nature.famBlocks(a.fam)]; if (a.yuk) return Yuk.model(a.yuk);
    const { c, q, now, fut, TN, sen, year, pick, nx } = a, B = [], h1 = (t, brk = true) => B.push({ k: 'h1', t, brk }), h2 = t => B.push({ k: 'h2', t }), p = (t, o) => B.push({ k: 'p', t, ...o }), li = t => B.push({ k: 'li', t }), tb = (head, rows, w, o) => B.push({ k: 'table', head, rows, w, ...o });
    const fs = (k, r) => { const l = T.line(k, r, c, sen); return k === 'c' ? F(CL[r.s.c], CF[r.s.c]) : F(star(l.n), SF[l.n]); };
    B.push({ k: 'title', t: `${q.name} 님 사주팔자 및 평생 운세`, s: `${year}년 ${now.g}년 운세 · 연도별 평생 운세 · 분야별 운세` });
    tb(null, [['생년월일시', birth(a)], ['성별 · 출생지', `${c.female ? '여성' : '남성'} · ${q.place || '미입력'}`], ['사주팔자', c.ps.map((x, i) => E.hj(x) + '年月日時'[i]).join(' ') + ` (${c.ps.join('·')})`]], [1.3, 5], { label: 1 });
    h1('1. 핵심 요약', false); p('**결론: ' + nx.concl + '**'); nx.why.forEach(li);
    tb(['분야', '유리한 해', '신중해야 할 해', `${year}년`], [...'bwvp'].map(k => [TN[k], pick(k).join(', ') || '성장기', pick(k, 1).join(', ') || '성장기', fs(k, now)]).concat([[TN.c, '낮음: ' + pick('c', 1).join(', '), '높음: ' + pick('c').join(', '), fs('c', now)]]), [1.6, 2.8, 2.8, 1.5], { label: 1, center: [3] });
    { const o = More.lucky(c).n, f = e => o.filter(x => x.e === e).map(x => x.v).join(', '); B.push({ k: 'h2', t: '나의 행운 숫자', doc: 1 }, { k: 'p', t: `**${o.map(x => x.v).join(' · ')}**`, doc: 1 }, { k: 'p', t: `용신 ${H(c.ys.yong)}의 숫자: ${f(c.ys.yong)} / 희신 ${H(c.ys.hui)}의 숫자: ${f(c.ys.hui)}. 전통 오행의 숫자를 응용해 1~45에서 재미로 고른 것으로, 복권 당첨 확률과는 관계가 없습니다.`, small: 1, doc: 1 }); }
    if (c.notes.length) { p('**확인해 주실 사항**'); c.notes.forEach(li); }
    h1('2. 사주 원국'); const ord = c.ps.length === 4 ? [3, 2, 1, 0] : [2, 1, 0], PN = ['연주', '월주', '일주', '시주'], refs = [c.ps[0][1], c.ps[2][1]];
    const sal = i => { const b = c.ps[i][1], o = []; if (E.cheon(c.dm).includes(b)) o.push('천을귀인'); const rf = i === 0 ? [refs[1]] : i === 2 ? [refs[0]] : refs; if (rf.some(x => E.yeokma(x) === b)) o.push('역마'); if (rf.some(x => E.dohwa(x) === b)) o.push('도화'); if (refs.some(x => E.hwagae(x) === b)) o.push('화개'); if (c.void.includes(b)) o.push('공망'); return o.join('·') || '—'; };
    tb(['구분', ...ord.map(i => PN[i])], [['천간', ...ord.map(i => `${E.sh(c.ps[i][0])} ${c.ps[i][0]} (${E.sEl(c.ps[i][0])})`)], ['지지', ...ord.map(i => `${E.bh(c.ps[i][1])} ${c.ps[i][1]} (${E.bEl(c.ps[i][1])})`)], ['천간 십신', ...ord.map(i => i === 2 ? '일간(본인)' : E.TG(c.dm, c.ps[i][0]))], ['지지 십신', ...ord.map(i => E.BG(c.dm, c.ps[i][1]))], ['12운성', ...ord.map(i => E.un(c.dm, c.ps[i][1]))], ['신살', ...ord.map(sal)]], [1.1, ...ord.map(() => 1.5)], { label: 1, center: [0, 1, 2, 3, 4] });
    h2('오행 분포'); tb(['오행', ...[0, 1, 2, 3, 4].map(i => `${el(i)}(${H(i)})`)], [['글자 수', ...a.cnt.map(x => x + '개')], ['십신', ...[0, 1, 2, 3, 4].map(i => GN[(i - a.me + 5) % 5])], ['역할', ...[0, 1, 2, 3, 4].map(i => i === c.ys.yong ? '용신' : i === c.ys.hui ? '희신' : c.W[i] <= -3 ? '기신' : '보통')]], [1, 1.2, 1.2, 1.2, 1.2, 1.2], { label: 1, center: [0, 1, 2, 3, 4, 5] });
    h2('합·충의 짜임새'); nx.natal.forEach(li);
    h1('3. 사주팔자 상세 풀이'); h2('타고난 성향'); nx.char.forEach(t => p(t)); tb(['강점', '보완할 점'], nx.pairs, [1, 1]); h2('신강·신약과 용신'); p(nx.use); nx.lack.forEach(li);
    tb(['구분', '오행', '생활 적용'], c.ys.ord.map((e, i) => [i === 0 ? '용신' : i === 1 ? '희신' : c.W[e] <= -3 ? '기신(줄일 기운)' : '보통', `${H(e)} (${el(e)})`, c.W[e] <= -3 ? LESS[e] : LIFE[e]]), [1.4, 1, 5], { label: 1, center: [1] });
    h2('재물운'); p(nx.money); h2(sen ? '활동과 취미' : '직업·사업 적성'); p(nx.job); h2(sen ? '가족·인연' : '결혼·배우자운'); p(nx.love); h2('생활·건강 관리'); p(nx.health);
    h1('4. 십성으로 본 가족과 인생'); B.push(...Sipsung.blocks(a));
    h1('5. 10년 대운의 흐름'); p(`대운은 ${c.fwd ? '순행' : '역행'}하며, 첫 대운은 ${c.start[0] ? `만 ${c.start[0]}세 ${c.start[1]}개월` : `생후 ${c.start[1]}개월`} 무렵인 ${c.dy}년 ${c.dmon}월경에 시작합니다.`);
    const L = c.luck.filter(l => l.age < 92), avg = l => { const s = a.life.filter(r => r.y >= l.y && r.y < l.y + 10); return s.length ? Math.round(s.reduce((x, r) => x + r.score, 0) / s.length) : '—'; };
    tb(['시기', '나이(만)', '대운', '십신', '평균', '핵심 풀이'], L.map(l => [`${l.y}~${l.y + 10}`, `${l.age}~${l.age + 9}세`, `${E.hj(l.g)} ${l.g}`, `${E.TG(c.dm, l.g[0])}·${E.BG(c.dm, l.g[1])}`, avg(l), (l === nx.cur ? '**[현재]** ' : '') + T.dwText(c, l)]), [1.3, 1.15, 1.15, 1.25, .65, 4.9], { center: [0, 1, 2, 3, 4] }); h2('다음 전환점'); p(nx.turn);
    h1(`6. ${year}년 ${now.g}년(${E.hj(now.g)}年) 운세`); p(`**종합 지수 ${now.score}점(${now.grade}) · 입춘 ${E.ipchun(year)}부터 적용**`); p(nx.y1[0]); nx.y1.slice(1).forEach(li);
    tb(['분야', '평가', '풀이', '제안'], [...'bwvpc'].map(k => { const l = T.line(k, now, c, sen); return [TN[k], fs(k, now), l.t, l.a]; }), [1.35, 1.2, 4.3, 1.9], { label: 1, center: [1] });
    h2('월별 운세'); tb(['기간(양력)', '월주', '평가', '흐름과 제안'], a.months.map(m => [m.range, E.hj(m.g) + ' ' + m.g, F(m.grade, GC[m.grade]), T.monthText(m, c, sen)]), [1.35, 1.2, 1.1, 6], { center: [0, 1, 2] });
    h1(`7. 평생 운세 (${a.life[0].y}~${a.life[a.life.length - 1].y}년)`); p(`**앞으로의 상승기는 ${a.hi.join('·')}년, 신중해야 할 해는 ${a.low.join('·')}년입니다.**`); B.push({ k: 'chart', a });
    p('종합 지수는 본인의 평생 안에서 비교한 상대값(기준선 60점)이며, 확률이나 통계 예측이 아닙니다.', { small: 1 });
    tb(['연도', '나이', '간지', '대운', '지수', '등급', '핵심 흐름'], a.life.map(r => [r.y === year ? `**${r.y}**` : r.y, r.age, E.hj(r.g) + ' ' + r.g, r.dw, r.score, F(r.grade, GC[r.grade]), flow(r)]), [.7, .55, 1.2, 1.2, .6, 1.1, 5.2], { center: [0, 1, 2, 3, 4, 5], small: 1 });
    h1(`8. 연도별 집중 해설 (${year}~${fut[Math.min(9, fut.length - 1)].y}년)`); tb(['연도', '간지', '지수', '주제', '해설'], fut.slice(0, 10).map(r => [`${r.y} (만 ${r.age}세)`, E.hj(r.g) + ' ' + r.g, F(`${r.score} ${r.grade}`, GC[r.grade]), '**' + T.title(r, sen) + '**', T.ten(r, c, sen)]), [1.1, .9, 1.1, 1.6, 5.5], { center: [0, 1, 2] });
    h1(`9. 분야별 연도표 (${year}~${a.end}년)`); tb(['연도', '간지', '종합', ...[...'bwvp'].map(k => TN[k].replace(/운$/, '')), '조심'], fut.map(r => [r.y, E.hj(r.g), F(r.score, GC[r.grade]), ...[...'bwvpc'].map(k => fs(k, r))]), [.75, .75, .65, 1.35, 1.35, 1.35, 1.35, 1.2], { center: [0, 1, 2, 3, 4, 5, 6, 7] });
    [...'bwvpc'].forEach((k, i) => { h2(`9.${i + 1} ${TN[k]}`); p(k === 'c' ? `**특히 살필 해는 ${pick('c').join(', ')}년입니다.**` : pick(k).length ? `**유리한 해는 ${pick(k).join(', ')}년**, 신중해야 할 해는 ${pick(k, 1).join(', ')}년입니다.` : '성장기에 해당하여 별도의 유리한 해를 고르지 않았습니다.'); tb(['연도', '간지', k === 'c' ? '주의 단계' : '평가', '풀이', '제안'], fut.map(r => { const l = T.line(k, r, c, sen); return [r.y, E.hj(r.g), fs(k, r), l.t, l.a]; }), [.7, .7, 1.2, 5.4, 1.9], { center: [0, 1, 2] }); });
    const mk = More.keys(a), cell = (k, r) => { const l = More.line(k, r, c, sen); return F(star(l.n), SF[l.n]); };
    h1(`10. 많이 묻는 분야 (${year}~${fut[Math.min(9, fut.length - 1)].y}년)`); p('직업·취업·재물·연애·시험·부동산·건강·자녀 등 많이 묻는 분야를 별점으로 모았습니다. 건강운은 별이 많을수록 편안한 해입니다.');
    const half = [mk.slice(0, 4), mk.slice(4, 8), mk.slice(8)].filter(x => x.length); half.forEach(ks => tb(['연도', '간지', ...ks.map(k => More.name(k, sen).replace(/운$/, ''))], fut.slice(0, 10).map(r => [r.y, E.hj(r.g), ...ks.map(k => cell(k, r))]), [.8, .8, ...ks.map(() => 1.4)], { center: [0, 1, 2, 3, 4, 5, 6] }));
    mk.forEach((k, i) => { h2(`10.${i + 1} ${More.name(k, sen)}`); p(pick(k).length ? `**유리한 해는 ${pick(k).join(', ')}년**, 신중해야 할 해는 ${pick(k, 1).join(', ')}년입니다.` : '성장기에 해당하여 별도의 유리한 해를 고르지 않았습니다.'); tb(['연도', '간지', '평가', '풀이', '제안'], fut.slice(0, 10).map(r => { const l = More.line(k, r, c, sen); return [r.y, E.hj(r.g), F(star(l.n), SF[l.n]), l.t, l.a]; }), [.7, .7, 1.2, 5.4, 1.9], { center: [0, 1, 2] }); });
    h1('11. 타고난 성향의 장단점'); B.push(...Nature.blocks(a)); h1(sen ? '12. 어울리는 활동' : now.age < 19 ? '12. 진로 적성' : '12. 직업운과 취업운', false); B.push(...Nature.careerBlocks(a));
    h1('13. 많이 묻는 질문'); let gq = ''; More.faq(a).forEach(x => { if (x.g !== gq) { gq = x.g; h2(More.QG[gq]); } p(`**Q. ${x.q}**`, { q: 1 }); p(`**${x.a}** ${x.r}`); });
    h1('14. 자미두수 풀이', a.c.ps.length > 3); B.push(...Ziwei.blocks(a));
    h1('15. 산출 기준과 유의 사항', false); li('사주팔자·십신·공망·대운·절기는 오픈소스 만세력 라이브러리 yhj1024/manseryeok v2.0.0(MIT)으로 계산하였습니다. 원천은 한국천문연구원 음양력과 절기 자료입니다.');
    li(`시각 기준: ${q.unknown ? '출생 시각 미상' : q.solarTime === false ? '출생지 보정 없이 표준시로 적용(서머타임만 보정)' : `출생지 경도 ${q.lon || 127.5}°와 균시차를 반영한 진태양시`}, 자시 처리: ${{ jasi: '23시부터 다음 날', midnight: '자정부터 다음 날', splitJasi: '야자시·조자시 구분' }[q.jasi || 'jasi']}.`);
    li('자미두수는 오픈소스 iztro v2.7.1(MIT)으로 별을 배치하였으며, 음력 날짜는 한국 음력을 씁니다. 윤달은 15일까지 그달로, 16일부터 다음 달로 봅니다. 해는 음력 설에 바뀌고, 밤 11시부터의 날짜는 위의 자시 처리를 따릅니다.');
    li('신살·12운성·용신·운세 풀이와 지수는 전통 명리 이론을 규칙으로 정리한 자동 해석이며, 유파에 따라 다를 수 있습니다. 가족 간 점수 비교에는 쓸 수 없습니다.'); li('사주는 과학적으로 검증된 예측이 아닙니다. 건강·투자·혼인·법률 결정은 실제 상황과 전문가의 의견을 기준으로 하십시오.'); li('이 자료에는 개인의 생년월일시가 담겨 있으므로 본인 동의 없이 공유하지 않는 것이 바람직합니다.');
    p('https://github.com/yhj1024/manseryeok', { small: 1 }); return B;
  }
  const flow = r => { const t = T.tagWord(r); return `${r.age < 13 ? '성장기 · ' : ''}${r.a}·${r.b} — ${T.KEY[r.a]}${t ? ' / ' + t : ''}`; };
  return { J, analyze, model, star, CL, GC, SF, CF, birth, flow, GN };
})();
