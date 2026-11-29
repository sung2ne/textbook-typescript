
import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

export default [
  { ignores: ["dist"] },   // 빌드 결과물은 검사하지 않음
  js.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      // 코어 규칙 중 TypeScript가 대신 검사하는 것은 끕니다 (PART 01 Ch 04와 같은 이유)
      "no-undef": "off",
      "no-unused-vars": "off",
      "no-redeclare": "off",

      // any 사용 금지 (경고로 시작, 팀이 익숙해지면 error로 격상)
      "@typescript-eslint/no-explicit-any": "warn",

      // any 값의 대입·멤버 접근·호출 금지 (암묵적 any는 tsconfig의 noImplicitAny가 막음)
      "@typescript-eslint/no-unsafe-assignment": "error",
      "@typescript-eslint/no-unsafe-member-access": "error",
      "@typescript-eslint/no-unsafe-call": "error",

      // as any는 위의 no-explicit-any가 잡습니다. 타입을 좁히는 단언(as unknown as T 포함)을 막는 이 규칙은 끕니다
      "@typescript-eslint/no-unsafe-type-assertion": "off",

      // 사용하지 않는 변수 금지 (언더스코어 제외)
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],

      // interface 선호 (객체 타입에)
      "@typescript-eslint/consistent-type-definitions": ["error", "interface"],

      // import type 강제 (타입 전용 import)
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],

      // 빈 interface 금지
      "@typescript-eslint/no-empty-object-type": "error",

      // 불필요한 타입 단언 금지
      "@typescript-eslint/no-unnecessary-type-assertion": "error",

      // await가 없는 async 함수 경고
      "@typescript-eslint/require-await": "warn",

      // I 접두어 금지 (IUser → User)
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "interface",
          format: ["PascalCase"],
          custom: { regex: "^I[A-Z]", match: false },
        },
        {
          selector: "typeAlias",
          format: ["PascalCase"],
        },
      ],
    },
  },
];
