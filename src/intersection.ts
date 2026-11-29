
interface HasName {
  name: string;
}

interface HasAge {
  age: number;
}

interface HasEmail {
  email: string;
}

type Person = HasName & HasAge;
type Contact = HasName & HasEmail;
type FullProfile = HasName & HasAge & HasEmail;

const person: Person = { name: "Alice", age: 30 };
const contact: Contact = { name: "Bob", email: "bob@example.com" };

const profile: FullProfile = {
  name: "Carol",
  age: 25,
  email: "carol@example.com",
};
