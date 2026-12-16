function f(x: string | number | null) {
  if (x === null) {
    return;
  }
  x;                              // а. здесь x будет иметь тип string | number
  if (typeof x === "string") {
    x;                            // б. здесь string
  } else {
    x;                            // в. здесь number
  }
  x;                              // г. а здесь опять string | number
}

function g(v: string | undefined) {
  if (!v) {
    v;                            // д. здесь v будет string | undefined, т.к. !v отсекает falsy-значение, а пустая строка это тоже falsy, стало быть v внутри условия может быть string или undefined
  } else {
    v;                            // е. здесь v будет string
  }
}
