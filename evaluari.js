// Зачёты, аттестации и экзамены — отдельно для каждой группы.
//
// Чтобы запись появилась на сайте, заполни type и date:
//   subject — название предмета
//   type    — "atestare" (аттестация), "colocviu" (зачёт) или "examen" (экзамен)
//   date    — дата: "2027-01-15" или "15.01.2027"
//   time    — время, например "09:45" (можно оставить пустым)
//   teacher — преподаватель
//   room    — кабинет
//   note    — заметка, например "взять зачётку" (можно оставить пустым)
//
// Пока date пустая, запись на сайте не видна.
// После прошедшей даты запись сама переезжает в "Arhivă".
// Ещё одна аттестация или экзамен по тому же предмету: скопируй строку.
// Между строками { ... } обязательно должна быть запятая.
//
// Преподаватели подставлены из расписания — проверь, кто принимает на самом деле.

window.EVALUARI_DATA = {
  "ISTGCC-251": [
    { subject: "Electrotehnica aplicată", type: "examen", date: "18.01.2027", time: "09:45", teacher: "Chiciuc A", room: "10-331", note: "" },
    { subject: "Termotehnica construcțiilor", type: "examen", date: "16.12.2026", time: "09:00", teacher: "Begleţ N.", room: "9-240", note: "" },
    { subject: "Hidraulica", type: "examen", date: "24.12.2026", time: "09:00", teacher: "Șaragov I.", room: "9-134", note: "" },
    { subject: "Clădiri civile", type: "examen", date: "18.12.2026", time: "09:00", teacher: "Ciobanu N.", room: "10-129", note: "" },
    { subject: "L. străină III", type: "examen", date: "14.12.2026", time: "09:00", teacher: "Cebotari S.", room: "10-112", note: "" },
    { subject: "Rezistența materialelor", type: "examen", date: "12.01.2027", time: "11:30", teacher: "Balan V.", room: "10-123", note: "" },
    { subject: "Materiale de construcții", type: "examen", date: "20.01.2027", time: "15:00", teacher: "Proaspăt E.", room: "9-P20", note: "" },
    { subject: "Matematici speciale", type: "examen", date: "22.01.2027", time: "14:00", teacher: "Leah I.", room: "10-416", note: "" }
  ],
  "ISTGCC-251 D": [
    { subject: "Electrotehnica aplicată", type: "examen", date: "18.01.2027", time: "09:45", teacher: "Chiciuc A", room: "10-331", note: "" },
    { subject: "Termotehnica construcțiilor", type: "examen", date: "16.12.2026", time: "09:00", teacher: "Begleț N.", room: "9-240", note: "" },
    { subject: "Hidraulica", type: "examen", date: "21.12.2026", time: "10:00", teacher: "Șaragov I.", room: "9-134", note: "" },
    { subject: "Clădiri civile", type: "examen", date: "18.12.2026", time: "09:00", teacher: "Ciobanu N.", room: "10-129", note: "" },
    { subject: "L. străină III", type: "examen", date: "14.12.2026", time: "09:00", teacher: "Cebotari S.", room: "10-112", note: "" },
    { subject: "Rezistența materialelor", type: "examen", date: "12.01.2027", time: "11:30", teacher: "Balan V.", room: "10-123", note: "" },
    { subject: "Matematici speciale", type: "examen", date: "22.01.2027", time: "14:00", teacher: "Leah I.", room: "10-416", note: "" },
    { subject: "Sisteme de alimentare cu gaze I", type: "examen", date: "20.01.2027", time: "11:30", teacher: "Haiducova M.", room: "9-332", note: "" },
    { subject: "RAAC", type: "examen", date: "15.01.2027", time: "09:45", teacher: "Chetrari N.", room: "9-142", note: "" },
    { subject: "Generatoare de căldură", type: "examen", date: "23.12.2026", time: "11:00", teacher: "Andoni N.", room: "9-242", note: "" }
  ]
};
