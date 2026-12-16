enum Status { Active, Inactive }
type Mode = "r" | "w";
function open(mode: Mode) { return mode; }
let m = "r";
open(m);                                  // строка 1
// Да, ошибка
// Причина: let m = "r" выводит тип string (не литерал "r"), потому что let расширяет литерал до string. string не присваивается Mode ("r" | "w"). Флага, который бы это включал/выключал, тут нет — это базовое поведение вывода типов для let.

const s: Status = Status.Active;
console.log(Status[s]);                   // строка 2
// Нет ошибки
// Причина: s имеет тип Status, значение Status.Active = 0. Числовой enum сгенерирует обратное отображение { 0: "Active", 1: "Inactive", Active: 0, Inactive: 1 }. Status[0] → "Active". Компилятор не ошибки не даёт: Status как тип — это union Status.Active | Status.Inactive, и индексация Status[s] принимает это значение.

const t = ["r", "w"];
open(t[0]);                               // строка 3
// Да, ошибка
// Причина: const t = ["r", "w"] — массив, выведенный как string[] (без as const литералы в массиве расширяются до string). t[0] имеет тип string (и noUncheckedIndexedAccess выключен, так что не string | undefined), string не присваивается Mode.

const u = ["r", "w"] as const;
open(u[0]);                               // строка 4
// Ошибки нет
// Причина: const u = ["r", "w"] as const — readonly ["r", "w"]. u[0] имеет тип "r", который присваивается Mode.

const v: [Mode, Mode] = ["r", "w"];
open(v[1]);                               // строка 5
// Ошибки нет
// Причина: v аннотирован как [Mode, Mode], v[1] имеет тип Mode, что присваивается Mode.
