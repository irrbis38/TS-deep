type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; s: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return s.r;
    case "square": return s.s;
    default: {
      const n: never = s;                 // строка 1. Нет, это не ошибка компиляции, т.к. мы в кейсах перебрали все возможные варианты, поэтому default недостижим, т.е. имеет тип never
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
      const n: never = s;                 // строка 2. Здесь будет ошибка компиляции, т.к. мы не учли все возможные варианты. И тип будет не never, а { kind: "tri"; b: number }
      return 0;
    }
  }
}

function isStr(x: unknown): x is string {
  return typeof x === "number";           // строка 3. При вызове isStr(5) вернётся true, но x is string, поэтому после такой проверки x будет считаться строкой. Т.к. важен возвращаемый результат проверки - true или false, а не само выражение.
}
