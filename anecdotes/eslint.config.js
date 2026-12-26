import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    plugins: {
      "@stylistic": stylistic,
    },
    files: ["**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      "@stylistic/indent": [
        "error",
        2,
        {
          ignoredNodes: [
            "ArrowFunctionExpression > CallExpression",
            "ConditionalExpression > CallExpression",
          ],
        },
      ],
      "@stylistic/linebreak-style": ["error", "unix"],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/semi": ["error", "always"],
      eqeqeq: "error",
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/list-style": [
        "error",
        {
          singleLine: { spacing: "always" },
          overrides: {
            "()": "off",
            "[]": "off",
            "<>": "off",
          },
        },
      ],
      "@stylistic/arrow-spacing": ["error", { before: true, after: true }],
    },
  },
]);
