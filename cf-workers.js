import { defineConfig } from 'eslint/config';
import { typed } from "./typed";

export const cfWorkers = defineConfig(
  ...typed,
  {
    settings: {
      "import/core-modules": ["cloudflare:workers"],
    },
    rules: {
      "no-restricted-globals": [
        "error",
        { name: "process", message: "Use env bindings instead of process.env in Workers." },
        { name: "Buffer", message: "Use Uint8Array or ArrayBuffer instead." },
      ],
    },
    ignores: [
      "**/.wrangler/**",
      "**/worker-configuration.d.ts",
      "**/*.config.js",
    ],
  },
);
export default cfWorkers;