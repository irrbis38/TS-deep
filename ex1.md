Задача 1. Какой тип у переменной в отмеченных местах?

```ts
type T = "a" | "b" | "c";

function f(x: T) {
  if (x === "a") {
    x;                       // а
  } else if (x === "b") {
    x;                       // б
  } else {
    x;                       // в
  }
}

function g(x: string | number | boolean) {
  if (typeof x === "string") {
    return;
  }
  if (typeof x === "number") {
    return;
  }
  x;                         // г
}

function isNum(x: unknown): boolean {
  return typeof x === "number";
}
function h(v: string | number) {
  if (isNum(v)) {
    v;                       // д
  }
}
