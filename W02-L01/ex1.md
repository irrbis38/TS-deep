Задача 1. Какой тип у x и v в отмеченных местах?

```ts
function f(x: string | number | null) {
  if (x === null) {
    return;
  }
  x;                              // а
  if (typeof x === "string") {
    x;                            // б
  } else {
    x;                            // в
  }
  x;                              // г
}

function g(v: string | undefined) {
  if (!v) {
    v;                            // д
  } else {
    v;                            // е
  }
}
```
