function describe(x: string | number | null | undefined): string {
  if (x === null || x === undefined) {
    return "empty";
  } else if (typeof x === "string") {
    const trimmed = x.trim();
    return trimmed.length > 0 ? `text:${trimmed}` : "blank";
  } else {
    return Number.isNaN(x) ? "nan" : `num:${x}`;
  }
}

// Сужение типа происходит в трёх местах за счёт контроля потока выполнения(Control Flow)
