type Cmd = { type: "add"; a: number; b: number } | { type: "neg"; a: number } | { type: "reset" };

function assertionNever(x: never): never {
  throw new Error("Unexpected: " + String(x));
}

function run(c: Cmd): number {
  if (c.type === "add") { // здесь происходит сужение типа
    return c.a + c.b;
  } else if (c.type === "neg") { // здесь происходит сужение типа
    return -c.a;
  } else if (c.type === "reset") { // здесь происходит сужение типа
    return 0;
  } else {
    return assertionNever(c);
  }
}

function isCmd(x: unknown): x is Cmd {
  if (typeof x !== "object" || x === null || !("type" in x)) { // сужение типа
    return false;
  }

  if (x.type === "add") { // здесь сужение типа
    return (
      "a" in x &&
      "b" in x &&
      typeof x.a === "number" &&
      typeof x.b === "number"
    );
  }

  if (x.type === "neg") { // здесь сужение типа
    return "a" in x && typeof x.a ==="number";
  }

  if (x.type === "reset") { // здесь сужение типа
    return true;
  }

  return false;
}
