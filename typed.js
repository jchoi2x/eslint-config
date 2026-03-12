import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import base from './base';

export default defineConfig(
  ...base,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: "module",
        project: true,
      },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/require-await": "off",
      "@typescript-eslint/no-floating-promises": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/restrict-template-expressions": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/quotes": ["error", "single", { avoidEscape: true }],
      "@typescript-eslint/semi": ["error", "always"],
      "@typescript-eslint/indent": ["error", 2],
      "@typescript-eslint/comma-dangle": ["error", "always-multiline"],
    },
  },
);