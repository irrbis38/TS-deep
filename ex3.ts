type Animal = { kind: "cat"; lives: number } | { kind: "dog"; tricks: string[] };

function assertNever(x: never): never {
  throw new Error ("Unexpected: " + String(x))
}

function describe(a: Animal): string {
  switch (a.kind) {
    case "cat":
      return `cat:${a.lives}`;
    case "dog":
      return `dog:${a.tricks.length}`;

    default: {
      return assertNever(a);
    }
  }
}

// 1. Да, будет ошибка, т.к. при добавлении нового типа возвращаться будет уже не string, а undefined
// 2. Вернёт undefined, т.к. мы обращаемся к несуществующему свойству
// 3. Необходимо добавил default
