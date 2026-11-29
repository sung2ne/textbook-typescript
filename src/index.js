const { formatUserName } = require('./utils/formatters');
const { fetchUser } = require('./api/userApi');

async function main() {
  const user = await fetchUser(1);
  console.log(formatUserName(user));
}

main().catch(console.error);
