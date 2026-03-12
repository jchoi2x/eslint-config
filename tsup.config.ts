// tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index:           'src/index.ts',
    base:            'src/base.ts',
    typed:           'src/typed.ts',
    'cf-workers':    'src/cf-workers.ts',
    'cf-workers-react': 'src/cf-workers-react.ts',
    node:            'src/node.ts',
  },
  format: ['cjs', 'esm'],   // ship both for max compatibility
  dts: true,                 // generates .d.ts files 👈 this is the key
  clean: true,               // wipe dist/ before each build
  sourcemap: true,
});
