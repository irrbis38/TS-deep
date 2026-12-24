Задача 1. Какой тип у переменной в отмеченных местах?

```ts
type Cat = { meow: () => void };
type Dog = { bark: () => void };
type Bird = { fly: () => void; name: string };

function f(p: Cat | Dog | Bird) {
  if ("meow" in p) {
    p;                      // а
  } else {
    p;                      // б
  }
  if ("fly" in p) {
    p;                      // в
  }
}

class A { a = 1 }
class B { b = 2 }
function g(x: A | B | null) {
  if (x instanceof A) {
    x;                      // г
  } else {
    x;                      // д
  }
}
```
