
const DAYS: readonly string[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

DAYS.push("Sat");    // Error: Property 'push' does not exist on type 'readonly string[]'
DAYS[0] = "Sunday";  // Error: Index signature in type 'readonly string[]' only permits reading

// ReadonlyArray<T>도 동일
const CODES: ReadonlyArray<number> = [200, 201, 404, 500];
