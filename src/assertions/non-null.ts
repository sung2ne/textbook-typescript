
const input = document.getElementById("username"); // HTMLElement | null

// ! 없이 — 오류: 'input' is possibly 'null'.
// console.log(input.textContent);

// ! 사용 — 요소가 있다고 확신할 때
console.log(input!.textContent);

// 속성 접근 시에도 사용 가능
interface Config {
  database?: {
    host: string;
  };
}

const config: Config = { database: { host: "localhost" } };
console.log(config.database!.host); // database가 항상 있다고 확신할 때
