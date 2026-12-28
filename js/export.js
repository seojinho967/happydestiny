/* 문서 모델을 Word(docx)·PDF(pdfmake)로 바꾸고, 실행 환경에 맞게 저장한다. */
const Exporter = (() => {
  const NAVY = '#6b1d3a', HEAD = '6B1D3A', INK = '#222222';
  const parts = t => String(t).split('**').map((x, i) => ({ x, b: i % 2 === 1 })).filter(o => o.x);
  const cellOf = c => typeof c === 'object' && c ? c : { t: String(c) };
  function chartPng(a) { // 평생 지수 막대그래프
    const cv = document.createElement('canvas'), W = 1280, Hh = 500; cv.width = W; cv.height = Hh; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, Hh);
    const L = a.life, x0 = 60, w = (W - 80) / L.length, y = s => 60 + (95 - s) * 5.6; g.font = '18px "Noto Sans CJK KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif'; g.textAlign = 'right';
    for (const s of [30, 40, 50, 60, 70, 80, 90]) { g.strokeStyle = s === 60 ? '#888' : '#ececec'; g.beginPath(); g.moveTo(x0, y(s)); g.lineTo(W - 20, y(s)); g.stroke(); g.fillStyle = '#555'; g.fillText(s, x0 - 8, y(s) + 6); }
    g.textAlign = 'center'; L.forEach((r, i) => { const x = x0 + i * w, t = Math.min(y(r.score), y(60)); g.fillStyle = r.y === a.year ? '#6b1d3a' : r.score >= 60 ? '#2a78d6' : '#e34948'; g.fillRect(x + w * .14, t, w * .72, Math.abs(y(r.score) - y(60)) || 1); if (r.y % 10 === 0) { g.fillStyle = '#555'; g.fillText(r.y, x + w / 2, Hh - 34); } });
    a.c.luck.forEach(l => { const i = l.y - L[0].y; if (i >= 0 && i < L.length - 4) { const x = x0 + i * w; g.strokeStyle = '#d5d5d5'; g.beginPath(); g.moveTo(x, 34); g.lineTo(x, y(30)); g.stroke(); g.fillStyle = '#555'; g.textAlign = 'left'; g.fillText(l.g, x + 5, 48); g.textAlign = 'center'; } });
    g.fillStyle = '#555'; g.fillText(`파랑: 60점 이상 · 빨강: 60점 미만 · 자주: ${a.year}년`, W / 2, Hh - 6); return cv.toDataURL('image/png');
  }
  // 막대 블록은 문서에서 별 표로 바꾼다
  const flat = a => Report.model(a).map(b => b.k === 'bars' ? { k: 'table', head: ['항목', '정도', '수준'], rows: b.rows.map(([n, v, l]) => [n, '★'.repeat(Math.max(1, Math.round(v / 20))) + '☆'.repeat(5 - Math.max(1, Math.round(v / 20))), l]), w: [2, 2, 2], label: 1, center: [1, 2] } : b);
  /* PDF 글꼴에 있는 글자 목록(cmap)을 읽는다 */
  let cov; function covered(ch) {
    if (!cov) {
      cov = new Set(); const s = atob(FONT_VFS['KR-Regular.otf']), u2 = i => s.charCodeAt(i) << 8 | s.charCodeAt(i + 1), u4 = i => u2(i) * 65536 + u2(i + 2); let c = 0;
      for (let i = 0; i < u2(4); i++) if (s.substr(12 + i * 16, 4) === 'cmap') c = u4(12 + i * 16 + 8);
      for (let i = 0; i < u2(c + 2); i++) {
        const t = c + u4(c + 4 + i * 8 + 4), f = u2(t);
        if (f === 12) for (let g = 0; g < u4(t + 12); g++) { const q = t + 16 + g * 12; for (let x = u4(q); x <= u4(q + 4); x++) cov.add(x); }
        if (f === 4) { const n = u2(t + 6) / 2, en = t + 14, st = en + n * 2 + 2, de = st + n * 2, ro = de + n * 2; for (let g = 0; g < n; g++) for (let x = u2(st + g * 2); x <= u2(en + g * 2) && x < 65535; x++) { const r = u2(ro + g * 2), k = r ? u2(ro + g * 2 + r + (x - u2(st + g * 2)) * 2) : x; if (k && (r ? k + u2(de + g * 2) : x + u2(de + g * 2)) & 65535) cov.add(x); } }
      }
    }
    return cov.has(ch.codePointAt(0));
  }
  const odd = t => [...String(t)].some(c => c > ' ' && !covered(c));
  /* 글을 너비(pt)에 맞춰 줄을 나눠 그림으로 만든다 */
  function textPng(t, w, o) {
    const K = 3, fz = o.fontSize || 10.5, lh = fz * 1.5, F = b => `${b ? 'bold ' : ''}${fz * K}px "Noto Sans CJK KR","Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif`, cv = document.createElement('canvas'), g = cv.getContext('2d'), L = [[]]; let x = 0;
    const seg = s => typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('ko').segment(s)].map(q => q.segment) : [...s];
    for (const q of parts(t)) for (const wd of q.x.split(/(?<= )/)) {
      g.font = F(q.b || o.bold); const put = s => { const m = g.measureText(s).width / K; if (x + m > w && x) { L.push([]); x = 0; } L[L.length - 1].push([s, x, q.b || o.bold]); x += m; };
      if (g.measureText(wd).width / K > w) seg(wd).forEach(put); else put(wd);
    }
    const W = L.length > 1 ? w : Math.min(w, x + 1); cv.width = Math.ceil(W * K); cv.height = Math.ceil(L.length * lh * K); g.fillStyle = o.fillColor || '#ffffff'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = o.color || INK; g.textBaseline = 'middle';
    L.forEach((l, i) => l.forEach(([s, a, b]) => { g.font = F(b); g.fillText(s, a * K, (i + .5) * lh * K); }));
    return { image: cv.toDataURL('image/png'), width: W, ...(o.margin ? { margin: o.margin } : {}), ...(o.alignment ? { alignment: o.alignment } : {}), ...(o.fillColor ? { fillColor: o.fillColor } : {}) };
  }
  function pdfDoc(list) {
    const content = []; const rt = (t, o = {}, w = 495) => odd(t) ? textPng(t, w, o) : ({ text: parts(t).map(o2 => ({ text: o2.x, bold: o2.b || o.bold })), ...o });
    list.forEach((a, n) => flat(a).forEach((b, i, all) => {
      if (b.k === 'title') content.push({ ...rt(b.t, { fontSize: 23, bold: true, color: NAVY, margin: [0, 0, 0, 4] }), ...(n ? { pageBreak: 'before' } : {}) }, rt(b.s, { color: '#555555', margin: [0, 0, 0, 12] }));
      if (b.k === 'h1') content.push({ text: b.t, fontSize: 16, bold: true, color: NAVY, margin: [0, b.brk === false ? 14 : 0, 0, 8], headlineLevel: 1, ...(b.brk === false ? {} : { pageBreak: 'before' }) });
      if (b.k === 'h2') content.push({ text: b.t, fontSize: 12.5, bold: true, color: NAVY, margin: [0, 10, 0, 5], headlineLevel: all[i + 1] && (all[i + 1].k === 'table' || all[i + 1].k === 'p' && all[i + 2] && all[i + 2].k === 'table') ? 3 : 2 });
      if (b.q) content.push({ stack: [rt(b.t, { margin: [0, 0, 0, 6] }), rt(all[i + 1].t, { margin: [0, 0, 0, 6] })], unbreakable: true }); // 질문과 답을 한 쪽에 둔다
      else if (b.k === 'p' && !(i && all[i - 1].q)) content.push(rt(b.t, { margin: [0, 0, 0, 6], ...(b.small ? { fontSize: 9, color: '#555555' } : {}) }));
      if (b.k === 'li') content.push({ ul: [rt(b.t, {}, 480)], margin: [0, 0, 0, 4] });
      if (b.k === 'chart') content.push({ image: chartPng(b.a), width: 495, margin: [0, 4, 0, 6] });
      if (b.k === 'table') {
        const s = b.w.reduce((x, y) => x + y, 0), al = i => (b.center || []).includes(i) ? 'center' : 'left', fz = b.small ? 8 : 9, pad = b.small || a.yuk ? 2 : 3.5, full = 495 - b.w.length * 9;
        const body = (b.head ? [b.head.map(h => ({ text: h, bold: true, color: '#ffffff', fillColor: NAVY, alignment: 'center', fontSize: fz }))] : []).concat(b.rows.map(r => r.map((c, i) => { const q = cellOf(c); return rt(q.t, { fontSize: fz, alignment: al(i), bold: !!(b.label && i === 0), fillColor: q.fill ? '#' + q.fill : b.label && i === 0 ? '#f7eef1' : null }, b.w[i] / s * full); })));
        content.push({ table: { headerRows: b.head ? 1 : 0, dontBreakRows: true, keepWithHeaderRows: b.head ? 1 : 0, widths: b.w.map(x => x / s * full), body }, layout: { hLineColor: () => '#cfcfcf', vLineColor: () => '#cfcfcf', hLineWidth: () => .5, vLineWidth: () => .5, paddingTop: () => pad, paddingBottom: () => pad, paddingLeft: () => 4, paddingRight: () => 4 }, margin: [0, 4, 0, 10] });
        // 짧은 표는 소제목과 함께 한 쪽에 둔다
        const back = all[i - 1] && all[i - 1].k === 'h2' ? 2 : all[i - 1] && all[i - 1].k === 'p' && all[i - 2] && all[i - 2].k === 'h2' ? 3 : 0;
        if (back && b.rows.length <= 9) { const g = content.splice(-back); delete g[0].headlineLevel; content.push({ stack: g, unbreakable: true }); }
      }
    }));
    return { pageSize: 'A4', pageMargins: list[0].yuk ? [50, 34, 50, 38] : [50, 48, 50, 46], defaultStyle: { font: 'KR', fontSize: list[0].yuk ? 10 : 10.5, lineHeight: list[0].yuk ? 1.2 : 1.3, color: INK }, info: { title: list.length > 1 ? '가족 사주 분석서' : list[0].fam ? '가족 궁합 분석서' : list[0].yuk ? '육효 점괘 풀이' : `${list[0].q.name} 님 사주 분석서` }, footer: (p, t) => ({ text: `${p} / ${t}`, alignment: 'center', fontSize: 8, color: '#777777', margin: [0, 14, 0, 0] }), pageBreakBefore: (nd, f) => nd.headlineLevel && nd.pageBreak !== 'before' && (nd.headlineLevel === 3 ? nd.startPosition.verticalRatio > .8 : f.length === 0), content };
  }
  const pdf = list => new Promise((ok, no) => { try { pdfMake.createPdf(pdfDoc(list), null, { KR: { normal: 'KR-Regular.otf', bold: 'KR-Bold.otf', italics: 'KR-Regular.otf', bolditalics: 'KR-Bold.otf' } }, FONT_VFS).getBlob(ok); } catch (e) { no(e); } });
  function word(list) {
    const D = docx, F = '맑은 고딕', TW = 9638, run = (t, o = {}) => parts(t).map(q => new D.TextRun({ text: q.x, font: F, size: 21, color: '222222', ...o, bold: q.b || o.bold })), out = [];
    const line = { style: D.BorderStyle.SINGLE, size: 4, color: 'CFCFCF' }, bd = { top: line, bottom: line, left: line, right: line };
    const hs = (sz, b, a) => ({ run: { font: F, size: sz, bold: true, color: HEAD }, paragraph: { spacing: { before: b, after: a }, keepNext: true } });
    list.forEach((a, n) => flat(a).forEach(b => {
      if (b.k === 'title') out.push(new D.Paragraph({ heading: D.HeadingLevel.TITLE, pageBreakBefore: n > 0, children: [new D.TextRun({ text: b.t })] }), new D.Paragraph({ spacing: { after: 200 }, children: run(b.s, { color: '555555' }) }));
      if (b.k === 'h1') out.push(new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, pageBreakBefore: b.brk !== false, children: [new D.TextRun({ text: b.t })] }));
      if (b.k === 'h2') out.push(new D.Paragraph({ heading: D.HeadingLevel.HEADING_2, children: [new D.TextRun({ text: b.t })] }));
      if (b.k === 'p') out.push(new D.Paragraph({ keepNext: !!b.q, spacing: { after: 110, line: 310 }, children: run(b.t, b.small ? { size: 18, color: '555555' } : {}) }));
      if (b.k === 'li') out.push(new D.Paragraph({ numbering: { reference: 'b', level: 0 }, spacing: { after: 70, line: 300 }, children: run(b.t) }));
      if (b.k === 'chart') out.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.ImageRun({ type: 'png', data: Uint8Array.from(atob(chartPng(b.a).split(',')[1]), c => c.charCodeAt(0)), transformation: { width: 640, height: 250 }, altText: { title: '평생 종합 지수', description: '연도별 종합 지수 막대그래프', name: 'chart' } })] }));
      if (b.k === 'table') {
        const s = b.w.reduce((x, y) => x + y, 0), w = b.w.map(x => Math.floor(x * TW / s)); w[w.length - 1] += TW - w.reduce((x, y) => x + y, 0); const sz = b.small ? 17 : 18;
        const cell = (c, i, hd) => { const q = cellOf(c); return new D.TableCell({ width: { size: w[i], type: D.WidthType.DXA }, borders: bd, verticalAlign: D.VerticalAlign.CENTER, shading: { type: D.ShadingType.CLEAR, color: 'auto', fill: hd ? HEAD : q.fill || (b.label && i === 0 ? 'F7EEF1' : 'FFFFFF') }, margins: { top: b.small ? 30 : 50, bottom: b.small ? 30 : 50, left: 80, right: 80 }, children: [new D.Paragraph({ alignment: hd || (b.center || []).includes(i) ? D.AlignmentType.CENTER : D.AlignmentType.LEFT, spacing: { line: 250 }, children: run(q.t || ' ', { size: sz, color: hd ? 'FFFFFF' : '222222', bold: hd || !!(b.label && i === 0) }) })] }); };
        out.push(new D.Table({ width: { size: TW, type: D.WidthType.DXA }, columnWidths: w, layout: D.TableLayoutType.FIXED, rows: [...(b.head ? [new D.TableRow({ tableHeader: true, cantSplit: true, children: b.head.map((c, i) => cell(c, i, true)) })] : []), ...b.rows.map(r => new D.TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, i)) }))] }), new D.Paragraph({ spacing: { after: 60 }, children: [] }));
      }
    }));
    const doc = new D.Document({ title: '사주 분석서', creator: '', styles: { default: { document: { run: { font: F, size: 21 } }, title: hs(44, 0, 80), heading1: hs(31, 260, 160), heading2: hs(25, 220, 100) } }, numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: D.LevelFormat.BULLET, text: '•', alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }] }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1080, bottom: 1080, left: 1134, right: 1134 } } }, footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ children: [D.PageNumber.CURRENT], font: F, size: 16, color: '777777' })] })] }) }, children: out }] });
    return D.Packer.toBlob(doc);
  }
  let dl; const ready = (async () => { try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; } })();
  /* 저장: 설치 앱 → 공유창, Claude 화면 → 저장 확인창, 일반 브라우저 → 내려받기 */
  async function save(name, blob) {
    name = name.replace(/[^\p{L}\p{N} ._-]/gu, '').trim(); const cap = window.Capacitor;
    if (cap && cap.isNativePlatform && cap.isNativePlatform()) { const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); }); const { uri } = await cap.Plugins.Filesystem.writeFile({ path: name, data, directory: 'CACHE' }); await cap.Plugins.Share.share({ title: name, files: [uri] }); return '파일을 만들었습니다. 저장할 위치를 선택하십시오.'; }
    if (window.AndroidApp) { const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); }); return new Promise((ok, no) => { window.onAndroidSave = v => v ? ok(`${name} 파일을 저장하였습니다.`) : no(new Error('저장을 취소하였습니다.')); window.AndroidApp.save(name, blob.type || 'application/octet-stream', data); }); }
    if (window.claude && window.claude.use) { if (dl === undefined) await Promise.race([ready, new Promise(r => setTimeout(r, 8000))]); if (!dl) throw new Error('이 화면에서는 파일을 저장할 수 없습니다. 브라우저에서 앱을 열어 다시 시도하십시오.'); try { await dl.save({ filename: name, data: blob }); return `${name} 저장을 요청하였습니다.`; } catch (e) { throw new Error(e.code === 'declined' ? '저장을 취소하였습니다.' : e.code === 'rate_limited' ? '이미 열린 저장 확인창이 있습니다. 잠시 후 다시 시도하십시오.' : '이 기기에서는 저장할 수 없습니다. 브라우저나 컴퓨터에서 열어 주십시오.'); } }
    // iPad·iPhone: 홈 화면 앱에서는 내려받기가 불안정하므로 공유창을 쓴다. 공유는 누른 직후에만 열리므로 화면에서 한 번 더 누르게 한다.
    const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (apple && navigator.canShare) { const ty = { pdf: 'application/pdf', json: 'application/json', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }, file = new File([blob], name, { type: ty[name.split('.').pop()] }); if (navigator.canShare({ files: [file] })) return { file }; }
    const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = name; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return `${name} 파일을 내려받았습니다.`;
  }
  return { pdf, word, save };
})();
