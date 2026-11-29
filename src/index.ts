import { formatUserName } from './utils/formatters';
import { fetchUser } from './api/userApi';

async function main(): Promise<void> {
  const user = await fetchUser(1);
  console.log(formatUserName(user));
}

main().catch(console.error);
