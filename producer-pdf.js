/* PDF ליצרן: עמודי הזמנות (הזמנה לא נחתכת בין עמודים) ועמוד כמויות נפרד. בלי טלפונים ומיילים. */
(function () {
  const W = 1754, H = 1240, M = 48, FONT = "Heebo, 'DejaVu Sans', Arial, sans-serif";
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

  function draw(f) {
    const data = parse(f), color = /^#[0-9a-f]{6}$/i.test(f.color || "") ? f.color : "#8E3B5E";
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
      text("רכישות כדאיות · הופק ב-" + today, W - M, M + 48, 22);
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
      g.strokeStyle = "#222"; g.lineWidth = 3;
      g.strokeRect(cols[cols.length - 1].left, y, W - 2 * M, h);
    };
    const header = cols => {
      g.fillStyle = color; g.fillRect(M, y, W - 2 * M, 40);
      cols.forEach(c => text(c.title, c.left + c.w / 2, y + 9, 21, true, "center", "#fff"));
      frame(cols, 40); y += 40;
    };
    const bottom = H - M - 20;

    // ---- הזמנות ----
    // עמודת הערות מופיעה רק כשיש הערה, כדי להשאיר מקום למוצרים
    const hasNotes = data.orders.some(o => o.notes);
    const spec = [["num", "מס'", .04], ["name", "שם לקוח", .16], ["point", "נקודת איסוף", .13], ["mark", "הזמנה אחרונה", .11],
      ["items", "מוצר", hasNotes ? .36 : .44], ["qty", "כמות", .06]].concat(hasNotes ? [["notes", "הערות", .08]] : [], [["total", "לתשלום", .06]]);
    const sumW = spec.reduce((a, c) => a + c[2], 0);
    const list = table(spec.map(c => [c[1], c[2] / sumW])), oc = {};
    spec.forEach((c, i) => oc[c[0]] = list[i]);
    const S = 24, LH = 31, P = 8;
    newPage("ההזמנות"); header(list);
    let sum = 0;
    data.orders.forEach((o, i) => {
      sum += o.total || 0;
      const name = wrap(o.name, oc.name.w - 16, S, true), point = wrap(o.point, oc.point.w - 16, 22, true);
      const mark = o.mark ? wrap(o.mark, oc.mark.w - 12, 21) : [];
      const items = o.items.map(it => ({ lines: wrap(it.name, oc.items.w - 16, S, true), qty: it.qty }));
      if (o.bundles) items.push({ lines: wrap(o.bundles, oc.items.w - 16, 22), qty: "", plain: true });
      const notes = hasNotes && o.notes ? wrap(o.notes, oc.notes.w - 12, 21) : [];
      const itemsH = items.reduce((a, it) => a + it.lines.length * LH + P, 0);
      const h = Math.max(name.length * LH, point.length * 29, mark.length * 28, itemsH, notes.length * 28, LH) + P + 4;
      const first = !i || data.orders[i - 1].point !== o.point, BAND = 42;
      // כותרת נקודה לא נשארת לבד בתחתית עמוד, וחוזרת בראש עמוד המשך
      let band = first;
      if (y + h + (band ? BAND : 0) > bottom && y > M + 130) { newPage("ההזמנות (המשך)"); header(list); band = true; }
      if (band) {
        const n = data.orders.filter(x => x.point === o.point).length;
        g.fillStyle = "#e9e9e9"; g.fillRect(M, y, W - 2 * M, BAND);
        g.strokeStyle = "#222"; g.lineWidth = 3; g.strokeRect(M, y, W - 2 * M, BAND);
        text("📍 " + o.point + (first ? " · " + (n === 1 ? "הזמנה אחת" : n + " הזמנות") : " (המשך)"), W - M - 12, y + 7, 26, true, "right", color);
        y += BAND;
      }
      // הזמנה ארוכה מעמוד שלם: מוקטנת כדי שתיכנס
      const k = Math.min(1, (bottom - y) / h);
      g.save(); g.translate(0, y * (1 - k)); g.scale(1, k);
      const mid = c => c.left + c.w / 2;
      text(String(i + 1), mid(oc.num), y + P, 21, false, "center");
      name.forEach((l, n) => text(l, oc.name.right - 8, y + P + n * LH, S, true));
      point.forEach((l, n) => text(l, oc.point.right - 8, y + P + n * 29, 22, true));
      mark.forEach((l, n) => text(l, mid(oc.mark), y + P + n * 28, 21, o.mark === "חדש", "center"));
      let iy = y + P;
      items.forEach((it, n) => {
        if (n) { g.strokeStyle = "#999"; g.lineWidth = 1; g.beginPath(); g.moveTo(oc.qty.left, iy - 4); g.lineTo(oc.items.right, iy - 4); g.stroke(); }
        it.lines.forEach((l, j) => text(l, oc.items.right - 8, iy + j * LH, it.plain ? 22 : S, !it.plain));
        text(String(it.qty), mid(oc.qty), iy, 27, true, "center");
        iy += it.lines.length * LH + P;
      });
      notes.forEach((l, n) => text(l, oc.notes.right - 6, y + P + n * 28, 21));
      if (o.total !== "") text(fmt(o.total) + " ₪", mid(oc.total), y + P, 21, false, "center");
      g.restore();
      frame(list, h * k); y += h * k;
    });
    if (y + 46 > H - M) { newPage("ההזמנות (המשך)"); }
    text(data.orders.length + " הזמנות · סה\"כ " + fmt(sum) + " ₪", W - M, y + 12, 28, true);

    // ---- כמויות (עמוד נפרד) ----
    if (data.totals.length) {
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
    const pdf = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "landscape" });
    draw(f).forEach((cv, i) => { if (i) pdf.addPage("a4", "landscape"); pdf.addImage(cv.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 297, 210); });
    const d = new Date();
    const name = ("הזמנות " + f.name + " " + d.getDate() + "-" + (d.getMonth() + 1)).replace(/[\\/:*?"<>|]/g, "") + ".pdf";
    return new File([pdf.output("arraybuffer")], name, { type: "application/pdf" });
  }
  window.ProducerPDF = { make: make, draw: draw, parse: parse };
})();
