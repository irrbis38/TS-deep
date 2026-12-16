Задача 3 (охота на баг).

```ts
function total(count: number | undefined): number {
  if (!count) {
    return -1;
  }
  return count;
}
```

Идея функции: вернуть -1, если count не передан, иначе вернуть сам count.

а) Есть ли ошибка компиляции?
б) Что вернёт функция для total(5), total(undefined), total(0)?
в) В чём баг по отношению к идее функции? Исправь минимально (приведи функцию целиком).
