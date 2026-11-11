import * as migration_20260902_223314_initial from './20260902_223314_initial';
import * as migration_20261111_064351_part_a_b_brief from './20261111_064351_part_a_b_brief';
import * as migration_20261111_070045_part_a_b_brief from './20261111_070045_part_a_b_brief';
import * as migration_20261111_070700_part_a_b_brief from './20261111_070700_part_a_b_brief';

export const migrations = [
  {
    up: migration_20260902_223314_initial.up,
    down: migration_20260902_223314_initial.down,
    name: '20260902_223314_initial',
  },
  {
    up: migration_20261111_064351_part_a_b_brief.up,
    down: migration_20261111_064351_part_a_b_brief.down,
    name: '20261111_064351_part_a_b_brief',
  },
  {
    up: migration_20261111_070045_part_a_b_brief.up,
    down: migration_20261111_070045_part_a_b_brief.down,
    name: '20261111_070045_part_a_b_brief',
  },
  {
    up: migration_20261111_070700_part_a_b_brief.up,
    down: migration_20261111_070700_part_a_b_brief.down,
    name: '20261111_070700_part_a_b_brief'
  },
];
