import * as migration_20261116_185640_baseline from './20261116_185640_baseline';

export const migrations = [
  {
    up: migration_20261116_185640_baseline.up,
    down: migration_20261116_185640_baseline.down,
    name: '20261116_185640_baseline',
  },
];
