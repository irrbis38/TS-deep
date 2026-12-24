Задача 3 (охота на баг).

```ts
type Event =
  | { type: string; x: number; y: number }
  | { type: string; key: string };

function handle(e: Event): string {
  if (e.type === "click") {
    return `${e.x}:${e.y}`;
  }
  return e.key;
}
```

Идея: событие "click" несёт координаты, любое другое событие несёт клавишу.

а) Есть ли ошибка компиляции? Где именно и почему?
б) Объясни, в чём корень проблемы.
в) Исправь минимально (приведи тип и функцию целиком).
