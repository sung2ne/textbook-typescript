
// 인라인으로 객체 타입 정의
function printUser(user: { name: string; age: number }): void {
  console.log(`${user.name} (${user.age})`);
}

printUser({ name: "Alice", age: 30 });
printUser({ name: "Bob" });  // Error: Property 'age' is missing
