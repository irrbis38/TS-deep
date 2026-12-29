Задача 3 (охота на баг).

```ts
type Animal =
  | { kind: "cat"; lives: number }
  | { kind: "dog"; tricks: string[] };

function describe(a: Animal): string {
  switch (a.kind) {
    case "cat":
      return `cat:${a.lives}`;
    case "dog":
      return `dog:${a.tricks.length}`;
  }
}
```

Через месяц в Animal добавили { kind: "bird"; wings: number }.

а) Будет ли ошибка компиляции в describe после добавления? Подумай про возвращаемый тип string и strict.
б) Что вернёт describe для птицы в рантайме?
в) Допиши describe так, чтобы компилятор в будущем сообщал о забытом варианте, а в рантайме неожиданное значение бросало ошибку. Приведи функцию целиком.
