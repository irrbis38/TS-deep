Задача 2. Ошибка компиляции?

```ts
function a(x: string | number) {
  x.toFixed();                    // строка 1
  x.toString();                   // строка 2
  x.length;                       // строка 3
}
function b(x: string | null) {
  if (typeof x === "object") {
    x.length;                     // строка 4
  }
}
function c(x: number | undefined) {
  const y: number = x ?? 0;       // строка 5
  const z: number = x || 0;       // строка 6
  return x + 1;                   // строка 7
}
```
