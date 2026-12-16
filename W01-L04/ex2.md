Задача 2. Ошибка компиляции?

```ts
interface Opts { name: string; retries?: number }
const o1: Opts = { name: "a" };                        // строка 1
const o2: Opts = { name: "a", retries: undefined };    // строка 2
const o3: Opts = { name: "a", retry: 3 };              // строка 3
function run(o: Opts) {
  const r: number = o.retries;                         // строка 4
}
run({ name: "a", extra: 1 });                          // строка 5
const raw = { name: "a", extra: 1 };
run(raw);                                              // строка 6
```
