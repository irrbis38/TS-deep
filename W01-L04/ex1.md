Задача 1. Какой тип выведет TS?

```ts
const a = [1, "a", null];                          // а
const b = { id: 1, tags: ["x"] } as const;         // б: тип b
const c = b.tags[0];                               // в
const d: { [key: string]: number } = { x: 1 };
const e = d.zzz;                                   // г
const f = [1, 2] as const;
const g = f.length;                                // д
```
