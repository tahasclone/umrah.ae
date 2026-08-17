import * as migration_20260817_112541_initial from './20260817_112541_initial';

export const migrations = [
  {
    up: migration_20260817_112541_initial.up,
    down: migration_20260817_112541_initial.down,
    name: '20260817_112541_initial'
  },
];
