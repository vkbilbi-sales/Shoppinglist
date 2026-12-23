/* PDF ליצרן: עמודי הזמנות (הזמנה לא נחתכת בין עמודים) ועמוד כמויות נפרד. בלי טלפונים ומיילים. */
(function () {
  const W = 1240, H = 1754, M = 48, FONT = "Heebo, 'DejaVu Sans', Arial, sans-serif";
  const col = (f, re) => (f.head || []).findIndex(h => re.test(String(h)));
  const txt = v => String(v == null ? "" : v).trim();
  const num = v => Number(txt(v).replace(/[₪,\s]/g, "")) || 0;
  const fmt = n => (Math.round(n * 100) / 100).toLocaleString("he-IL");

  // סדר החלוקה: רמת השרון, שליחות רמה"ש, גליל ים, רעננה, שליחות רעננה, גני תקווה, שליחות גני תקווה
  const rank = p => {
    const courier = /שליח|משלוח/.test(p) ? 1 : 0;
    if (/גליל ים|הרצלי/.test(p)) return 2;
    if (/רמת השרון/.test(p)) return courier;
    if (/רעננה/.test(p)) return 3 + courier;
    if (/גני תקו/.test(p)) return 5 + courier;
    return 7;
  };
  // בלי תאריך: רק "חדש" או לפני כמה זמן
  const since = s => /חדש/.test(s) ? "חדש" : s.replace(/\(.*?\)/g, "").replace(/^הזמנה אחרונה\s*/, "").trim();

  function parse(f) {
    const h = (f.head || []).map(txt);
    const c = {
      name: col(f, /^שם/), point: col(f, /נקוד|איסוף|עיר/), notes: col(f, /הערות/),
      items: h.indexOf("מוצרים"), bundles: col(f, /בחירות/), total: col(f, /סה"?״?כ|סכום/),
      isNew: col(f, /^לקוח/), prev: col(f, /קנייה קודמת/)
    };
    // כל עמודה שאינה פרטי לקוח היא כמות (ביצים) או פרט של ההזמנה (סדנה)
    const skip = /מייל|mail|טלפון|נייד|תאריך$|^תאריך$|זמן|נשלח|^פריטים$/i;
    const known = Object.keys(c).map(k => c[k]);
    const extra = h.map((x, k) => k).filter(k => !known.includes(k) && !(skip.test(h[k]) && !/מועדף/.test(h[k])));
    const prodCols = c.items < 0 ? extra.filter(k => /₪/.test(h[k])) : [];
    const otherCols = extra.filter(k => !prodCols.includes(k));
    const tot = new Map(), add = (n, q) => tot.set(n, (tot.get(n) || 0) + q);
    prodCols.forEach(k => tot.set(h[k], 0));
    const orders = (f.rows || []).map(r => {
      const items = [];
      if (c.items >= 0) txt(r[c.items]).split("\n").map(txt).filter(Boolean).forEach(line => {
        const m = line.match(/^(\d+(?:\.\d+)?)\s+(?:יחידה|יחידות)\s*-\s*(.+)$/);
        const it = m ? { name: m[2], qty: +m[1] } : { name: line, qty: 1 };
        items.push(it); add(it.name, it.qty);
      });
      prodCols.forEach(k => { const q = num(r[k]); if (q) { items.push({ name: h[k], qty: q }); add(h[k], q); } });
      otherCols.forEach(k => { const v = txt(r[k]); if (v && v !== "0") items.push({ name: h[k] + ": " + v, qty: "" }); });
      const get = k => k >= 0 ? txt(r[k]) : "";
      return {
        name: get(c.name), point: get(c.point) || "—", items: items, bundles: get(c.bundles), notes: get(c.notes),
        total: get(c.total) === "" ? "" : num(r[c.total]),
        mark: /חדש/.test(get(c.isNew)) ? "חדש" : since(get(c.prev))
      };
    });
    orders.sort((a, b) => rank(a.point) - rank(b.point) || a.point.localeCompare(b.point, "he") || a.name.localeCompare(b.name, "he"));
    return { orders: orders, totals: Array.from(tot).filter(x => x[1]) };
  }

  // תכולת המארזים הקבועים של חומוס הגיבור, לפי תיאור המוצר בטופס: [מה להכין, כמות במארז אחד]
  const FIXED = {
    "ערכת חומוס הגיבור": { sig: "חצי ק\"ג חומוס, רבע ק\"ג גרגרי חומוס, רבע ק\"ג טחינה, רבע ק\"ג פול, סלט ירקות, 4 פיתות", has: [["חומוס (בלי ציון סוג) – חצי קילו", 1], ["גרגרי חומוס – רבע קילו", 1], ["טחינה – רבע קילו", 1], ["פול – רבע קילו", 1], ["סלט ירקות (בערכה)", 1], ["פיתות", 4], ["ערכת חמוצים", 1]] },
    "מארז משפחתי חומוס הגיבור": { sig: "1 ק\"ג חומוס, רבע ק\"ג גרגרי חומוס, רבע ק\"ג פול, רבע ק\"ג טחינה, 10 פיתות ו-2 ערכות חמוצים", has: [["חומוס (בלי ציון סוג) – 1 קילו", 1], ["גרגרי חומוס – רבע קילו", 1], ["פול – רבע קילו", 1], ["טחינה – רבע קילו", 1], ["פיתות", 10], ["ערכת חמוצים", 2]] },
    "מארז סלט משפחתי הגיבור": { sig: "2 סלטי ירקות (400 גרם כל אחד), רבע ק\"ג חומוס נקי, רבע ק\"ג גרגרי חומוס, רבע ק\"ג טחינה, 2 ביצים קשות, 3 פיתות", has: [["סלט ירקות קצוץ", 2], ["חומוס נקי – רבע קילו", 1], ["גרגרי חומוס – רבע קילו", 1], ["טחינה – רבע קילו", 1], ["ביצה קשה", 2], ["פיתות", 3], ["ערכת חמוצים", 1]] }
  };
  // דיל/מארז עם בחירות: "... (טחינה 1, משאושה 2)" – המספרים הם הסך של כל השורה
  const choices = name => {
    if (!/לבחירה|מארז|דיל/.test(name)) return null;
    const m = name.match(/\(([^()]*)\)\s*$/);
    if (!m) return null;
    const parts = m[1].split(",").map(x => x.trim().match(/^(.*\D)\s+(\d+)$/));
    return parts.every(Boolean) ? parts.map(x => [x[1].trim(), +x[2]]) : null;
  };
  // פירוק הכמויות ל"מה להכין" ו"מה לארוז". בלי דילים ומארזים – null
  function breakdown(orders, totals, cfg) {
    const prods = (cfg && cfg.products) || [];
    const full = c => { const hit = prods.map(p => p.name).concat(totals.map(t => t[0])).find(n => n === c || n.startsWith(c + " – ")); return hit || c; };
    const make = new Map(), packs = new Map(), warn = [];
    const add = (n, q, from) => { const e = make.get(n) || { n: 0, single: 0, deal: 0, fixed: 0 }; e.n += q; e[from] += q; make.set(n, e); };
    // עוברים שורה-שורה בהזמנות: הבחירות כתובות לכל שורה בנפרד, ושתי לקוחות עם אותו דיל נספרות פעמיים
    const lines = [].concat.apply([], orders.map(o => o.items)).filter(it => it.qty !== "");
    const toPack = (name, q) => { const label = q > 1 && choices(name) ? name + " – הבחירות הן ל-" + q + " יחד" : name; packs.set(label, (packs.get(label) || 0) + q); };
    lines.forEach(it => {
      const name = it.name, q = it.qty, ch = choices(name), fx = FIXED[name];
      if (fx) {
        toPack(name, q);
        const p = prods.find(x => x.name === name);
        if (p && String(p.desc || "").indexOf(fx.sig) < 0) { const w = "תכולת \"" + name + "\" השתנתה בטופס – לא נספרה ב\"מה להכין\""; if (!warn.includes(w)) warn.push(w); return; }
        fx.has.forEach(h => add(h[0], h[1] * q, "fixed"));
        return;
      }
      const pit = name.match(/\+\s*(\d+) פיתות/);
      if (ch || pit) {
        toPack(name, q);
        if (ch) ch.forEach(c => add(full(c[0]), c[1], "deal"));
        else warn.push("הבחירות ב\"" + name + "\" לא נספרו ב\"מה להכין\"");
        if (pit) add("פיתות", +pit[1] * q, "deal");
        return;
      }
      const five = name.match(/^מארז (\d+) פיתות$/);
      if (five) add("פיתות", +five[1] * q, "single"); else add(name, q, "single");
    });
    const pack = Array.from(packs);
    if (!pack.length) return null;
    const rows = Array.from(make).map(([n, e]) => {
      const parts = [];
      if (e.deal || e.fixed) {
        if (e.single) parts.push(e.single + " בודדים");
        if (e.deal) parts.push(e.deal + " בדילים");
        if (e.fixed) parts.push(e.fixed + " במארזים");
      }
      return [n, e.n, parts.join(" + ")];
    });
    // אותו מוצר בגדלים שונים מופיע בשורות צמודות
    rows.sort((a, b) => a[0].localeCompare(b[0], "he"));
    return { make: rows, pack: pack, warn: warn };
  }

  function draw(f, cfg) {
    const data = parse(f), color = "#111";
    const pages = [];
    let g, y;
    const font = (size, bold) => { g.font = (bold ? "700 " : "400 ") + size + "px " + FONT; };
    const wrap = (s, w, size, bold) => {
      font(size, bold);
      const out = [];
      String(s).split("\n").forEach(par => {
        let line = "";
        par.split(/\s+/).filter(Boolean).forEach(word => {
          const t = line ? line + " " + word : word;
          if (g.measureText(t).width <= w) { line = t; return; }
          if (line) out.push(line);
          line = word;
          while (g.measureText(line).width > w && line.length > 1) {
            let n = line.length - 1;
            while (n > 1 && g.measureText(line.slice(0, n)).width > w) n--;
            out.push(line.slice(0, n)); line = line.slice(n);
          }
        });
        if (line) out.push(line);
      });
      return out.length ? out : [""];
    };
    const text = (s, x, ty, size, bold, align, clr) => { font(size, bold); g.textAlign = align || "right"; g.fillStyle = clr || "#111"; g.fillText(s, x, ty); };
    const d = new Date(), today = d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear();
    const newPage = title => {
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      g = cv.getContext("2d"); g.direction = "rtl"; g.textBaseline = "top";
      g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
      pages.push(cv);
      text(f.name + " – " + title, W - M, M, 36, true, "right", color);
      text("רכישות כדאיות · הופק ב-" + today, W - M, M + 48, 20);
      y = M + 90;
    };
    // עמודות מימין לשמאל
    const table = cols => {
      let x = W - M;
      return cols.map(c => { const o = { w: Math.round(c[1] * (W - 2 * M)), title: c[0] }; o.right = x; x -= o.w; o.left = x; return o; });
    };
    const frame = (cols, h) => {
      g.strokeStyle = "#555"; g.lineWidth = 1;
      cols.forEach(c => g.strokeRect(c.left, y, c.w, h));
      g.strokeStyle = "#555"; g.lineWidth = 2;
      g.strokeRect(cols[cols.length - 1].left, y, W - 2 * M, h);
    };
    const header = cols => {
      g.fillStyle = "#F3F3F3"; g.fillRect(M, y, W - 2 * M, 40);
      cols.forEach(c => text(c.title, c.left + c.w / 2, y + 9, 19, true, "center", "#111"));
      frame(cols, 40); y += 40;
    };
    const bottom = H - M - 20;

    // ---- הזמנות ----
    // עמודת הערות מופיעה רק כשיש הערה
    const hasNotes = data.orders.some(o => o.notes);
    const spec = [["מס'", .04], ["שם לקוח", .145], ["הזמנה אחרונה", .12], ["נקודת איסוף", .11], ["הערות", hasNotes ? .11 : 0], ["מוצרים", hasNotes ? .405 : .515], ["לתשלום", .07]];
    const all = table(spec), cols = all.filter(c => c.w);
    const [cNum, cName, cMark, cPoint, cNotes, cItems, cTotal] = all;
    const S = 19, LH = 25;
    newPage("ההזמנות"); header(cols);
    let sum = 0;
    data.orders.forEach((o, i) => {
      sum += o.total || 0;
      const name = wrap(o.name, cName.w - 14, S, true), mark = o.mark ? wrap(o.mark, cMark.w - 10, 17) : [], point = wrap(o.point, cPoint.w - 14, 17, true);
      const first = !i || data.orders[i - 1].point !== o.point, BAND = 36;
      const items = o.items.map(it => ({ lines: wrap((it.qty !== "" ? it.qty + " יח׳  |  " : "") + it.name, cItems.w - 50, S, true), qty: it.qty }));
      if (o.bundles) items.push({ lines: wrap(o.bundles, cItems.w - 58, 17), qty: "", plain: true });
      const notes = o.notes ? wrap(o.notes, cNotes.w - 14, 17) : [];
      const itemsH = items.reduce((a, it) => a + it.lines.length * LH + 6, 0);
      const h = Math.max(name.length * LH, mark.length * 23, point.length * 23, itemsH, notes.length * 23, LH) + 9;
      // כותרת נקודה לא נשארת לבד בתחתית עמוד, וחוזרת בראש עמוד המשך
      let band = first;
      if (y + h + (band ? BAND : 0) > bottom && y > M + 130) { newPage("ההזמנות (המשך)"); header(cols); band = true; }
      if (band) {
        const n = data.orders.filter(x => x.point === o.point).length;
        g.fillStyle = "#e9e9e9"; g.fillRect(M, y, W - 2 * M, BAND);
        g.strokeStyle = "#222"; g.lineWidth = 3; g.strokeRect(M, y, W - 2 * M, BAND);
        text("📍 " + o.point + (first ? " · " + (n === 1 ? "הזמנה אחת" : n + " הזמנות") : " (המשך)"), W - M - 12, y + 6, 22, true, "right", color);
        y += BAND;
      }
      // הזמנה ארוכה מעמוד שלם: מוקטנת כדי שתיכנס
      const k = Math.min(1, (bottom - y) / h);
      if (i % 2) { g.fillStyle = "#FAFAFA"; g.fillRect(M, y, W - 2 * M, h * k); }
      g.save(); g.translate(0, y * (1 - k)); g.scale(1, k);
      text(String(i + 1), cNum.left + cNum.w / 2, y + 6, S, false, "center");
      name.forEach((l, n) => text(l, cName.right - 7, y + 6 + n * LH, S, true));
      mark.forEach((l, n) => text(l, cMark.left + cMark.w / 2, y + 6 + n * 23, 17, o.mark === "חדש", "center"));
      point.forEach((l, n) => text(l, cPoint.right - 7, y + 6 + n * 23, 17, true));
      let iy = y + 6;
      items.forEach((it, n) => {
        if (n) { g.strokeStyle = "#aaa"; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(cItems.left + 4, iy - 4); g.lineTo(cItems.right - 4, iy - 4); g.stroke(); g.setLineDash([]); }
        if (!it.plain) { g.strokeStyle = "#111"; g.lineWidth = 2; g.strokeRect(cItems.right - 28, iy + 2, 17, 17); }
        it.lines.forEach((l, j) => text(l, cItems.right - (it.plain ? 7 : 40), iy + j * LH, it.plain ? 17 : S, !it.plain));
                iy += it.lines.length * LH + 6;
      });
      notes.forEach((l, n) => text(l, cNotes.right - 7, y + 6 + n * 23, 17));
      if (o.total !== "") text(fmt(o.total) + " ₪", cTotal.left + cTotal.w / 2, y + 6, S, false, "center");
      g.restore();
      frame(cols, h * k); y += h * k;
    });
    if (y + 40 > H - M) { newPage("ההזמנות (המשך)"); }
    text(data.orders.length + " הזמנות · סה\"כ " + fmt(sum) + " ₪", W - M, y + 12, 24, true);

    const bd = breakdown(data.orders, data.totals, cfg);
    if (bd) {
      const section = (title, spec, rows, cells) => {
        const cols = table(spec);
        newPage(title); header(cols);
        rows.forEach(r => {
          const v = cells(r), lines = v.map((x, k) => wrap(x[0], cols[k].w - 24, x[1], x[2]));
          const h = Math.max.apply(null, lines.map((l, k) => l.length * (v[k][1] + 7))) + 18;
          if (y + h > bottom) { newPage(title + " (המשך)"); header(cols); }
          lines.forEach((ls, k) => ls.forEach((l, n) => text(l, k === 1 ? cols[k].left + cols[k].w / 2 : cols[k].right - 12, y + 10 + n * (v[k][1] + 7), v[k][1], v[k][2], k === 1 ? "center" : "right")));
          frame(cols, h); y += h;
        });
      };
      section("מה להכין", [["מוצר", .50], ["כמות", .14], ["פירוט", .36]], bd.make, r => [[r[0], 24, true], [fmt(r[1]), 30, true], [r[2], 20, false]]);
      bd.warn.forEach(w => wrap("⚠️ " + w, W - 2 * M, 20, true).forEach(l => { if (y + 30 > H - M) newPage("מה להכין (המשך)"); text(l, W - M, y + 10, 20, true, "right", "#B00020"); y += 28; }));
      section("מה לארוז – דילים ומארזים", [["דיל / מארז", .82], ["כמות", .18]], bd.pack, r => [[r[0], 24, true], [fmt(r[1]), 30, true]]);
    } else if (data.totals.length) {
      const qc = table([["מוצר", .78], ["כמות", .22]]);
      newPage("כמויות להכנה"); header(qc);
      let units = 0;
      data.totals.forEach(t => {
        units += t[1];
        const lines = wrap(t[0], qc[0].w - 30, 28, true), h = lines.length * 36 + 24;
        if (y + h > bottom) { newPage("כמויות להכנה (המשך)"); header(qc); }
        lines.forEach((l, n) => text(l, qc[0].right - 15, y + 14 + n * 36, 28, true));
        text(fmt(t[1]), qc[1].left + qc[1].w / 2, y + 10, 38, true, "center");
        frame(qc, h); y += h;
      });
      if (y + 40 > H - M) { newPage("כמויות להכנה (המשך)"); }
      text("סה\"כ " + fmt(units) + " יחידות", W - M, y + 12, 26, true);
    }
    pages.forEach((cv, i) => { g = cv.getContext("2d"); text("עמוד " + (i + 1) + " מתוך " + pages.length, M, H - M + 6, 16, false, "left", "#777"); });
    return pages;
  }

  const load = () => window.jspdf ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"; s.onload = ok; s.onerror = () => { s.remove(); no(new Error("טעינת הספרייה נכשלה")); }; document.head.appendChild(s); });

  async function make(f) {
    if (!(f.rows || []).length) throw new Error("אין הזמנות");
    await load();
    try { await Promise.all([document.fonts.load("400 20px Heebo", "אב"), document.fonts.load("700 20px Heebo", "אב")]); } catch (e) {}
    // רשימת המוצרים מהטופס – לשמות המלאים של הבחירות בדילים
    let cfg = null;
    if (f.api) try { cfg = (await (await fetch(f.api + "?api=config", { credentials: "omit" })).json()).data; } catch (e) {}
    const pdf = new window.jspdf.jsPDF({ unit: "mm", format: "a4" });
    draw(f, cfg).forEach((cv, i) => { if (i) pdf.addPage(); pdf.addImage(cv.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297); });
    const d = new Date();
    const name = ("הזמנות " + f.name + " " + d.getDate() + "-" + (d.getMonth() + 1)).replace(/[\\/:*?"<>|]/g, "") + ".pdf";
    return new File([pdf.output("arraybuffer")], name, { type: "application/pdf" });
  }
  window.ProducerPDF = { make: make, draw: draw, parse: parse, breakdown: breakdown };
})();
