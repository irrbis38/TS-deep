Задача 3 (охота на баг).

```ts
enum Status { Active, Inactive }
type Mode = "r" | "w";
function open(mode: Mode) { return mode; }
let m = "r";
open(m);                                  // строка 1
const s: Status = Status.Active;
console.log(Status[s]);                   // строка 2
const t = ["r", "w"];
open(t[0]);                               // строка 3
const u = ["r", "w"] as const;
open(u[0]);                               // строка 4
const v: [Mode, Mode] = ["r", "w"];
open(v[1]);                               // строка 5
```

а) Для каждой строки: ошибка компиляции или нет, и почему. Для строки 2 отдельно: что выведет console.log при выполнении.
б) Исправь минимально строки с ошибками, не меняя остальные. Приведи фрагмент целиком.
в) Что от фрагмента останется в JavaScript? Для Status опиши форму объекта.
