import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // Fronteiras da arquitetura: só a Data Layer fala com o Prisma.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/features/**/server/**", "src/lib/prisma.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/lib/prisma",
                "@/generated/prisma",
                "@/generated/prisma/*",
              ],
              message:
                "O acesso à base de dados só é permitido em features/*/server (repositories e services).",
            },
          ],
        },
      ],
    },
  },

  // Regras de qualidade do projeto.
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/generated/**",
  ]),
]);

export default eslintConfig;
