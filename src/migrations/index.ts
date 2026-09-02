import * as migration_20260902_223314_initial from './20260902_223314_initial';

export const migrations = [
  {
    up: migration_20260902_223314_initial.up,
    down: migration_20260902_223314_initial.down,
    name: '20260902_223314_initial'
  },
];
