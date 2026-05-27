import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // Allow native <img> tags instead of forcing next/image
      "@next/next/no-img-element": "off",
      // Allow any types in specific cases (select onChange handlers)
      "@typescript-eslint/no-explicit-any": "off",
      // Allow unused vars during development
      "@typescript-eslint/no-unused-vars": "warn",
      // Allow empty catch blocks in animation cleanup
      "no-empty": "warn",
    },
  },
]);

export default eslintConfig;
