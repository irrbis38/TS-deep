type Level = "debug" | "info" | "warn" | "error";
function parseLevel(input: string): Level | null {
  const value = input.trim().toLowerCase();
  if (value === "debug" || value === "info" || value === "warn" || value === "error") {
    return value;
  }

  return null;
}
