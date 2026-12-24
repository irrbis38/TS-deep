Задача 4 (алгоритмическая).

```ts
type Result =
  | { status: "ok"; data: string }
  | { status: "error"; message: string }
  | { status: "loading" };

function render(r: Result): string
```

Правила:

"ok": вернуть data;
"error": вернуть "Ошибка: " + message;
"loading": вернуть "Загрузка...".

Условия:

без any, без as, без !;
return во всех ветках;
один вопрос: сужает ли TS тип в твоих проверках или они только проверяют значение? Скажи, где сужает.
