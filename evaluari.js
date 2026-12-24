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
    { subject: "Electrotehnica aplicată", type: "", date: "", time: "", teacher: "Chiciuc A", room: "", note: "" },
    { subject: "Termotehnica construcțiilor", type: "", date: "", time: "", teacher: "Begleţ N.", room: "", note: "" },
    { subject: "Hidraulica", type: "", date: "", time: "", teacher: "Șaragov I.", room: "", note: "" },
    { subject: "Clădiri civile", type: "", date: "", time: "", teacher: "Ciobanu N.", room: "", note: "" },
    { subject: "L. străină III", type: "", date: "", time: "", teacher: "", room: "", note: "" },
    { subject: "Rezistența materialelor", type: "", date: "", time: "", teacher: "Balan V.", room: "", note: "" },
    { subject: "Materiale de construcții", type: "", date: "", time: "", teacher: "Proaspăt E.", room: "", note: "" },
    { subject: "Matematici speciale", type: "", date: "", time: "", teacher: "Leah I.", room: "", note: "" }
  ],
  "ISTGCC-251 D": [
    { subject: "Electrotehnica aplicată", type: "", date: "", time: "", teacher: "Chiciuc A.", room: "", note: "" },
    { subject: "Termotehnica construcțiilor", type: "", date: "", time: "", teacher: "Begleț N.", room: "", note: "" },
    { subject: "Hidraulica", type: "", date: "", time: "", teacher: "Șaragov I.", room: "", note: "" },
    { subject: "Clădiri civile", type: "", date: "", time: "", teacher: "Ciobanu N.", room: "", note: "" },
    { subject: "L. străină III", type: "", date: "", time: "", teacher: "", room: "", note: "" },
    { subject: "Rezistența materialelor", type: "", date: "", time: "", teacher: "Balan V.", room: "", note: "" },
    { subject: "Matematici speciale", type: "", date: "", time: "", teacher: "Leah I.", room: "", note: "" },
    { subject: "Sisteme de alimentare cu gaze I", type: "", date: "", time: "", teacher: "Haiducova M.", room: "", note: "" },
    { subject: "RAAC", type: "", date: "", time: "", teacher: "Chetrari N.", room: "", note: "" },
    { subject: "Generatoare de căldură", type: "", date: "", time: "", teacher: "Andoni N.", room: "", note: "" }
  ]
};
