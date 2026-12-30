type T = "a" | "b" | "c";

function f(x: T) {
  if (x === "a") {
    x;                       // а. будет тип "a", т.к. мы через if сужаем тип до литерального значения "a"
  } else if (x === "b") {
    x;                       // б. будет тип "b", т.к. мы через if сужаем тип до литерального значения "b"
  } else {
    x;                       // в. оставшееся значение, т.е. "c"
  }
}

function g(x: string | number | boolean) {
  if (typeof x === "string") {
    return;
  }
  if (typeof x === "number") {
    return;
  }
  x;                         // г. будет тип boolean, т.к. мы уже сузили с помощью двух предыдущих проверок
}

function isNum(x: unknown): boolean {
  return typeof x === "number";
}
function h(v: string | number) {
  if (isNum(v)) {
    v;                       // д. такой же тип и останется, т.е string | number, т.к. простые функции не сужают тип, надо использовать is
  }
}
