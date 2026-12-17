import * as migration_20261116_185640_baseline from './20261116_185640_baseline';
import * as migration_20261208_223347_recurring_events_and_promotions from './20261208_223347_recurring_events_and_promotions';
import * as migration_20261208_224302_payload_4_beta_13 from './20261208_224302_payload_4_beta_13';
import * as migration_20261211_182202_payload_4_beta_14_row_ids from './20261211_182202_payload_4_beta_14_row_ids';
import * as migration_20261213_200000_amenity_booking_from_source from './20261213_200000_amenity_booking_from_source';
import * as migration_20261213_200953_lift_hours from './20261213_200953_lift_hours';

export const migrations = [
  {
    up: migration_20261116_185640_baseline.up,
    down: migration_20261116_185640_baseline.down,
    name: '20261116_185640_baseline',
  },
  {
    up: migration_20261208_223347_recurring_events_and_promotions.up,
    down: migration_20261208_223347_recurring_events_and_promotions.down,
    name: '20261208_223347_recurring_events_and_promotions',
  },
  {
    up: migration_20261208_224302_payload_4_beta_13.up,
    down: migration_20261208_224302_payload_4_beta_13.down,
    name: '20261208_224302_payload_4_beta_13',
  },
  {
    up: migration_20261211_182202_payload_4_beta_14_row_ids.up,
    down: migration_20261211_182202_payload_4_beta_14_row_ids.down,
    name: '20261211_182202_payload_4_beta_14_row_ids',
  },
  {
    up: migration_20261213_200000_amenity_booking_from_source.up,
    down: migration_20261213_200000_amenity_booking_from_source.down,
    name: '20261213_200000_amenity_booking_from_source',
  },
  {
    up: migration_20261213_200953_lift_hours.up,
    down: migration_20261213_200953_lift_hours.down,
    name: '20261213_200953_lift_hours'
  },
];
