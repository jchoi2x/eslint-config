import type { Plugin } from "@eslint/core";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

import { defineConfig } from "eslint/config";
import typed from "./typed";

export const reactLayers = defineConfig(
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat["jsx-runtime"],
  {
    plugins: { "react-hooks": reactHooks as Plugin },
    settings: { react: { version: "detect" } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react/prop-types": "off",
      "react/self-closing-comp": "error",
    },
  },
);

export const react = defineConfig(...typed, ...reactLayers);