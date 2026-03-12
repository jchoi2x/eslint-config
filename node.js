import tseslint from "typescript-eslint";

import { typed } from "./typed";

export const node = tseslint.config(
  ...typed,
  {
    rules: {
      "no-process-exit": "error",
      "no-sync": "warn",
    },
  },
);
export default node;