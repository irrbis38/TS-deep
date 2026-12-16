Задача 4 (алгоритмическая).

```ts
function describe(x: string | number | null | undefined): string
```

Правила:

null или undefined: вернуть "empty";
строка: если после обрезки пробелов по краям она пустая, вернуть "blank", иначе "text:" + обрезанная строка;
число: если NaN, вернуть "nan", иначе "num:" + число (для 0 результат "num:0").
