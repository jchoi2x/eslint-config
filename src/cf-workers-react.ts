import { defineConfig } from 'eslint/config';
import { cfWorkers } from "./cf-workers";
import { reactLayers } from "./react";

const cfWorkersReact = defineConfig(...cfWorkers, ...reactLayers);
export default cfWorkersReact;