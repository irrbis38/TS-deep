type Result =
  | { status: "ok"; data: string }
  | { status: "error"; message: string }
  | { status: "loading" };

function render(r: Result): string {
  if (r.status === "ok") {
    return r.data
  } else if (r.status === "error") {
    return `Ошибка: ${r.message}`
  } else {
    return "Загрузка..."
  }
}

// TS сужает тип при каждой проверке
