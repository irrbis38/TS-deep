Задача 2. Ошибка компиляции?

```ts
type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; s: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return s.r;
    case "square": return s.s;
    default: {
      const n: never = s;                 // строка 1
      return n;
    }
  }
}

type Shape2 =
  | { kind: "circle"; r: number }
  | { kind: "square"; s: number }
  | { kind: "tri"; b: number };

function area2(s: Shape2): number {
  switch (s.kind) {
    case "circle": return s.r;
    case "square": return s.s;
    default: {
      const n: never = s;                 // строка 2
      return 0;
    }
  }
}

function isStr(x: unknown): x is string {
  return typeof x === "number";           // строка 3
}
```

Для каждой строки: ошибка компиляции или нет, и почему. Для строки 3 отдельно: что будет при вызове isStr(5) и что TS будет считать после if (isStr(5)).
