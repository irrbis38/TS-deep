type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function h(s: Shape) {
  s.radius;                 // строка 1. ошибка, т.к. сначала надо убедиться, что есть такое свойство
  if (s.kind === "circle") {
    s.radius;               // строка 2. ошибки не будет, т.к. мы убедились, что это kind: "circle"
    s.side;                 // строка 3. ошибка, т.к. у объекта с kind: "circle" нет свойства "side"
  }
  if (s.kind === "triangle") {   // строка 4. ошибка, т.к. нет такого типа
    s;
  }
}

interface User { name: string }
function k(x: unknown) {
  if (x instanceof User) {} // строка 5. будет ошибка, т.к. мы пытаемся использовать тип, как значение
}
