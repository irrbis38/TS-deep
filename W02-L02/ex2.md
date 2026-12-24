Задача 2. Ошибка компиляции?

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function h(s: Shape) {
  s.radius;                 // строка 1
  if (s.kind === "circle") {
    s.radius;               // строка 2
    s.side;                 // строка 3
  }
  if (s.kind === "triangle") {   // строка 4
    s;
  }
}

interface User { name: string }
function k(x: unknown) {
  if (x instanceof User) {} // строка 5
}
```
