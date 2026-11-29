
async function loadModule() {
  // 동적 import는 Promise를 반환
  const { createUser } = await import("./user");
  const user = createUser("Bob", "bob@example.com");
  return user;
}
