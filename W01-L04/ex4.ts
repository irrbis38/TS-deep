type Config = { host: string; port?: number };

function resolvePort(c: Config): number {
  if (c.port === undefined) {
    return 80
  } else if (Number.isInteger(c.port) && c.port >= 1 && c.port <= 65535) {
    return c.port
  } else {
    throw new Error("Invalid port")
  }
}

// Сужение типа происходит ровно один раз — после if (c.port === undefined) return 80;, механизм — control flow narrowing.
