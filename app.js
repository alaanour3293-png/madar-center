/* Madar teaching-centre demo — students, groups, attendance, monthly payments, printable receipt. */
(function () {
  "use strict";
  var KEY = "madar_center_v1", LANG_KEY = "madar_lang";
  var lang = localStorage.getItem(LANG_KEY) || "ar";

  var T = {
    ar: {
      demoBar: "نسخة تجريبية — الطلاب والمجموعات والمدفوعات بيانات تجريبية ومحفوظة في متصفحك فقط",
      brandSub: "نظام إدارة سنتر تعليمي",
      nav_dashboard: "اللوحة", nav_students: "الطلاب", nav_groups: "المجموعات", nav_attendance: "الحضور", nav_payments: "المدفوعات",
      s_dashboard: "اللوحة", s_students: "طلاب", s_groups: "مجموعات", s_attendance: "حضور", s_payments: "مدفوعات",
      dashTitle: "لوحة السنتر", dashSub: "الطلاب والمجموعات والمصاريف الشهرية",
      students: "طلاب", groups: "مجموعات", expected: "المتوقع هذا الشهر", collected: "المحصل هذا الشهر",
      outstanding: "المتأخر على الطلاب", todaySessions: "حصص النهاردة", noSessions: "مفيش حصص النهاردة.",
      unpaidTitle: "طلاب لسه مدفعوش", allPaid: "كل الطلاب دفعتوا الشهر ده.",
      studentsTitle: "الطلاب", studentsSub: "كل طالب ومجموعته وولي أمره وحالة الدفع",
      newStudent: "طالب جديد", name: "الاسم", group: "المجموعة", guardian: "ولي الأمر", phone: "التليفون",
      paidThisMonth: "دفع الشهر", unpaid: "لم يدفع", attendanceRate: "نسبة الحضور",
      groupsTitle: "المجموعات", groupsSub: "كل مجموعة بمدرّسها ومواعيدها وعدد طلابها",
      teacher: "المدرّس", days: "الأيام", time: "الوقت", room: "القاعة", fee: "الاشتراك الشهري",
      monthlyValue: "قيمة المجموعة شهريًا", capacity: "السعة", full: "كامل",
      attendanceTitle: "الحضور", attendanceSub: "سجّل حضور حصة وسيظهر في نسبة حضور كل طالب",
      pickGroup: "اختار المجموعة", sessionDate: "تاريخ الحصة", present: "حاضر", absent: "غايب",
      saveAttendance: "احفظ الحضور", saved: "اتحفظ", lastSessions: "آخر الحصص",
      paymentsTitle: "المدفوعات", paymentsSub: "سجّل دفعة الشهر واستخرج إيصال",
      recordPayment: "تسجيل دفعة", amount: "المبلغ", month: "الشهر", method: "طريقة الدفع",
      receipt: "إيصال", receiptTitle: "إيصال استلام", printSummary: "ملخص ولي الأمر",
      m_cash: "نقدي", m_bank: "تحويل بنكي", m_instapay: "إنستاباي",
      save: "حفظ", cancel: "إلغاء", close: "تمام", print: "طباعة", printNow: "اطبع", back: "رجوع",
      studentFile: "ملف الطالب", paymentsHistory: "المدفوعات", attendanceHistory: "الحضور",
      nothing: "مفيش حاجة هنا لسه.", required: "اختار الطالب والمبلغ",
      reset: "رجّع البيانات التجريبية", confirmReset: "هترجع كل البيانات التجريبية من الأول؟",
      foot: "نسخة تجريبية من مَدار. البيانات في المتصفح ده بس، مفيش سيرفر.",
      center: "السنتر", student: "الطالب", date: "التاريخ", forMonth: "عن شهر",
      summaryTitle: "ملخص الطالب لولي الأمر", balance: "المتأخر", sessions: "حصص",
      attended: "حضر", missed: "غاب", demoStamp: "نسخة تجريبية", thanks: "شكرًا لمتابعتكم.",
      d0: "الأحد", d1: "الاثنين", d2: "الثلاثاء", d3: "الأربعاء", d4: "الخميس", d5: "الجمعة", d6: "السبت",
      active: "نشط", inactive: "موقوف"
    },
    en: {
      demoBar: "Demo — students, groups and payments are sample data, stored in your browser only",
      brandSub: "Learning centre management",
      nav_dashboard: "Dashboard", nav_students: "Students", nav_groups: "Groups", nav_attendance: "Attendance", nav_payments: "Payments",
      s_dashboard: "Home", s_students: "Students", s_groups: "Groups", s_attendance: "Attendance", s_payments: "Payments",
      dashTitle: "Centre dashboard", dashSub: "Students, groups and monthly fees",
      students: "Students", groups: "Groups", expected: "Expected this month", collected: "Collected this month",
      outstanding: "Owed by students", todaySessions: "Today's sessions", noSessions: "No sessions today.",
      unpaidTitle: "Students who have not paid", allPaid: "Everyone has paid this month.",
      studentsTitle: "Students", studentsSub: "Every student with their group, guardian and payment state",
      newStudent: "New student", name: "Name", group: "Group", guardian: "Guardian", phone: "Phone",
      paidThisMonth: "Paid this month", unpaid: "Not paid", attendanceRate: "Attendance",
      groupsTitle: "Groups", groupsSub: "Every group with its teacher, times and headcount",
      teacher: "Teacher", days: "Days", time: "Time", room: "Room", fee: "Monthly fee",
      monthlyValue: "Monthly value", capacity: "Capacity", full: "Full",
      attendanceTitle: "Attendance", attendanceSub: "Mark a session and it feeds each student's attendance rate",
      pickGroup: "Pick the group", sessionDate: "Session date", present: "Present", absent: "Absent",
      saveAttendance: "Save attendance", saved: "Saved", lastSessions: "Recent sessions",
      paymentsTitle: "Payments", paymentsSub: "Record the monthly payment and print a receipt",
      recordPayment: "Record payment", amount: "Amount", month: "Month", method: "Method",
      receipt: "Receipt", receiptTitle: "Payment receipt", printSummary: "Parent summary",
      m_cash: "Cash", m_bank: "Bank transfer", m_instapay: "InstaPay",
      save: "Save", cancel: "Cancel", close: "Done", print: "Print", printNow: "Print", back: "Back",
      studentFile: "Student file", paymentsHistory: "Payments", attendanceHistory: "Attendance",
      nothing: "Nothing here yet.", required: "Pick the student and the amount",
      reset: "Reset demo data", confirmReset: "Reset all demo data back to the start?",
      foot: "A Madar demo. Data stays in this browser; there is no server.",
      center: "Centre", student: "Student", date: "Date", forMonth: "For the month of",
      summaryTitle: "Student summary for the guardian", balance: "Outstanding", sessions: "sessions",
      attended: "attended", missed: "missed", demoStamp: "Demo copy", thanks: "Thank you for following up.",
      d0: "Sunday", d1: "Monday", d2: "Tuesday", d3: "Wednesday", d4: "Thursday", d5: "Friday", d6: "Saturday",
      active: "Active", inactive: "Inactive"
    }
  };
  function t(k, vars) {
    var s = (T[lang] && T[lang][k]) || T.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace("{" + v + "}", vars[v]); });
    return s;
  }
  function pick(o, f) { return !o ? "" : (lang === "en" ? (o[f + "_en"] || o[f + "_ar"] || "") : (o[f + "_ar"] || o[f + "_en"] || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function money(n) {
    var s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n || 0));
    return lang === "en" ? "EGP " + s : s + " ج.م";
  }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function shiftISO(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  var MON_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) {
    var p = String(iso).split("-"), y = +p[0], m = +p[1], d = +p[2];
    return lang === "en" ? d + " " + MON_EN[m - 1] + " " + y : d + " " + MON_AR[m - 1] + " " + y;
  }
  function fmtMonth(ym) {
    var p = String(ym).split("-");
    return (lang === "en" ? MON_EN[+p[1] - 1] : MON_AR[+p[1] - 1]) + " " + p[0];
  }

  var state;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return JSON.parse(JSON.stringify(window.SEED));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();

  function group(id) { return state.groups.filter(function (g) { return g.id === id; })[0]; }
  function teacher(id) { return state.teachers.filter(function (x) { return x.id === id; })[0]; }
  function student(id) { return state.students.filter(function (s) { return s.id === id; })[0]; }
  var CUR = function () { return new Date().toISOString().slice(0, 7); };
  function paidThisMonth(sid) {
    return state.payments.filter(function (p) { return p.studentId === sid && p.month === CUR(); });
  }
  function owes(sid) {
    var s = student(sid), g = s ? group(s.groupId) : null;
    if (!s || !g) return 0;
    var paid = paidThisMonth(sid).reduce(function (a, p) { return a + p.amount; }, 0);
    return Math.max(0, g.fee - paid);
  }
  function attendanceOf(sid) {
    var recs = state.attendance.filter(function (a) { return (a.present || []).indexOf(sid) > -1 || (a.absent || []).indexOf(sid) > -1; });
    var present = recs.filter(function (a) { return (a.present || []).indexOf(sid) > -1; }).length;
    return { sessions: recs.length, present: present, pct: recs.length ? Math.round(present / recs.length * 100) : null };
  }

  var IC = {
    dashboard: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
    students: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c-.2-2-.7-3.6-1.6-4.8 2.6-.3 4.3 1.4 4.6 4.8"/></svg>',
    groups: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M8 5v14M16 5v14"/></svg>',
    attendance: '<svg viewBox="0 0 24 24"><rect x="4" y="4.5" width="16" height="16" rx="3"/><path d="M8 3v3.5M16 3v3.5M4 9.5h16M8.5 14.5l2 2 4-4"/></svg>',
    payments: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12.5" rx="2.5"/><path d="M2.5 10.5h19M6.5 14.5h4"/></svg>'
  };
  var NAV = ["dashboard", "students", "groups", "attendance", "payments"];

  function paintChrome(route) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.getElementById("demoBar").textContent = t("demoBar");
    document.getElementById("brandName").textContent = lang === "en" ? "Madar" : "مَدار";
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langBtn").textContent = lang === "en" ? "عربي" : "EN";
    document.getElementById("coName").textContent = lang === "en" ? state.center_en : state.center_ar;
    document.getElementById("side").innerHTML = NAV.map(function (k) {
      return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("nav_" + k) + "</span></a>";
    }).join("");
    document.getElementById("tabbar").innerHTML = NAV.map(function (k) {
      return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("s_" + k) + "</span></a>";
    }).join("");
  }
  function head(title, sub, actions) {
    return '<div class="phead"><div><h1>' + title + '</h1><p class="sub">' + sub + "</p></div>" + (actions ? '<div class="btn-row">' + actions + "</div>" : "") + "</div>";
  }
  function pill(txt, cls) { return '<span class="pill ' + cls + '">' + txt + "</span>"; }

  /* ---------------- dashboard ---------------- */
  function viewDashboard() {
    var activeStudents = state.students.filter(function (s) { return s.active; });
    var expected = activeStudents.reduce(function (a, s) { var g = group(s.groupId); return a + (g ? g.fee : 0); }, 0);
    var collected = state.payments.filter(function (p) { return p.month === CUR(); }).reduce(function (a, p) { return a + p.amount; }, 0);
    var owed = activeStudents.reduce(function (a, s) { return a + owes(s.id); }, 0);
    var todayIdx = new Date().getDay();
    var sessions = state.groups.filter(function (g) { return g.days.indexOf(todayIdx) > -1; });
    var unpaid = activeStudents.filter(function (s) { return owes(s.id) > 0; });

    var html = head(t("dashTitle"), t("dashSub"), '<a class="btn btn-primary btn-sm" href="#/payments">' + t("recordPayment") + "</a>");
    html += '<div class="grid g4">' +
      '<div class="kpi ink"><div class="lab">' + t("students") + '</div><div class="val mono">' + activeStudents.length + '</div><div class="note">' + state.groups.length + " " + t("groups") + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("expected") + '</div><div class="val mono">' + money(expected) + "</div></div>" +
      '<div class="kpi good"><div class="lab">' + t("collected") + '</div><div class="val mono">' + money(collected) + '</div><div class="note">' + fmtMonth(CUR()) + "</div></div>" +
      '<div class="kpi ' + (owed > 0 ? "bad" : "good") + '"><div class="lab">' + t("outstanding") + '</div><div class="val mono">' + money(owed) + "</div></div>" +
      "</div>";

    html += '<div class="section"><h2>' + t("todaySessions") + "</h2>";
    html += sessions.length ? '<div class="rows">' + sessions.map(function (g) {
      var tc = teacher(g.teacherId), n = state.students.filter(function (s) { return s.groupId === g.id && s.active; }).length;
      return '<div class="row-card"><div class="who"><b>' + g.time + " · " + esc(pick(g, "name")) + "</b><span>" + esc(pick(tc, "name")) + " · " + esc(pick(g, "room")) + " · " + n + " " + t("students") + "</span></div>" +
        '<div class="end"><a class="btn btn-sm btn-ghost" href="#/attendance">' + t("attendanceTitle") + "</a></div></div>";
    }).join("") + "</div>" : '<div class="empty">' + t("noSessions") + "</div>";
    html += "</div>";

    html += '<div class="section"><h2>' + t("unpaidTitle") + "</h2>";
    html += unpaid.length ? '<div class="rows">' + unpaid.map(function (s) {
      var g = group(s.groupId);
      return '<div class="row-card" data-action="open-student" data-id="' + s.id + '" style="cursor:pointer"><div class="who"><b>' + esc(pick(s, "name")) + "</b><span>" + esc(pick(g, "name")) + " · " + esc(pick(s, "guardian")) + " · " + esc(s.phone) + "</span></div>" +
        '<div class="end"><b class="amt mono" style="color:#b42318">' + money(owes(s.id)) + "</b></div></div>";
    }).join("") + "</div>" : '<div class="empty">' + t("allPaid") + "</div>";
    html += "</div>";
    html += '<p class="foot-note">' + t("foot") + ' · <button type="button" data-action="reset">' + t("reset") + "</button></p>";
    return html;
  }

  /* ---------------- students ---------------- */
  function viewStudents() {
    var html = head(t("studentsTitle"), t("studentsSub"), '<button class="btn btn-primary btn-sm" data-action="new-student">' + t("newStudent") + "</button>");
    html += '<div class="rows">' + state.students.map(function (s) {
      var g = group(s.groupId), due = owes(s.id), a = attendanceOf(s.id);
      return '<div class="row-card" data-action="open-student" data-id="' + s.id + '" style="cursor:pointer"><div class="who"><b>' + esc(pick(s, "name")) + "</b><span>" + esc(pick(g, "name")) + " · " + esc(pick(s, "guardian")) + " · " + esc(s.phone) + "</span></div>" +
        '<div class="end"><span class="small muted">' + (a.pct === null ? "—" : a.pct + "%") + "</span>" +
        (due > 0 ? pill(t("unpaid") + " " + money(due), "p-red") : pill(t("paidThisMonth"), "p-green")) + "</div></div>";
    }).join("") + "</div>";
    return html;
  }

  /* ---------------- groups ---------------- */
  function viewGroups() {
    var html = head(t("groupsTitle"), t("groupsSub"));
    html += '<div class="grid g2">' + state.groups.map(function (g) {
      var tc = teacher(g.teacherId);
      var n = state.students.filter(function (s) { return s.groupId === g.id && s.active; }).length;
      var days = g.days.map(function (d) { return t("d" + d); }).join(" · ");
      return '<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><b>' + esc(pick(g, "name")) + '</b><div class="small muted">' + esc(pick(tc, "name")) + "</div></div>" +
        '<span class="pill ' + (n >= g.capacity ? "p-amber" : "p-green") + '">' + n + "/" + g.capacity + "</span></div>" +
        '<div class="small" style="margin-top:8px">' + days + " · " + g.time + " · " + esc(pick(g, "room")) + "</div>" +
        '<div class="totals" style="margin-top:10px"><div><span>' + t("fee") + '</span><b class="mono">' + money(g.fee) + "</b></div>" +
        '<div class="grand"><span>' + t("monthlyValue") + '</span><b class="mono">' + money(g.fee * n) + "</b></div></div></div>";
    }).join("") + "</div>";
    return html;
  }

  /* ---------------- attendance ---------------- */
  var attDraft = { groupId: "g1", date: todayISO(), present: {} };
  function viewAttendance() {
    var g = group(attDraft.groupId) || state.groups[0];
    attDraft.groupId = g.id;
    var roster = state.students.filter(function (s) { return s.groupId === g.id && s.active; });
    var html = head(t("attendanceTitle"), t("attendanceSub"));
    html += '<div class="card" style="margin-bottom:14px"><div class="f2"><label class="field"><span>' + t("pickGroup") + '</span><select id="attGroup">' +
      state.groups.map(function (x) { return '<option value="' + x.id + '"' + (x.id === g.id ? " selected" : "") + ">" + esc(pick(x, "name")) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field"><span>' + t("sessionDate") + '</span><input id="attDate" type="date" value="' + attDraft.date + '"></label></div></div>';
    html += '<div class="rows">' + roster.map(function (s) {
      var state_ = attDraft.present[s.id] === undefined ? "present" : attDraft.present[s.id];
      return '<div class="row-card"><div class="who"><b>' + esc(pick(s, "name")) + "</b><span>" + esc(pick(s, "guardian")) + "</span></div>" +
        '<div class="end btn-row"><button class="btn btn-sm ' + (state_ === "present" ? "btn-primary" : "btn-ghost") + '" data-action="mark" data-id="' + s.id + '" data-v="present">' + t("present") + "</button>" +
        '<button class="btn btn-sm ' + (state_ === "absent" ? "btn-primary" : "btn-ghost") + '" data-action="mark" data-id="' + s.id + '" data-v="absent">' + t("absent") + "</button></div></div>";
    }).join("") + "</div>";
    html += '<div style="margin-top:14px"><button class="btn btn-primary btn-block" data-action="save-attendance">' + t("saveAttendance") + "</button></div>";
    html += '<div class="section"><h2>' + t("lastSessions") + "</h2><div class='rows'>" + state.attendance.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 5).map(function (a) {
      var gg = group(a.groupId);
      return '<div class="row-card"><div class="who"><b>' + fmtDate(a.date) + " · " + esc(pick(gg, "name")) + "</b><span>" + (a.present || []).length + " " + t("present") + " · " + (a.absent || []).length + " " + t("absent") + "</span></div></div>";
    }).join("") + "</div></div>";
    return html;
  }

  /* ---------------- payments ---------------- */
  function viewPayments() {
    var list = state.payments.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var monthTotal = state.payments.filter(function (p) { return p.month === CUR(); }).reduce(function (a, p) { return a + p.amount; }, 0);
    var html = head(t("paymentsTitle"), t("paymentsSub"), '<button class="btn btn-primary btn-sm" data-action="new-payment">' + t("recordPayment") + "</button>");
    html += '<div class="grid g2" style="margin-bottom:14px"><div class="kpi"><div class="lab">' + t("collected") + '</div><div class="val mono">' + money(monthTotal) + '</div><div class="note">' + fmtMonth(CUR()) + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("outstanding") + '</div><div class="val mono">' + money(state.students.reduce(function (a, s) { return a + owes(s.id); }, 0)) + "</div></div></div>";
    html += '<div class="rows">' + list.map(function (p) {
      var s = student(p.studentId);
      return '<div class="row-card"><div class="who"><b>' + esc(p.receipt) + " · " + esc(s ? pick(s, "name") : "") + "</b><span>" + fmtDate(p.date) + " · " + fmtMonth(p.month) + " · " + t("m_" + p.method) + "</span></div>" +
        '<div class="end"><b class="amt mono">' + money(p.amount) + '</b><a class="btn btn-sm btn-ghost" href="#/receipt/' + p.id + '">' + t("receipt") + "</a></div></div>";
    }).join("") + "</div>";
    return html;
  }

  /* ---------------- print: receipt ---------------- */
  function viewReceipt(id) {
    var p = state.payments.filter(function (x) { return x.id === id; })[0];
    if (!p) return '<div class="empty">' + t("nothing") + '</div><p class="foot-note"><a href="#/payments">' + t("back") + "</a></p>";
    var s = student(p.studentId), g = s ? group(s.groupId) : null;
    var html = '<div class="no-print" style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<a class="btn btn-sm btn-ghost" href="#/payments">‹ ' + t("back") + '</a><button class="btn btn-sm btn-primary" data-action="do-print">' + t("printNow") + "</button></div>";
    html += '<div class="print-doc"><div class="pd-head"><div><div class="pd-co">' + esc(lang === "en" ? state.center_en : state.center_ar) + '</div><div class="pd-meta">' + esc(t("receiptTitle")) + "</div></div>" +
      '<div class="pd-title"><b>' + esc(t("receiptTitle")) + "</b><span>" + esc(p.receipt) + "</span></div></div>" +
      '<div class="pd-grid"><div><div class="pd-lab">' + t("student") + "</div><b>" + esc(pick(s, "name")) + '</b><div class="pd-meta">' + esc(pick(g, "name")) + '</div><div class="pd-meta">' + esc(pick(s, "guardian")) + " · " + esc(s.phone) + "</div></div>" +
      '<div><div class="pd-lab">' + t("date") + "</div><b>" + fmtDate(p.date) + '</b><div class="pd-lab" style="margin-top:6px">' + t("forMonth") + "</div><b>" + fmtMonth(p.month) + "</b></div></div>" +
      '<table class="pd-table"><thead><tr><th>' + t("forMonth") + '</th><th class="num">' + t("amount") + '</th><th>' + t("method") + "</th></tr></thead><tbody><tr><td>" + fmtMonth(p.month) + '</td><td class="num">' + money(p.amount) + "</td><td>" + t("m_" + p.method) + "</td></tr></tbody></table>" +
      '<div class="pd-totals"><div class="grand"><span>' + t("amount") + '</span><b>' + money(p.amount) + "</b></div>" +
      "<div><span>" + t("balance") + '</span><b>' + money(owes(p.studentId)) + "</b></div></div>" +
      '<div class="pd-foot"><span>' + t("thanks") + '</span><span class="pd-stamp">' + t("demoStamp") + "</span></div></div>";
    return html;
  }

  /* ---------------- print: parent summary ---------------- */
  function viewSummary(id) {
    var s = student(id);
    if (!s) return '<div class="empty">' + t("nothing") + '</div><p class="foot-note"><a href="#/students">' + t("back") + "</a></p>";
    var g = group(s.groupId), a = attendanceOf(s.id);
    var pays = state.payments.filter(function (p) { return p.studentId === s.id; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; });
    var html = '<div class="no-print" style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<a class="btn btn-sm btn-ghost" href="#/students">‹ ' + t("back") + '</a><button class="btn btn-sm btn-primary" data-action="do-print">' + t("printNow") + "</button></div>";
    html += '<div class="print-doc"><div class="pd-head"><div><div class="pd-co">' + esc(lang === "en" ? state.center_en : state.center_ar) + '</div><div class="pd-meta">' + esc(t("summaryTitle")) + "</div></div>" +
      '<div class="pd-title"><b>' + esc(pick(s, "name")) + "</b><span>" + fmtDate(todayISO()) + "</span></div></div>" +
      '<div class="pd-grid"><div><div class="pd-lab">' + t("group") + "</div><b>" + esc(pick(g, "name")) + '</b><div class="pd-meta">' + esc(pick(teacher(g.teacherId), "name")) + "</div></div>" +
      '<div><div class="pd-lab">' + t("guardian") + "</div><b>" + esc(pick(s, "guardian")) + '</b><div class="pd-meta">' + esc(s.phone) + "</div></div></div>" +
      '<div class="pd-grid"><div><div class="pd-lab">' + t("attendanceRate") + "</div><b>" + (a.pct === null ? "—" : a.pct + "%") + '</b><div class="pd-meta">' + a.present + " " + t("attended") + " · " + (a.sessions - a.present) + " " + t("missed") + "</div></div>" +
      '<div><div class="pd-lab">' + t("balance") + "</div><b>" + money(owes(s.id)) + '</b><div class="pd-meta">' + t("fee") + ": " + money(g.fee) + "</div></div></div>" +
      '<table class="pd-table"><thead><tr><th>' + t("receipt") + '</th><th>' + t("forMonth") + '</th><th>' + t("date") + '</th><th class="num">' + t("amount") + "</th></tr></thead><tbody>" +
      pays.map(function (p) { return "<tr><td>" + esc(p.receipt) + "</td><td>" + fmtMonth(p.month) + "</td><td>" + fmtDate(p.date) + '</td><td class="num">' + money(p.amount) + "</td></tr>"; }).join("") +
      "</tbody></table>" +
      '<div class="pd-foot"><span>' + t("thanks") + '</span><span class="pd-stamp">' + t("demoStamp") + "</span></div></div>";
    return html;
  }

  /* ---------------- modals ---------------- */
  function openModal(title, body, foot) {
    document.getElementById("modalCard").innerHTML = '<div class="modal-head"><h2>' + title + '</h2><button class="x" type="button" data-action="close">✕</button></div>' + body + (foot || "");
    document.getElementById("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    document.getElementById("modal").hidden = true;
    document.getElementById("modalCard").innerHTML = "";
    document.body.style.overflow = "";
  }
  function toast(m) {
    var el = document.getElementById("toast");
    el.textContent = m; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function studentModal(id) {
    var s = student(id), g = group(s.groupId), a = attendanceOf(s.id);
    var pays = state.payments.filter(function (p) { return p.studentId === id; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; });
    var body = '<div class="stat"><span>' + t("group") + "</span><b>" + esc(pick(g, "name")) + "</b></div>" +
      '<div class="stat"><span>' + t("guardian") + "</span><b>" + esc(pick(s, "guardian")) + "</b></div>" +
      '<div class="stat"><span>' + t("phone") + "</span><b>" + esc(s.phone) + "</b></div>" +
      '<div class="stat"><span>' + t("attendanceRate") + "</span><b>" + (a.pct === null ? "—" : a.pct + "% (" + a.present + "/" + a.sessions + ")") + "</b></div>" +
      '<div class="stat"><span>' + t("balance") + "</span><b>" + money(owes(id)) + "</b></div>" +
      '<h3 style="margin-top:14px">' + t("paymentsHistory") + "</h3>" +
      (pays.length ? '<div class="rows">' + pays.map(function (p) {
        return '<div class="row-card"><div class="who"><b>' + fmtMonth(p.month) + "</b><span>" + fmtDate(p.date) + " · " + t("m_" + p.method) + " · " + esc(p.receipt) + '</span></div><div class="end"><b class="mono">' + money(p.amount) + "</b></div></div>";
      }).join("") + "</div>" : '<p class="small muted">' + t("nothing") + "</p>");
    openModal(t("studentFile") + " · " + pick(s, "name"), body,
      '<div class="modal-foot"><a class="btn btn-ghost" href="#/summary/' + id + '">' + t("printSummary") + '</a><button class="btn btn-primary" data-action="pay-student" data-id="' + id + '">' + t("recordPayment") + "</button></div>");
  }

  function studentForm() {
    return '<form id="fs"><label class="field"><span>' + t("name") + '</span><input name="name" required></label>' +
      '<label class="field"><span>' + t("group") + '</span><select name="groupId">' + state.groups.map(function (g) { return '<option value="' + g.id + '">' + esc(pick(g, "name")) + "</option>"; }).join("") + "</select></label>" +
      '<div class="f2"><label class="field"><span>' + t("guardian") + '</span><input name="guardian"></label>' +
      '<label class="field"><span>' + t("phone") + '</span><input name="phone" inputmode="tel"></label></div>' +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("save") + "</button></div></form>";
  }

  function paymentForm(sid) {
    var s = sid ? student(sid) : state.students[0];
    var g = s ? group(s.groupId) : null;
    return '<form id="fp"><label class="field"><span>' + t("student") + '</span><select name="studentId">' +
      state.students.map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? " selected" : "") + ">" + esc(pick(x, "name")) + " · " + esc(pick(group(x.groupId), "name")) + "</option>"; }).join("") + "</select></label>" +
      '<div class="f2"><label class="field"><span>' + t("amount") + '</span><input name="amount" type="number" min="1" step="1" value="' + (g ? g.fee : 0) + '" required></label>' +
      '<label class="field"><span>' + t("month") + '</span><input name="month" type="month" value="' + CUR() + '"></label></div>' +
      '<div class="f2"><label class="field"><span>' + t("method") + '</span><select name="method"><option value="cash">' + t("m_cash") + '</option><option value="instapay">' + t("m_instapay") + '</option><option value="bank">' + t("m_bank") + "</option></select></label>" +
      '<label class="field"><span>' + t("date") + '</span><input name="date" type="date" value="' + todayISO() + '"></label></div>' +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("save") + "</button></div></form>";
  }

  /* ---------------- routing ---------------- */
  var routes = { dashboard: viewDashboard, students: viewStudents, groups: viewGroups, attendance: viewAttendance, payments: viewPayments, receipt: viewReceipt, summary: viewSummary };
  function currentRoute() {
    var parts = (location.hash || "#/dashboard").replace(/^#\/?/, "").split("/");
    return { name: routes[parts[0]] ? parts[0] : "dashboard", id: parts[1] || "" };
  }
  function render() {
    var r = currentRoute();
    paintChrome(r.name);
    document.getElementById("app").innerHTML = routes[r.name](r.id);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var a = el.getAttribute("data-action"), id = el.getAttribute("data-id");
    if (a === "close") { closeModal(); return; }
    if (a === "do-print") { window.print(); return; }
    if (a === "reset") {
      if (confirm(t("confirmReset"))) { state = JSON.parse(JSON.stringify(window.SEED)); save(); render(); toast(t("saved")); }
      return;
    }
    if (a === "open-student") { studentModal(id); return; }
    if (a === "new-student") { openModal(t("newStudent"), studentForm()); return; }
    if (a === "new-payment") { openModal(t("recordPayment"), paymentForm(null)); return; }
    if (a === "pay-student") { closeModal(); openModal(t("recordPayment"), paymentForm(id)); return; }
    if (a === "mark") {
      attDraft.present[id] = el.getAttribute("data-v");
      render(); return;
    }
    if (a === "save-attendance") {
      var g = group(attDraft.groupId);
      var roster = state.students.filter(function (s) { return s.groupId === g.id && s.active; });
      var present = [], absent = [];
      roster.forEach(function (s) { (attDraft.present[s.id] === "absent" ? absent : present).push(s.id); });
      var existing = state.attendance.filter(function (x) { return x.groupId === g.id && x.date === attDraft.date; })[0];
      if (existing) { existing.present = present; existing.absent = absent; }
      else state.attendance.push({ id: uid("a"), groupId: g.id, date: attDraft.date, present: present, absent: absent });
      save(); render(); toast(t("saved"));
      return;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "attGroup") { attDraft.groupId = e.target.value; attDraft.present = {}; render(); }
    if (e.target.id === "attDate") { attDraft.date = e.target.value; }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "fs") {
      e.preventDefault();
      var fd = new FormData(e.target);
      var nm = (fd.get("name") || "").toString().trim();
      if (!nm) { toast(t("required")); return; }
      var gd = (fd.get("guardian") || "").toString();
      state.students.push({ id: uid("s"), name_ar: nm, name_en: nm, groupId: fd.get("groupId"), guardian_ar: gd, guardian_en: gd, phone: (fd.get("phone") || "").toString(), joined: todayISO(), active: true });
      save(); closeModal(); render(); toast(t("saved"));
      return;
    }
    if (e.target.id === "fp") {
      e.preventDefault();
      var fd2 = new FormData(e.target);
      var amt = +fd2.get("amount") || 0;
      if (!fd2.get("studentId") || amt <= 0) { toast(t("required")); return; }
      var nums = state.payments.map(function (p) { return +String(p.receipt).replace(/\D/g, ""); });
      var no = "RC-" + (Math.max.apply(null, nums.concat([1040])) + 1);
      var pay = { id: uid("p"), studentId: fd2.get("studentId"), month: fd2.get("month") || CUR(), amount: amt, date: fd2.get("date") || todayISO(), method: fd2.get("method") || "cash", receipt: no };
      state.payments.push(pay);
      save(); closeModal(); render(); toast(t("saved"));
      location.hash = "#/receipt/" + pay.id;
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !document.getElementById("modal").hidden) closeModal();
  });
  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
