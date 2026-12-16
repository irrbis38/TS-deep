Задача 4 (алгоритмическая).

```ts
type Config = { host: string; port?: number };
function resolvePort(c: Config): number
```

Правила:

если port не задан, вернуть 80;
если port целое число от 1 до 65535 включительно, вернуть его;
иначе бросить new Error("Invalid port").

Условия:

без any, без as, без !;
каждая ветка заканчивается return или throw;
укажи, где TS реально сужает тип и каким механизмом. Если нигде, скажи прямо.
