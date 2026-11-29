
function processInput(input: string | number | boolean) {
  if (typeof input === "string") {
    // string
    console.log(input.split(""));
  } else if (typeof input === "number") {
    // number
    console.log(input * 2);
  } else {
    // boolean — 다른 경우의 수가 없으므로 TypeScript가 boolean으로 좁힙니다
    console.log(input ? "yes" : "no");
  }
}
