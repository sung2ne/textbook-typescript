
interface AppSettings {
  theme: string;
}

interface AppSettings {
  fontSize: number;
}

// AppSettings는 두 선언이 합쳐진 것
const settings: AppSettings = {
  theme: "dark",
  fontSize: 14,
};
