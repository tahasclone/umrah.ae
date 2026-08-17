import * as migration_20260816_162006_initial from './20260816_162006_initial';

export const migrations = [
  {
    up: migration_20260816_162006_initial.up,
    down: migration_20260816_162006_initial.down,
    name: '20260816_162006_initial'
  },
];
