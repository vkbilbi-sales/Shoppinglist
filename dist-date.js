/* תאריך חלוקה ומחזור – כרגע רק לחומוס. call = פונקציה ששולחת לשרת הטופס ומחזירה {date,every,once,today} */
window.DistDate = (function () {
  const DAY = 864e5;
  const ms = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
  const iso = t => new Date(t).toISOString().slice(0, 10);
  const he = t => new Date(t).getUTCDate() + "." + (new Date(t).getUTCMonth() + 1);
  const box = 'border:1px solid #9FB9B7;border-radius:8px;padding:.5rem .7rem;margin-top:.5rem';
  function upcoming(date, every, today, n) {
    let t = ms(date);
    while (t < ms(today)) t += every * 7 * DAY;
    return Array.from({ length: n }, (_, i) => he(t + i * every * 7 * DAY));
  }
  function mount(el, call) {
    function view(s) {
      const expired = s.once && s.date < s.today;
      const line = expired ? "⚠️ צריך לקבוע תאריך חלוקה" : s.once
        ? "📅 חלוקה הבאה: יום רביעי " + he(ms(s.date)) + " (חד־פעמי)"
        : "📅 חלוקה הבאה: יום רביעי " + upcoming(s.date, s.every, s.today, 1)[0] + " · כל " + s.every + " שבועות";
      el.innerHTML = '<div style="border:2px solid ' + (expired ? "#B3261E" : "#E0621F") + ';border-radius:10px;padding:.6rem .8rem;margin:.6rem 0">' +
        '<b>' + line + '</b> <button type="button" class="btn" style="border:1.5px solid #126F74;background:#fff" data-e>שינוי תאריך</button><div data-f></div></div>';
      el.querySelector("[data-e]").onclick = () => edit(s);
    }
    function edit(s) {
      const f = el.querySelector("[data-f]");
      f.innerHTML = '<div style="' + box + '"><label>תאריך חלוקה (יום רביעי) <input type="date" data-d min="' + s.today + '" value="' + (s.date < s.today ? "" : s.date) + '"></label></div>' +
        '<div style="' + box + '"><b>ואחרי התאריך הזה?</b><br>' +
        '<label><input type="radio" name="dm" data-a ' + (s.once ? "" : "checked") + '> להמשיך אוטומטית כל <input type="number" data-w min="1" max="12" value="' + s.every + '" style="width:4rem"> שבועות</label><br>' +
        '<label><input type="radio" name="dm" data-o ' + (s.once ? "checked" : "") + '> רק הפעם, ואחר כך תשאלו אותי</label></div>' +
        '<div style="' + box + '" data-n aria-live="polite"></div>' +
        '<button type="button" class="btn bg" data-s style="margin-top:.5rem">שמירה</button> <button type="button" class="btn" data-x style="margin-top:.5rem;border:1.5px solid #126F74;background:#fff">ביטול</button>';
      const q = x => f.querySelector("[data-" + x + "]");
      function check() {
        const d = q("d").value, w = +q("w").value, once = q("o").checked;
        let err = "";
        if (!d) err = "בחרי תאריך";
        else if (new Date(ms(d)).getUTCDay() !== 3) err = "התאריך חייב להיות יום רביעי";
        else if (d < s.today) err = "התאריך כבר עבר";
        else if (!once && !(Number.isInteger(w) && w >= 1 && w <= 12)) err = "מספר השבועות צריך להיות בין 1 ל-12";
        q("n").textContent = err || (once ? "החלוקה הבאה: " + he(ms(d)) + ". אחריה תתבקשי לקבוע תאריך." : "החלוקות הבאות: " + upcoming(d, w, s.today, 3).join(" , "));
        return !err;
      }
      f.oninput = f.onchange = check;
      check();
      q("x").onclick = () => { f.innerHTML = ""; };
      q("s").onclick = async () => {
        if (!check()) return;
        q("s").disabled = true; q("s").textContent = "שומרת…";
        try { view(await call({ date: q("d").value, every: q("w").value, once: q("o").checked ? 1 : 0 })); }
        catch (e) { q("s").disabled = false; q("s").textContent = "שמירה"; q("n").textContent = "⚠️ לא נשמר: " + (e.message || "נסי שוב"); }
      };
    }
    el.textContent = "⏳ בודקת את תאריך החלוקה…";
    call().then(view, () => { el.textContent = "⚠️ לא הצלחנו לקרוא את תאריך החלוקה"; });
  }
  return { mount, upcoming };
})();
