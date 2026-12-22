/* Madar teaching-centre demo — seeded data, dates relative to today. */
(function () {
  function iso(offset) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  }
  function month(offset) {
    var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset);
    return d.toISOString().slice(0, 7);
  }
  window.SEED = {
    center_ar: "سنتر مَدار التعليمي",
    center_en: "Madar Learning Centre",
    months: [month(-1), month(0)],
    teachers: [
      { id: "t1", name_ar: "أ. محمود عبد الله", name_en: "Mr Mahmoud Abdallah", subject_ar: "رياضيات", subject_en: "Maths", phone: "01001112233" },
      { id: "t2", name_ar: "أ. سارة فتحي", name_en: "Ms Sara Fathy", subject_ar: "فيزياء", subject_en: "Physics", phone: "01112223344" },
      { id: "t3", name_ar: "أ. هدى سامي", name_en: "Ms Hoda Samy", subject_ar: "إنجليزي", subject_en: "English", phone: "01223334455" }
    ],
    groups: [
      { id: "g1", name_ar: "ثالثة ثانوي — رياضيات", name_en: "Grade 12 — Maths", teacherId: "t1", days: [0, 3], time: "16:00", room_ar: "قاعة ١", room_en: "Room 1", fee: 600, capacity: 14 },
      { id: "g2", name_ar: "ثالثة ثانوي — فيزياء", name_en: "Grade 12 — Physics", teacherId: "t2", days: [1, 4], time: "17:30", room_ar: "قاعة ٢", room_en: "Room 2", fee: 650, capacity: 12 },
      { id: "g3", name_ar: "ثانية ثانوي — رياضيات", name_en: "Grade 11 — Maths", teacherId: "t1", days: [2], time: "15:00", room_ar: "قاعة ١", room_en: "Room 1", fee: 550, capacity: 16 },
      { id: "g4", name_ar: "أولى ثانوي — إنجليزي", name_en: "Grade 10 — English", teacherId: "t3", days: [0, 2], time: "14:00", room_ar: "قاعة ٣", room_en: "Room 3", fee: 450, capacity: 18 }
    ],
    students: [
      { id: "s1", name_ar: "يوسف إبراهيم", name_en: "Youssef Ibrahim", groupId: "g1", guardian_ar: "إبراهيم سيد", guardian_en: "Ibrahim Sayed", phone: "01012345678", joined: iso(-120), active: true },
      { id: "s2", name_ar: "مريم أحمد", name_en: "Mariam Ahmed", groupId: "g1", guardian_ar: "أحمد كمال", guardian_en: "Ahmed Kamal", phone: "01198765432", joined: iso(-95), active: true },
      { id: "s3", name_ar: "عمر خالد", name_en: "Omar Khaled", groupId: "g1", guardian_ar: "خالد فؤاد", guardian_en: "Khaled Fouad", phone: "01234567890", joined: iso(-80), active: true },
      { id: "s4", name_ar: "نور الدين سامي", name_en: "Nour El Din Samy", groupId: "g2", guardian_ar: "سامي حسن", guardian_en: "Samy Hassan", phone: "01055556666", joined: iso(-70), active: true },
      { id: "s5", name_ar: "حبيبة مصطفى", name_en: "Habiba Mostafa", groupId: "g2", guardian_ar: "مصطفى علي", guardian_en: "Mostafa Aly", phone: "01554445566", joined: iso(-60), active: true },
      { id: "s6", name_ar: "أحمد طارق", name_en: "Ahmed Tarek", groupId: "g3", guardian_ar: "طارق منير", guardian_en: "Tarek Mounir", phone: "01077778888", joined: iso(-50), active: true },
      { id: "s7", name_ar: "سلمى عادل", name_en: "Salma Adel", groupId: "g3", guardian_ar: "عادل رشاد", guardian_en: "Adel Rashad", phone: "01066667777", joined: iso(-45), active: true },
      { id: "s8", name_ar: "زياد هشام", name_en: "Ziad Hesham", groupId: "g4", guardian_ar: "هشام لطفي", guardian_en: "Hesham Lotfy", phone: "01277776666", joined: iso(-40), active: true },
      { id: "s9", name_ar: "جنى وليد", name_en: "Jana Walid", groupId: "g4", guardian_ar: "وليد سمير", guardian_en: "Walid Samir", phone: "01088889999", joined: iso(-30), active: true },
      { id: "s10", name_ar: "كريم أشرف", name_en: "Karim Ashraf", groupId: "g2", guardian_ar: "أشرف نبيل", guardian_en: "Ashraf Nabil", phone: "01133334444", joined: iso(-20), active: true }
    ],
    payments: [
      { id: "p1", studentId: "s1", month: month(0), amount: 600, date: iso(-12), method: "cash", receipt: "RC-1041" },
      { id: "p2", studentId: "s2", month: month(0), amount: 600, date: iso(-11), method: "instapay", receipt: "RC-1042" },
      { id: "p3", studentId: "s4", month: month(0), amount: 650, date: iso(-10), method: "cash", receipt: "RC-1043" },
      { id: "p4", studentId: "s6", month: month(0), amount: 550, date: iso(-8), method: "cash", receipt: "RC-1044" },
      { id: "p5", studentId: "s8", month: month(0), amount: 450, date: iso(-6), method: "bank", receipt: "RC-1045" },
      { id: "p6", studentId: "s9", month: month(0), amount: 450, date: iso(-4), method: "cash", receipt: "RC-1046" },
      { id: "p7", studentId: "s1", month: month(-1), amount: 600, date: iso(-35), method: "cash", receipt: "RC-0987" },
      { id: "p8", studentId: "s2", month: month(-1), amount: 600, date: iso(-33), method: "cash", receipt: "RC-0988" }
    ],
    attendance: [
      { id: "a1", groupId: "g1", date: iso(-3), present: ["s1", "s2"], absent: ["s3"] },
      { id: "a2", groupId: "g2", date: iso(-2), present: ["s4", "s5"], absent: ["s10"] },
      { id: "a3", groupId: "g4", date: iso(-2), present: ["s8"], absent: ["s9"] }
    ]
  };
})();
