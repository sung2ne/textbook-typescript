
function formatDate(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString().split("T")[0];
  }
  // string
  return new Date(value).toISOString().split("T")[0];
}

function flatten<T>(value: T | T[]): T[] {
  if (Array.isArray(value)) {
    return value;
  }
  return [value];
}
