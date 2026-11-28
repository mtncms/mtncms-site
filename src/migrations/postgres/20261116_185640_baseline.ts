import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { markCoreMigrations } from '@mtncms/core/migrations'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum_pages_blocks_page_header_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_hero_snow_metrics" AS ENUM('snowBest', 'snowOvernight', 'snow24h', 'snow48h', 'snow7d', 'snowSeason', 'baseDepth');
  CREATE TYPE "public"."enum_pages_blocks_hero_open_metrics" AS ENUM('lifts', 'runs', 'groomed', 'terrainParks');
  CREATE TYPE "public"."enum_pages_blocks_hero_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_season" AS ENUM('auto', 'winter', 'summer');
  CREATE TYPE "public"."enum_pages_blocks_hero_card_tone" AS ENUM('surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_hero_conditions_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_webcams_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('ticket', 'map', 'snowflake', 'snow', 'lift', 'mountain', 'lessons', 'lodging', 'clock', 'webcam', 'dining', 'coffee', 'martini', 'calendar', 'bus', 'car', 'pin', 'jobs', 'bike', 'torus', 'groups', 'gift', 'cart', 'thermometer', 'info', 'mail', 'phone');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_color" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_content_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_cards_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cards_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_cards_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_stats_items_color" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_stats_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_stats_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_quote_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_quote_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_gallery_photos_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_gallery_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_video_shape" AS ENUM('auto', 'wide', 'classic', 'vertical');
  CREATE TYPE "public"."enum_pages_blocks_video_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_embed_allow" AS ENUM('fullscreen', 'geolocation', 'payment', 'camera', 'microphone', 'clipboard-write');
  CREATE TYPE "public"."enum_pages_blocks_embed_shape" AS ENUM('height', 'wide', 'classic', 'square');
  CREATE TYPE "public"."enum_pages_blocks_embed_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_logos_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_pages_blocks_logos_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_faq_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_contact_details_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_hotel_booking_image_height" AS ENUM('short', 'tall');
  CREATE TYPE "public"."enum_pages_blocks_hotel_booking_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_hotel_booking_card_tone" AS ENUM('auto', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_sections" AS ENUM('news', 'snow', 'weather', 'lifts', 'runs', 'terrain-parks');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_season" AS ENUM('auto', 'winter', 'summer');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_webcams_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_lifts_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_runs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_trails_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_parks_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_mtn_snow_report_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_hours_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_trail_map_kind" AS ENUM('source', 'image');
  CREATE TYPE "public"."enum_pages_blocks_mtn_trail_map_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_webcam_cameras_kind" AS ENUM('source', 'url');
  CREATE TYPE "public"."enum_pages_blocks_mtn_webcam_cameras_elevation_unit" AS ENUM('m', 'ft');
  CREATE TYPE "public"."enum_pages_blocks_mtn_webcam_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_highlights_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_highlights_kind" AS ENUM('run', 'lift', 'terrain_park', 'summer_trail');
  CREATE TYPE "public"."enum_pages_blocks_mtn_highlights_card_layout" AS ENUM('auto', 'grid', 'full');
  CREATE TYPE "public"."enum_pages_blocks_mtn_highlights_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_parking_status_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_news_feed_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_events_list_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  CREATE TYPE "public"."enum_pages_blocks_events_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_amenities_directory_categories" AS ENUM('lodge', 'restaurant', 'coffee', 'bar', 'hotel', 'ski_school', 'rental_shop', 'retail', 'ticketing', 'daycare', 'tubing', 'skating', 'lockers', 'other');
  CREATE TYPE "public"."enum_pages_blocks_amenities_directory_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_pricing_table_category" AS ENUM('lift_ticket', 'season_pass', 'package', 'rental', 'gift_card', 'other');
  CREATE TYPE "public"."enum_pages_blocks_pricing_table_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_pricing_table_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_programs_list_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum_pages_blocks_programs_list_audience" AS ENUM('kids', 'teens', 'adults');
  CREATE TYPE "public"."enum_pages_blocks_programs_list_sport" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum_pages_blocks_programs_list_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum_pages_blocks_programs_list_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_programs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_jobs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_signup_image_height" AS ENUM('short', 'tall');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_signup_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_signup_card_tone" AS ENUM('auto', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_powder_alerts_thresholds" AS ENUM('5cm-2in', '10cm-4in', '15cm-6in', '20cm-8in', '30cm-12in');
  CREATE TYPE "public"."enum_pages_blocks_mtn_powder_alerts_countries" AS ENUM('US', 'CA', 'CH', 'FR', 'IT', 'AT', 'DE', 'ES', 'AD', 'GB', 'NO', 'SE', 'FI', 'JP', 'NZ', 'AU');
  CREATE TYPE "public"."enum_pages_blocks_mtn_powder_alerts_image_height" AS ENUM('short', 'tall');
  CREATE TYPE "public"."enum_pages_blocks_mtn_powder_alerts_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_blocks_mtn_powder_alerts_card_tone" AS ENUM('auto', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_page_header_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_snow_metrics" AS ENUM('snowBest', 'snowOvernight', 'snow24h', 'snow48h', 'snow7d', 'snowSeason', 'baseDepth');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_open_metrics" AS ENUM('lifts', 'runs', 'groomed', 'terrainParks');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_season" AS ENUM('auto', 'winter', 'summer');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_card_tone" AS ENUM('surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_conditions_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_webcams_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('ticket', 'map', 'snowflake', 'snow', 'lift', 'mountain', 'lessons', 'lodging', 'clock', 'webcam', 'dining', 'coffee', 'martini', 'calendar', 'bus', 'car', 'pin', 'jobs', 'bike', 'torus', 'groups', 'gift', 'cart', 'thermometer', 'info', 'mail', 'phone');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_color" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_content_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_items_color" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_quote_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_quote_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_photos_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_video_shape" AS ENUM('auto', 'wide', 'classic', 'vertical');
  CREATE TYPE "public"."enum__pages_v_blocks_video_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_embed_allow" AS ENUM('fullscreen', 'geolocation', 'payment', 'camera', 'microphone', 'clipboard-write');
  CREATE TYPE "public"."enum__pages_v_blocks_embed_shape" AS ENUM('height', 'wide', 'classic', 'square');
  CREATE TYPE "public"."enum__pages_v_blocks_embed_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_logos_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_logos_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_details_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_hotel_booking_image_height" AS ENUM('short', 'tall');
  CREATE TYPE "public"."enum__pages_v_blocks_hotel_booking_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_hotel_booking_card_tone" AS ENUM('auto', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_sections" AS ENUM('news', 'snow', 'weather', 'lifts', 'runs', 'terrain-parks');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_season" AS ENUM('auto', 'winter', 'summer');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_webcams_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_lifts_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_runs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_trails_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_parks_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_snow_report_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_hours_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_trail_map_kind" AS ENUM('source', 'image');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_trail_map_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_webcam_cameras_kind" AS ENUM('source', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_webcam_cameras_elevation_unit" AS ENUM('m', 'ft');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_webcam_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_highlights_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_highlights_kind" AS ENUM('run', 'lift', 'terrain_park', 'summer_trail');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_highlights_card_layout" AS ENUM('auto', 'grid', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_highlights_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_parking_status_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_news_feed_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_events_list_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_events_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_amenities_directory_categories" AS ENUM('lodge', 'restaurant', 'coffee', 'bar', 'hotel', 'ski_school', 'rental_shop', 'retail', 'ticketing', 'daycare', 'tubing', 'skating', 'lockers', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_amenities_directory_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_table_category" AS ENUM('lift_ticket', 'season_pass', 'package', 'rental', 'gift_card', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_table_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_table_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_programs_list_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_programs_list_audience" AS ENUM('kids', 'teens', 'adults');
  CREATE TYPE "public"."enum__pages_v_blocks_programs_list_sport" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum__pages_v_blocks_programs_list_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum__pages_v_blocks_programs_list_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_programs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_jobs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_signup_image_height" AS ENUM('short', 'tall');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_signup_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_signup_card_tone" AS ENUM('auto', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_thresholds" AS ENUM('5cm-2in', '10cm-4in', '15cm-6in', '20cm-8in', '30cm-12in');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_countries" AS ENUM('US', 'CA', 'CH', 'FR', 'IT', 'AT', 'DE', 'ES', 'AD', 'GB', 'NO', 'SE', 'FI', 'JP', 'NZ', 'AU');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_image_height" AS ENUM('short', 'tall');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_card_tone" AS ENUM('auto', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__news_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  CREATE TYPE "public"."enum_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  CREATE TYPE "public"."enum__events_v_version_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__events_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_amenities_blocks_cards_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_amenities_blocks_cards_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_cards_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_quote_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_quote_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_gallery_photos_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_amenities_blocks_gallery_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_video_shape" AS ENUM('auto', 'wide', 'classic', 'vertical');
  CREATE TYPE "public"."enum_amenities_blocks_video_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_faq_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_programs_list_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum_amenities_blocks_programs_list_audience" AS ENUM('kids', 'teens', 'adults');
  CREATE TYPE "public"."enum_amenities_blocks_programs_list_sport" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum_amenities_blocks_programs_list_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum_amenities_blocks_programs_list_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_blocks_programs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_amenities_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_amenities_booking_engine" AS ENUM('cloudbeds', 'mews', 'synxis', 'custom');
  CREATE TYPE "public"."enum_amenities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__amenities_v_blocks_cards_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__amenities_v_blocks_cards_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_cards_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_quote_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_quote_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_gallery_photos_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__amenities_v_blocks_gallery_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_video_shape" AS ENUM('auto', 'wide', 'classic', 'vertical');
  CREATE TYPE "public"."enum__amenities_v_blocks_video_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_faq_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_programs_list_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum__amenities_v_blocks_programs_list_audience" AS ENUM('kids', 'teens', 'adults');
  CREATE TYPE "public"."enum__amenities_v_blocks_programs_list_sport" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum__amenities_v_blocks_programs_list_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum__amenities_v_blocks_programs_list_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_blocks_programs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__amenities_v_version_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__amenities_v_version_booking_engine" AS ENUM('cloudbeds', 'mews', 'synxis', 'custom');
  CREATE TYPE "public"."enum__amenities_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__amenities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_programs_levels" AS ENUM('first_time', 'beginner', 'intermediate', 'advanced', 'expert');
  CREATE TYPE "public"."enum_programs_sports" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum_programs_blocks_cards_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_programs_blocks_cards_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_cards_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_quote_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_quote_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_gallery_photos_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_programs_blocks_gallery_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_video_shape" AS ENUM('auto', 'wide', 'classic', 'vertical');
  CREATE TYPE "public"."enum_programs_blocks_video_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_faq_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_programs_list_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum_programs_blocks_programs_list_audience" AS ENUM('kids', 'teens', 'adults');
  CREATE TYPE "public"."enum_programs_blocks_programs_list_sport" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum_programs_blocks_programs_list_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum_programs_blocks_programs_list_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_blocks_programs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_programs_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum_programs_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum_programs_price_unit" AS ENUM('day', 'hour', 'person', 'night', 'week');
  CREATE TYPE "public"."enum_programs_book_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_programs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__programs_v_version_levels" AS ENUM('first_time', 'beginner', 'intermediate', 'advanced', 'expert');
  CREATE TYPE "public"."enum__programs_v_version_sports" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum__programs_v_blocks_cards_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__programs_v_blocks_cards_items_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_cards_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_quote_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_quote_colors" AS ENUM('auto', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_gallery_photos_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__programs_v_blocks_gallery_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_video_shape" AS ENUM('auto', 'wide', 'classic', 'vertical');
  CREATE TYPE "public"."enum__programs_v_blocks_video_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_faq_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_programs_list_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum__programs_v_blocks_programs_list_audience" AS ENUM('kids', 'teens', 'adults');
  CREATE TYPE "public"."enum__programs_v_blocks_programs_list_sport" AS ENUM('ski', 'snowboard', 'nordic', 'bike');
  CREATE TYPE "public"."enum__programs_v_blocks_programs_list_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum__programs_v_blocks_programs_list_card_tone" AS ENUM('none', 'surface', 'inverse', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_blocks_programs_list_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum__programs_v_version_category" AS ENUM('lesson', 'camp', 'guided', 'childcare', 'other');
  CREATE TYPE "public"."enum__programs_v_version_season" AS ENUM('winter', 'summer');
  CREATE TYPE "public"."enum__programs_v_version_price_unit" AS ENUM('day', 'hour', 'person', 'night', 'week');
  CREATE TYPE "public"."enum__programs_v_version_book_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__programs_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__programs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_products_category" AS ENUM('lift_ticket', 'season_pass', 'package', 'rental', 'gift_card', 'other');
  CREATE TYPE "public"."enum_products_price_unit" AS ENUM('day', 'hour', 'person', 'night', 'week');
  CREATE TYPE "public"."enum_products_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_version_category" AS ENUM('lift_ticket', 'season_pass', 'package', 'rental', 'gift_card', 'other');
  CREATE TYPE "public"."enum__products_v_version_price_unit" AS ENUM('day', 'hour', 'person', 'night', 'week');
  CREATE TYPE "public"."enum__products_v_version_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__products_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__products_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_jobs_employment_type" AS ENUM('full_time', 'part_time', 'seasonal', 'intern', 'volunteer');
  CREATE TYPE "public"."enum_jobs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__jobs_v_version_employment_type" AS ENUM('full_time', 'part_time', 'seasonal', 'intern', 'volunteer');
  CREATE TYPE "public"."enum__jobs_v_published_locale" AS ENUM('en', 'fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum__jobs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('view', 'edit', 'manage');
  CREATE TYPE "public"."enum_site_settings_languages" AS ENUM('fr', 'de', 'it', 'es');
  CREATE TYPE "public"."enum_site_settings_social_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'youtube', 'tiktok', 'x', 'threads', 'bluesky', 'strava');
  CREATE TYPE "public"."enum_site_settings_currency" AS ENUM('USD', 'CAD', 'EUR', 'CHF', 'GBP', 'AUD', 'NZD', 'JPY', 'NOK', 'SEK');
  CREATE TYPE "public"."enum_site_settings_seasons_mode" AS ENUM('auto', 'winter', 'summer');
  CREATE TYPE "public"."enum_site_settings_theme_color_style" AS ENUM('palette', 'accent');
  CREATE TYPE "public"."enum_site_settings_theme_dark_mode" AS ENUM('off', 'device');
  CREATE TYPE "public"."enum_site_settings_theme_heading_font" AS ENUM('barlow-condensed', 'oswald', 'archivo', 'fraunces', 'custom');
  CREATE TYPE "public"."enum_site_settings_theme_body_font" AS ENUM('inter', 'source-sans-3', 'dm-sans', 'source-serif-4', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_children_show_in" AS ENUM('always', 'winter', 'summer');
  CREATE TYPE "public"."enum_header_nav_items_children_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_show_in" AS ENUM('always', 'winter', 'summer');
  CREATE TYPE "public"."enum_header_nav_items_type" AS ENUM('reference', 'custom', 'menu');
  CREATE TYPE "public"."enum_header_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_alert_style" AS ENUM('info', 'alert');
  CREATE TYPE "public"."enum_header_alert_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_status_bar_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_status_bar_hours_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_blocks_logos_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_footer_blocks_logos_tone" AS ENUM('default', 'surface', 'inverse', 'header', 'primary', 'accent', 'palette-1', 'palette-2', 'palette-3', 'palette-4');
  CREATE TYPE "public"."enum_footer_nav_items_children_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_nav_items_type" AS ENUM('reference', 'custom', 'menu');
  CREATE TYPE "public"."enum_footer_legal_links_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_payload_upload_sessions_status" AS ENUM('pending', 'active', 'completed', 'failed', 'cancelled');
  CREATE TYPE "public"."enum_payload_upload_sessions_operation" AS ENUM('create', 'update');
  CREATE TYPE "public"."enum_payload_upload_sessions_cancel_reason" AS ENUM('user', 'expired');
  CREATE TABLE "folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"_h_folders_id" integer,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tone" "enum_pages_blocks_page_header_tone" DEFAULT 'header',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_header_locales" (
  	"heading" varchar,
  	"subheading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_snow_metrics" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_hero_snow_metrics",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_open_metrics" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_hero_open_metrics",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"button_type" "enum_pages_blocks_hero_button_type" DEFAULT 'reference',
  	"button_url" varchar,
  	"image_id" integer,
  	"show_conditions" boolean,
  	"season" "enum_pages_blocks_hero_season" DEFAULT 'auto',
  	"card_tone" "enum_pages_blocks_hero_card_tone" DEFAULT 'accent',
  	"conditions_link_type" "enum_pages_blocks_hero_conditions_link_type" DEFAULT 'custom',
  	"conditions_link_url" varchar,
  	"webcams_link_type" "enum_pages_blocks_hero_webcams_link_type" DEFAULT 'custom',
  	"webcams_link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_locales" (
  	"heading" varchar,
  	"subheading" varchar,
  	"button_label" varchar,
  	"conditions_link_label" varchar,
  	"webcams_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_quick_links_items_icon",
  	"color" "enum_pages_blocks_quick_links_items_color" DEFAULT 'auto',
  	"type" "enum_pages_blocks_quick_links_items_type" DEFAULT 'reference',
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_quick_links_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_quick_links_tone" DEFAULT 'default',
  	"colors" "enum_pages_blocks_quick_links_colors" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quick_links_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_content_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_content_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_cards_items_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"card_tone" "enum_pages_blocks_cards_items_card_tone" DEFAULT 'none'
  );
  
  CREATE TABLE "pages_blocks_cards_items_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_cards_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"color" "enum_pages_blocks_stats_items_color" DEFAULT 'auto'
  );
  
  CREATE TABLE "pages_blocks_stats_items_locales" (
  	"unit" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_stats_tone" DEFAULT 'default',
  	"colors" "enum_pages_blocks_stats_colors" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_quote_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_quote_quotes_locales" (
  	"quote" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_quote_tone" DEFAULT 'default',
  	"colors" "enum_pages_blocks_quote_colors" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quote_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"button_type" "enum_pages_blocks_gallery_photos_button_type" DEFAULT 'custom',
  	"button_url" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_photos_locales" (
  	"title" varchar,
  	"description" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"full_screen" boolean DEFAULT true,
  	"tone" "enum_pages_blocks_gallery_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"shape" "enum_pages_blocks_video_shape" DEFAULT 'auto',
  	"poster_id" integer,
  	"tone" "enum_pages_blocks_video_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_embed_allow" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_embed_allow",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"shape" "enum_pages_blocks_embed_shape" DEFAULT 'height',
  	"height" numeric DEFAULT 600,
  	"tone" "enum_pages_blocks_embed_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_embed_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"title" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_pages_blocks_logos_size" DEFAULT 'medium',
  	"tone" "enum_pages_blocks_logos_tone" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logos_locales" (
  	"heading" varchar DEFAULT 'Our Partners',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_faq_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_directions" boolean DEFAULT true,
  	"show_map" boolean DEFAULT true,
  	"map_link" varchar,
  	"tone" "enum_pages_blocks_contact_details_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_details_locales" (
  	"heading" varchar DEFAULT 'Find Us',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hotel_booking" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_height" "enum_pages_blocks_hotel_booking_image_height" DEFAULT 'short',
  	"amenity_id" integer,
  	"tone" "enum_pages_blocks_hotel_booking_tone" DEFAULT 'default',
  	"card_tone" "enum_pages_blocks_hotel_booking_card_tone" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hotel_booking_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_snow_report_sections" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_mtn_snow_report_sections",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_snow_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"season" "enum_pages_blocks_mtn_snow_report_season" DEFAULT 'auto',
  	"snow_figures_snow_overnight" boolean DEFAULT true,
  	"snow_figures_snow24h" boolean DEFAULT true,
  	"snow_figures_snow48h" boolean DEFAULT true,
  	"snow_figures_snow7d" boolean DEFAULT true,
  	"snow_figures_snow_season" boolean DEFAULT true,
  	"snow_figures_base_depth" boolean DEFAULT true,
  	"show_timestamps" boolean DEFAULT true,
  	"show_gauges" boolean DEFAULT true,
  	"webcams_link_type" "enum_pages_blocks_mtn_snow_report_webcams_link_type" DEFAULT 'custom',
  	"webcams_link_url" varchar,
  	"lifts_link_type" "enum_pages_blocks_mtn_snow_report_lifts_link_type" DEFAULT 'reference',
  	"lifts_link_url" varchar,
  	"runs_link_type" "enum_pages_blocks_mtn_snow_report_runs_link_type" DEFAULT 'reference',
  	"runs_link_url" varchar,
  	"trails_link_type" "enum_pages_blocks_mtn_snow_report_trails_link_type" DEFAULT 'reference',
  	"trails_link_url" varchar,
  	"parks_link_type" "enum_pages_blocks_mtn_snow_report_parks_link_type" DEFAULT 'reference',
  	"parks_link_url" varchar,
  	"tone" "enum_pages_blocks_mtn_snow_report_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_snow_report_locales" (
  	"webcams_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_hours_amenities" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"amenity" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_regular_hours" boolean DEFAULT true,
  	"show_calendar" boolean DEFAULT true,
  	"show_calendar_events" boolean DEFAULT true,
  	"show_amenity_hours" boolean DEFAULT false,
  	"tone" "enum_pages_blocks_mtn_hours_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_trail_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_mtn_trail_map_kind" DEFAULT 'source',
  	"trail_map" varchar,
  	"image_id" integer,
  	"download_id" integer,
  	"height" numeric DEFAULT 640,
  	"tone" "enum_pages_blocks_mtn_trail_map_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_trail_map_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_webcam_cameras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_mtn_webcam_cameras_kind" DEFAULT 'source',
  	"webcam" varchar,
  	"image_url" varchar,
  	"elevation" numeric,
  	"elevation_unit" "enum_pages_blocks_mtn_webcam_cameras_elevation_unit" DEFAULT 'm'
  );
  
  CREATE TABLE "pages_blocks_mtn_webcam_cameras_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_webcam" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"all_webcams" boolean DEFAULT true,
  	"daylight" boolean DEFAULT false,
  	"tone" "enum_pages_blocks_mtn_webcam_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_highlights_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"entity" varchar,
  	"image_id" integer,
  	"card_tone" "enum_pages_blocks_mtn_highlights_items_card_tone" DEFAULT 'none'
  );
  
  CREATE TABLE "pages_blocks_mtn_highlights_items_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_mtn_highlights_kind",
  	"show_area" boolean DEFAULT true,
  	"show_features" boolean DEFAULT true,
  	"card_layout" "enum_pages_blocks_mtn_highlights_card_layout" DEFAULT 'auto',
  	"tone" "enum_pages_blocks_mtn_highlights_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_highlights_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_parking_status" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_mtn_parking_status_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_parking_status_locales" (
  	"heading" varchar DEFAULT 'Parking Lots',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_news_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 3,
  	"tone" "enum_pages_blocks_news_feed_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_news_feed_locales" (
  	"heading" varchar DEFAULT 'Latest Stories',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_events_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_pages_blocks_events_list_category",
  	"limit" numeric DEFAULT 5,
  	"tone" "enum_pages_blocks_events_list_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_events_list_locales" (
  	"heading" varchar DEFAULT 'Upcoming Events',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_amenities_directory_categories" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_amenities_directory_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_amenities_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_amenities_directory_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_amenities_directory_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_pricing_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_pages_blocks_pricing_table_category",
  	"card_tone" "enum_pages_blocks_pricing_table_card_tone" DEFAULT 'none',
  	"tone" "enum_pages_blocks_pricing_table_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_table_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_programs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_pages_blocks_programs_list_category",
  	"audience" "enum_pages_blocks_programs_list_audience",
  	"sport" "enum_pages_blocks_programs_list_sport",
  	"season" "enum_pages_blocks_programs_list_season",
  	"card_tone" "enum_pages_blocks_programs_list_card_tone" DEFAULT 'none',
  	"tone" "enum_pages_blocks_programs_list_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_programs_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_jobs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_jobs_list_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_jobs_list_locales" (
  	"heading" varchar DEFAULT 'Open Positions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_newsletter_signup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_height" "enum_pages_blocks_newsletter_signup_image_height" DEFAULT 'short',
  	"action_url" varchar,
  	"email_field_name" varchar DEFAULT 'EMAIL',
  	"tone" "enum_pages_blocks_newsletter_signup_tone" DEFAULT 'default',
  	"card_tone" "enum_pages_blocks_newsletter_signup_card_tone" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_newsletter_signup_locales" (
  	"heading" varchar DEFAULT 'Get the Newsletter',
  	"body" varchar,
  	"button_label" varchar DEFAULT 'Subscribe',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_powder_alerts_thresholds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_mtn_powder_alerts_thresholds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_powder_alerts_countries" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_mtn_powder_alerts_countries",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_mtn_powder_alerts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_height" "enum_pages_blocks_mtn_powder_alerts_image_height" DEFAULT 'short',
  	"tone" "enum_pages_blocks_mtn_powder_alerts_tone" DEFAULT 'default',
  	"card_tone" "enum_pages_blocks_mtn_powder_alerts_card_tone" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mtn_powder_alerts_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"_status" "enum_pages_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"products_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tone" "enum__pages_v_blocks_page_header_tone" DEFAULT 'header',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_header_locales" (
  	"heading" varchar,
  	"subheading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_snow_metrics" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_hero_snow_metrics",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_open_metrics" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_hero_open_metrics",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"button_type" "enum__pages_v_blocks_hero_button_type" DEFAULT 'reference',
  	"button_url" varchar,
  	"image_id" integer,
  	"show_conditions" boolean,
  	"season" "enum__pages_v_blocks_hero_season" DEFAULT 'auto',
  	"card_tone" "enum__pages_v_blocks_hero_card_tone" DEFAULT 'accent',
  	"conditions_link_type" "enum__pages_v_blocks_hero_conditions_link_type" DEFAULT 'custom',
  	"conditions_link_url" varchar,
  	"webcams_link_type" "enum__pages_v_blocks_hero_webcams_link_type" DEFAULT 'custom',
  	"webcams_link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_locales" (
  	"heading" varchar,
  	"subheading" varchar,
  	"button_label" varchar,
  	"conditions_link_label" varchar,
  	"webcams_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_quick_links_items_icon",
  	"color" "enum__pages_v_blocks_quick_links_items_color" DEFAULT 'auto',
  	"type" "enum__pages_v_blocks_quick_links_items_type" DEFAULT 'reference',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_quick_links_tone" DEFAULT 'default',
  	"colors" "enum__pages_v_blocks_quick_links_colors" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_content_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_cards_items_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"card_tone" "enum__pages_v_blocks_cards_items_card_tone" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cards_items_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_cards_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"color" "enum__pages_v_blocks_stats_items_color" DEFAULT 'auto',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_items_locales" (
  	"unit" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_stats_tone" DEFAULT 'default',
  	"colors" "enum__pages_v_blocks_stats_colors" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quote_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quote_quotes_locales" (
  	"quote" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_quote_tone" DEFAULT 'default',
  	"colors" "enum__pages_v_blocks_quote_colors" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quote_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"button_type" "enum__pages_v_blocks_gallery_photos_button_type" DEFAULT 'custom',
  	"button_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_photos_locales" (
  	"title" varchar,
  	"description" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_screen" boolean DEFAULT true,
  	"tone" "enum__pages_v_blocks_gallery_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"shape" "enum__pages_v_blocks_video_shape" DEFAULT 'auto',
  	"poster_id" integer,
  	"tone" "enum__pages_v_blocks_video_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_embed_allow" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_embed_allow",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"shape" "enum__pages_v_blocks_embed_shape" DEFAULT 'height',
  	"height" numeric DEFAULT 600,
  	"tone" "enum__pages_v_blocks_embed_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_embed_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"title" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__pages_v_blocks_logos_size" DEFAULT 'medium',
  	"tone" "enum__pages_v_blocks_logos_tone" DEFAULT 'primary',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logos_locales" (
  	"heading" varchar DEFAULT 'Our Partners',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_faq_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_directions" boolean DEFAULT true,
  	"show_map" boolean DEFAULT true,
  	"map_link" varchar,
  	"tone" "enum__pages_v_blocks_contact_details_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_details_locales" (
  	"heading" varchar DEFAULT 'Find Us',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hotel_booking" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_height" "enum__pages_v_blocks_hotel_booking_image_height" DEFAULT 'short',
  	"amenity_id" integer,
  	"tone" "enum__pages_v_blocks_hotel_booking_tone" DEFAULT 'default',
  	"card_tone" "enum__pages_v_blocks_hotel_booking_card_tone" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hotel_booking_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_snow_report_sections" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_mtn_snow_report_sections",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_snow_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"season" "enum__pages_v_blocks_mtn_snow_report_season" DEFAULT 'auto',
  	"snow_figures_snow_overnight" boolean DEFAULT true,
  	"snow_figures_snow24h" boolean DEFAULT true,
  	"snow_figures_snow48h" boolean DEFAULT true,
  	"snow_figures_snow7d" boolean DEFAULT true,
  	"snow_figures_snow_season" boolean DEFAULT true,
  	"snow_figures_base_depth" boolean DEFAULT true,
  	"show_timestamps" boolean DEFAULT true,
  	"show_gauges" boolean DEFAULT true,
  	"webcams_link_type" "enum__pages_v_blocks_mtn_snow_report_webcams_link_type" DEFAULT 'custom',
  	"webcams_link_url" varchar,
  	"lifts_link_type" "enum__pages_v_blocks_mtn_snow_report_lifts_link_type" DEFAULT 'reference',
  	"lifts_link_url" varchar,
  	"runs_link_type" "enum__pages_v_blocks_mtn_snow_report_runs_link_type" DEFAULT 'reference',
  	"runs_link_url" varchar,
  	"trails_link_type" "enum__pages_v_blocks_mtn_snow_report_trails_link_type" DEFAULT 'reference',
  	"trails_link_url" varchar,
  	"parks_link_type" "enum__pages_v_blocks_mtn_snow_report_parks_link_type" DEFAULT 'reference',
  	"parks_link_url" varchar,
  	"tone" "enum__pages_v_blocks_mtn_snow_report_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_snow_report_locales" (
  	"webcams_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_hours_amenities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"amenity" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_regular_hours" boolean DEFAULT true,
  	"show_calendar" boolean DEFAULT true,
  	"show_calendar_events" boolean DEFAULT true,
  	"show_amenity_hours" boolean DEFAULT false,
  	"tone" "enum__pages_v_blocks_mtn_hours_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_trail_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_mtn_trail_map_kind" DEFAULT 'source',
  	"trail_map" varchar,
  	"image_id" integer,
  	"download_id" integer,
  	"height" numeric DEFAULT 640,
  	"tone" "enum__pages_v_blocks_mtn_trail_map_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_trail_map_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_webcam_cameras" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_mtn_webcam_cameras_kind" DEFAULT 'source',
  	"webcam" varchar,
  	"image_url" varchar,
  	"elevation" numeric,
  	"elevation_unit" "enum__pages_v_blocks_mtn_webcam_cameras_elevation_unit" DEFAULT 'm',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_webcam_cameras_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_webcam" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"all_webcams" boolean DEFAULT true,
  	"daylight" boolean DEFAULT false,
  	"tone" "enum__pages_v_blocks_mtn_webcam_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_highlights_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"entity" varchar,
  	"image_id" integer,
  	"card_tone" "enum__pages_v_blocks_mtn_highlights_items_card_tone" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_highlights_items_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_mtn_highlights_kind",
  	"show_area" boolean DEFAULT true,
  	"show_features" boolean DEFAULT true,
  	"card_layout" "enum__pages_v_blocks_mtn_highlights_card_layout" DEFAULT 'auto',
  	"tone" "enum__pages_v_blocks_mtn_highlights_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_highlights_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_parking_status" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_mtn_parking_status_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_parking_status_locales" (
  	"heading" varchar DEFAULT 'Parking Lots',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_news_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 3,
  	"tone" "enum__pages_v_blocks_news_feed_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_news_feed_locales" (
  	"heading" varchar DEFAULT 'Latest Stories',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_events_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum__pages_v_blocks_events_list_category",
  	"limit" numeric DEFAULT 5,
  	"tone" "enum__pages_v_blocks_events_list_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_events_list_locales" (
  	"heading" varchar DEFAULT 'Upcoming Events',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_amenities_directory_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_amenities_directory_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_amenities_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_amenities_directory_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_amenities_directory_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum__pages_v_blocks_pricing_table_category",
  	"card_tone" "enum__pages_v_blocks_pricing_table_card_tone" DEFAULT 'none',
  	"tone" "enum__pages_v_blocks_pricing_table_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_table_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_programs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum__pages_v_blocks_programs_list_category",
  	"audience" "enum__pages_v_blocks_programs_list_audience",
  	"sport" "enum__pages_v_blocks_programs_list_sport",
  	"season" "enum__pages_v_blocks_programs_list_season",
  	"card_tone" "enum__pages_v_blocks_programs_list_card_tone" DEFAULT 'none',
  	"tone" "enum__pages_v_blocks_programs_list_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_programs_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_jobs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_jobs_list_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_jobs_list_locales" (
  	"heading" varchar DEFAULT 'Open Positions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter_signup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_height" "enum__pages_v_blocks_newsletter_signup_image_height" DEFAULT 'short',
  	"action_url" varchar,
  	"email_field_name" varchar DEFAULT 'EMAIL',
  	"tone" "enum__pages_v_blocks_newsletter_signup_tone" DEFAULT 'default',
  	"card_tone" "enum__pages_v_blocks_newsletter_signup_card_tone" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter_signup_locales" (
  	"heading" varchar DEFAULT 'Get the Newsletter',
  	"body" varchar,
  	"button_label" varchar DEFAULT 'Subscribe',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_powder_alerts_thresholds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_mtn_powder_alerts_thresholds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_powder_alerts_countries" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_mtn_powder_alerts_countries",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_powder_alerts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_height" "enum__pages_v_blocks_mtn_powder_alerts_image_height" DEFAULT 'short',
  	"tone" "enum__pages_v_blocks_mtn_powder_alerts_tone" DEFAULT 'default',
  	"card_tone" "enum__pages_v_blocks_mtn_powder_alerts_card_tone" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mtn_powder_alerts_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"products_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "news" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"author" varchar,
  	"image_id" integer,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "news_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"_status" "enum_news_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "news_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "_news_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_author" varchar,
  	"version_image_id" integer,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__news_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_news_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version__status" "enum__news_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"starts_at" timestamp(3) with time zone,
  	"ends_at" timestamp(3) with time zone,
  	"all_day" boolean,
  	"category" "enum_events_category",
  	"amenity_id" integer,
  	"image_id" integer,
  	"link_type" "enum_events_link_type" DEFAULT 'custom',
  	"link_url" varchar,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "events_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"location" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"_status" "enum_events_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "events_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_starts_at" timestamp(3) with time zone,
  	"version_ends_at" timestamp(3) with time zone,
  	"version_all_day" boolean,
  	"version_category" "enum__events_v_version_category",
  	"version_amenity_id" integer,
  	"version_image_id" integer,
  	"version_link_type" "enum__events_v_version_link_type" DEFAULT 'custom',
  	"version_link_url" varchar,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__events_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_events_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_location" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_link_label" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "amenities_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_amenities_blocks_cards_items_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"card_tone" "enum_amenities_blocks_cards_items_card_tone" DEFAULT 'none'
  );
  
  CREATE TABLE "amenities_blocks_cards_items_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_amenities_blocks_cards_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "amenities_blocks_quote_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "amenities_blocks_quote_quotes_locales" (
  	"quote" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_amenities_blocks_quote_tone" DEFAULT 'default',
  	"colors" "enum_amenities_blocks_quote_colors" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "amenities_blocks_quote_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"button_type" "enum_amenities_blocks_gallery_photos_button_type" DEFAULT 'custom',
  	"button_url" varchar
  );
  
  CREATE TABLE "amenities_blocks_gallery_photos_locales" (
  	"title" varchar,
  	"description" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"full_screen" boolean DEFAULT true,
  	"tone" "enum_amenities_blocks_gallery_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "amenities_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"shape" "enum_amenities_blocks_video_shape" DEFAULT 'auto',
  	"poster_id" integer,
  	"tone" "enum_amenities_blocks_video_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "amenities_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_amenities_blocks_faq_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "amenities_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities_blocks_programs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_amenities_blocks_programs_list_category",
  	"audience" "enum_amenities_blocks_programs_list_audience",
  	"sport" "enum_amenities_blocks_programs_list_sport",
  	"season" "enum_amenities_blocks_programs_list_season",
  	"card_tone" "enum_amenities_blocks_programs_list_card_tone" DEFAULT 'none',
  	"tone" "enum_amenities_blocks_programs_list_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "amenities_blocks_programs_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "amenities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"amenity" varchar,
  	"image_id" integer,
  	"link_type" "enum_amenities_link_type" DEFAULT 'custom',
  	"link_url" varchar,
  	"booking_engine" "enum_amenities_booking_engine" DEFAULT 'custom',
  	"booking_url" varchar,
  	"show_hours" boolean DEFAULT true,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "amenities_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"_status" "enum_amenities_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "amenities_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_amenities_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__amenities_v_blocks_cards_items_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"card_tone" "enum__amenities_v_blocks_cards_items_card_tone" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_cards_items_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__amenities_v_blocks_cards_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_quote_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_quote_quotes_locales" (
  	"quote" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__amenities_v_blocks_quote_tone" DEFAULT 'default',
  	"colors" "enum__amenities_v_blocks_quote_colors" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_quote_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"button_type" "enum__amenities_v_blocks_gallery_photos_button_type" DEFAULT 'custom',
  	"button_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_gallery_photos_locales" (
  	"title" varchar,
  	"description" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_screen" boolean DEFAULT true,
  	"tone" "enum__amenities_v_blocks_gallery_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"shape" "enum__amenities_v_blocks_video_shape" DEFAULT 'auto',
  	"poster_id" integer,
  	"tone" "enum__amenities_v_blocks_video_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__amenities_v_blocks_faq_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_blocks_programs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum__amenities_v_blocks_programs_list_category",
  	"audience" "enum__amenities_v_blocks_programs_list_audience",
  	"sport" "enum__amenities_v_blocks_programs_list_sport",
  	"season" "enum__amenities_v_blocks_programs_list_season",
  	"card_tone" "enum__amenities_v_blocks_programs_list_card_tone" DEFAULT 'none',
  	"tone" "enum__amenities_v_blocks_programs_list_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_amenities_v_blocks_programs_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_amenity" varchar,
  	"version_image_id" integer,
  	"version_link_type" "enum__amenities_v_version_link_type" DEFAULT 'custom',
  	"version_link_url" varchar,
  	"version_booking_engine" "enum__amenities_v_version_booking_engine" DEFAULT 'custom',
  	"version_booking_url" varchar,
  	"version_show_hours" boolean DEFAULT true,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__amenities_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_amenities_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_link_label" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version__status" "enum__amenities_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_amenities_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "programs_levels" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_programs_levels",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "programs_sports" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_programs_sports",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "programs_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"amount" numeric
  );
  
  CREATE TABLE "programs_prices_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_programs_blocks_cards_items_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"card_tone" "enum_programs_blocks_cards_items_card_tone" DEFAULT 'none'
  );
  
  CREATE TABLE "programs_blocks_cards_items_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_programs_blocks_cards_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "programs_blocks_quote_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "programs_blocks_quote_quotes_locales" (
  	"quote" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_programs_blocks_quote_tone" DEFAULT 'default',
  	"colors" "enum_programs_blocks_quote_colors" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "programs_blocks_quote_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"button_type" "enum_programs_blocks_gallery_photos_button_type" DEFAULT 'custom',
  	"button_url" varchar
  );
  
  CREATE TABLE "programs_blocks_gallery_photos_locales" (
  	"title" varchar,
  	"description" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"full_screen" boolean DEFAULT true,
  	"tone" "enum_programs_blocks_gallery_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "programs_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"shape" "enum_programs_blocks_video_shape" DEFAULT 'auto',
  	"poster_id" integer,
  	"tone" "enum_programs_blocks_video_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "programs_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "programs_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_programs_blocks_faq_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "programs_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs_blocks_programs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_programs_blocks_programs_list_category",
  	"audience" "enum_programs_blocks_programs_list_audience",
  	"sport" "enum_programs_blocks_programs_list_sport",
  	"season" "enum_programs_blocks_programs_list_season",
  	"card_tone" "enum_programs_blocks_programs_list_card_tone" DEFAULT 'none',
  	"tone" "enum_programs_blocks_programs_list_tone" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "programs_blocks_programs_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"category" "enum_programs_category",
  	"season" "enum_programs_season",
  	"age_min" numeric,
  	"age_max" numeric,
  	"amenity_id" integer,
  	"image_id" integer,
  	"price_unit" "enum_programs_price_unit",
  	"prices_vary" boolean,
  	"book_link_type" "enum_programs_book_link_type" DEFAULT 'custom',
  	"book_link_url" varchar,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "programs_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"duration" varchar,
  	"schedule" varchar,
  	"location" varchar,
  	"summary" varchar,
  	"price_note" varchar,
  	"content" jsonb,
  	"book_link_label" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"_status" "enum_programs_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "programs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_programs_v_version_levels" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__programs_v_version_levels",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_programs_v_version_sports" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__programs_v_version_sports",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_programs_v_version_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"amount" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_programs_v_version_prices_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__programs_v_blocks_cards_items_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"card_tone" "enum__programs_v_blocks_cards_items_card_tone" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_cards_items_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__programs_v_blocks_cards_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_quote_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"icon_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_quote_quotes_locales" (
  	"quote" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__programs_v_blocks_quote_tone" DEFAULT 'default',
  	"colors" "enum__programs_v_blocks_quote_colors" DEFAULT 'auto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_quote_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"button_type" "enum__programs_v_blocks_gallery_photos_button_type" DEFAULT 'custom',
  	"button_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_gallery_photos_locales" (
  	"title" varchar,
  	"description" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_screen" boolean DEFAULT true,
  	"tone" "enum__programs_v_blocks_gallery_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"shape" "enum__programs_v_blocks_video_shape" DEFAULT 'auto',
  	"poster_id" integer,
  	"tone" "enum__programs_v_blocks_video_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__programs_v_blocks_faq_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_blocks_programs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum__programs_v_blocks_programs_list_category",
  	"audience" "enum__programs_v_blocks_programs_list_audience",
  	"sport" "enum__programs_v_blocks_programs_list_sport",
  	"season" "enum__programs_v_blocks_programs_list_season",
  	"card_tone" "enum__programs_v_blocks_programs_list_card_tone" DEFAULT 'none',
  	"tone" "enum__programs_v_blocks_programs_list_tone" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_programs_v_blocks_programs_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_category" "enum__programs_v_version_category",
  	"version_season" "enum__programs_v_version_season",
  	"version_age_min" numeric,
  	"version_age_max" numeric,
  	"version_amenity_id" integer,
  	"version_image_id" integer,
  	"version_price_unit" "enum__programs_v_version_price_unit",
  	"version_prices_vary" boolean,
  	"version_book_link_type" "enum__programs_v_version_book_link_type" DEFAULT 'custom',
  	"version_book_link_url" varchar,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__programs_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_programs_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_duration" varchar,
  	"version_schedule" varchar,
  	"version_location" varchar,
  	"version_summary" varchar,
  	"version_price_note" varchar,
  	"version_content" jsonb,
  	"version_book_link_label" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version__status" "enum__programs_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "products_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"amount" numeric
  );
  
  CREATE TABLE "products_prices_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_features_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"category" "enum_products_category",
  	"image_id" integer,
  	"price_unit" "enum_products_price_unit",
  	"prices_vary" boolean,
  	"link_type" "enum_products_link_type" DEFAULT 'custom',
  	"link_url" varchar,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_locales" (
  	"title" varchar,
  	"badge" varchar,
  	"summary" varchar,
  	"price_note" varchar,
  	"link_label" varchar,
  	"_status" "enum_products_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_products_v_version_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"amount" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_prices_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v_version_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_features_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_category" "enum__products_v_version_category",
  	"version_image_id" integer,
  	"version_price_unit" "enum__products_v_version_price_unit",
  	"version_prices_vary" boolean,
  	"version_link_type" "enum__products_v_version_link_type" DEFAULT 'custom',
  	"version_link_url" varchar,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__products_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_products_v_locales" (
  	"version_title" varchar,
  	"version_badge" varchar,
  	"version_summary" varchar,
  	"version_price_note" varchar,
  	"version_link_label" varchar,
  	"version__status" "enum__products_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"employment_type" "enum_jobs_employment_type",
  	"closes_at" timestamp(3) with time zone,
  	"apply_url" varchar,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "jobs_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"department" varchar,
  	"location" varchar,
  	"pay" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"_status" "enum_jobs_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "jobs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "_jobs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_employment_type" "enum__jobs_v_version_employment_type",
  	"version_closes_at" timestamp(3) with time zone,
  	"version_apply_url" varchar,
  	"version_resort" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__jobs_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_jobs_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_department" varchar,
  	"version_location" varchar,
  	"version_pay" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version__status" "enum__jobs_v_version_status" DEFAULT 'draft',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_jobs_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "images" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_h_folders_id" integer,
  	"resort" varchar,
  	"prefix" varchar DEFAULT 'images',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"_stored" boolean,
  	"_transforms" jsonb,
  	"original_filename" varchar,
  	"original_url" varchar,
  	"original_mime_type" varchar,
  	"original_filesize" numeric,
  	"original_width" numeric,
  	"original_height" numeric,
  	"original_prefix" varchar,
  	"original__objectkey" varchar,
  	"original__stored" boolean,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"variants_small_url" varchar,
  	"variants_small_width" numeric,
  	"variants_small_height" numeric,
  	"variants_small_mime_type" varchar,
  	"variants_small_filesize" numeric,
  	"variants_small_filename" varchar,
  	"variants_small_prefix" varchar,
  	"variants_small__objectkey" varchar,
  	"variants_small__stored" boolean,
  	"variants_medium_url" varchar,
  	"variants_medium_width" numeric,
  	"variants_medium_height" numeric,
  	"variants_medium_mime_type" varchar,
  	"variants_medium_filesize" numeric,
  	"variants_medium_filename" varchar,
  	"variants_medium_prefix" varchar,
  	"variants_medium__objectkey" varchar,
  	"variants_medium__stored" boolean,
  	"variants_large_url" varchar,
  	"variants_large_width" numeric,
  	"variants_large_height" numeric,
  	"variants_large_mime_type" varchar,
  	"variants_large_filesize" numeric,
  	"variants_large_filename" varchar,
  	"variants_large_prefix" varchar,
  	"variants_large__objectkey" varchar,
  	"variants_large__stored" boolean,
  	"variants_xlarge_url" varchar,
  	"variants_xlarge_width" numeric,
  	"variants_xlarge_height" numeric,
  	"variants_xlarge_mime_type" varchar,
  	"variants_xlarge_filesize" numeric,
  	"variants_xlarge_filename" varchar,
  	"variants_xlarge_prefix" varchar,
  	"variants_xlarge__objectkey" varchar,
  	"variants_xlarge__stored" boolean
  );
  
  CREATE TABLE "images_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "images_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_h_folders_id" integer,
  	"resort" varchar,
  	"prefix" varchar DEFAULT 'documents',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"_stored" boolean,
  	"_transforms" jsonb,
  	"original_filename" varchar,
  	"original_url" varchar,
  	"original_mime_type" varchar,
  	"original_filesize" numeric,
  	"original_width" numeric,
  	"original_height" numeric,
  	"original_prefix" varchar,
  	"original__objectkey" varchar,
  	"original__stored" boolean,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "documents_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "fonts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"resort" varchar,
  	"prefix" varchar DEFAULT 'fonts',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"_stored" boolean,
  	"_transforms" jsonb,
  	"original_filename" varchar,
  	"original_url" varchar,
  	"original_mime_type" varchar,
  	"original_filesize" numeric,
  	"original_width" numeric,
  	"original_height" numeric,
  	"original_prefix" varchar,
  	"original__objectkey" varchar,
  	"original__stored" boolean,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"refresh_count" numeric,
  	"refreshed_at" timestamp(3) with time zone,
  	"label" varchar,
  	"type" varchar,
  	"metadata" jsonb
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "enum_users_role" DEFAULT 'edit' NOT NULL,
  	"external_id" varchar,
  	"sign_in_refresh_token" varchar,
  	"sign_in_checked_at" numeric,
  	"avatar_url" varchar,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_languages" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_site_settings_languages",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_social_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Site settings',
  	"site_name" varchar NOT NULL,
  	"timezone" varchar DEFAULT 'America/Denver',
  	"currency" "enum_site_settings_currency" DEFAULT 'USD' NOT NULL,
  	"unit_switcher" boolean DEFAULT true,
  	"contact_address" varchar,
  	"contact_locality" varchar,
  	"contact_region" varchar,
  	"contact_postal_code" varchar,
  	"contact_country" varchar,
  	"contact_phone" varchar,
  	"contact_email" varchar,
  	"contact_emergency_phone" varchar,
  	"apps_app_store" varchar,
  	"apps_google_play" varchar,
  	"seasons_mode" "enum_site_settings_seasons_mode" DEFAULT 'auto',
  	"seasons_winter_home_page_id" integer,
  	"seasons_summer_home_page_id" integer,
  	"seasons_switcher" boolean DEFAULT false,
  	"logo_id" integer,
  	"favicon_id" integer,
  	"apple_touch_icon_id" integer,
  	"share_image_id" integer,
  	"theme_primary_color" varchar,
  	"theme_nav_color" varchar,
  	"theme_accent_color" varchar,
  	"theme_inverse_color" varchar,
  	"theme_background_color" varchar,
  	"theme_text_color" varchar,
  	"theme_color_style" "enum_site_settings_theme_color_style" DEFAULT 'palette' NOT NULL,
  	"theme_palette1" varchar,
  	"theme_palette2" varchar,
  	"theme_palette3" varchar,
  	"theme_palette4" varchar,
  	"theme_dark_mode" "enum_site_settings_theme_dark_mode" DEFAULT 'off' NOT NULL,
  	"theme_dark_background_color" varchar,
  	"theme_dark_text_color" varchar,
  	"theme_dark_primary_color" varchar,
  	"theme_heading_font" "enum_site_settings_theme_heading_font" DEFAULT 'barlow-condensed' NOT NULL,
  	"theme_body_font" "enum_site_settings_theme_body_font" DEFAULT 'inter' NOT NULL,
  	"theme_heading_font_file_id" integer,
  	"theme_heading_font_all_caps" boolean,
  	"theme_body_font_file_id" integer,
  	"theme_body_bold_font_file_id" integer,
  	"theme_custom_css" varchar,
  	"google_analytics_id" varchar,
  	"google_tag_manager_id" varchar,
  	"google_site_verification" varchar,
  	"bing_site_verification" varchar,
  	"hide_attribution" boolean,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "header_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_in" "enum_header_nav_items_children_show_in" DEFAULT 'always',
  	"type" "enum_header_nav_items_children_type" DEFAULT 'reference',
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items_children_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_in" "enum_header_nav_items_show_in" DEFAULT 'always',
  	"type" "enum_header_nav_items_type" DEFAULT 'reference',
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Header',
  	"cta_type" "enum_header_cta_type" DEFAULT 'custom',
  	"cta_url" varchar,
  	"alert_style" "enum_header_alert_style" DEFAULT 'info',
  	"alert_link_type" "enum_header_alert_link_type" DEFAULT 'custom',
  	"alert_link_url" varchar,
  	"status_bar_enabled" boolean DEFAULT true,
  	"status_bar_link_type" "enum_header_status_bar_link_type" DEFAULT 'custom',
  	"status_bar_link_url" varchar,
  	"status_bar_hours_link_type" "enum_header_status_bar_hours_link_type" DEFAULT 'reference',
  	"status_bar_hours_link_url" varchar,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_locales" (
  	"cta_label" varchar,
  	"alert_message" varchar,
  	"alert_link_label" varchar,
  	"status_bar_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "footer_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_footer_blocks_logos_size" DEFAULT 'medium' NOT NULL,
  	"tone" "enum_footer_blocks_logos_tone" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_blocks_logos_locales" (
  	"heading" varchar DEFAULT 'Our Partners',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_nav_items_children_type" DEFAULT 'reference',
  	"url" varchar
  );
  
  CREATE TABLE "footer_nav_items_children_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_nav_items_type" DEFAULT 'menu',
  	"url" varchar
  );
  
  CREATE TABLE "footer_nav_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_legal_links_type" DEFAULT 'reference',
  	"url" varchar
  );
  
  CREATE TABLE "footer_legal_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Footer',
  	"show_copyright" boolean DEFAULT true,
  	"powered_by" boolean DEFAULT true,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "footer_locales" (
  	"copyright" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" DEFAULT '301' NOT NULL,
  	"resort" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"jobs_id" integer,
  	"documents_id" integer
  );
  
  CREATE TABLE "payload_upload_sessions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_payload_upload_sessions_status" NOT NULL,
  	"owner_collection" varchar NOT NULL,
  	"owner_i_d" varchar NOT NULL,
  	"collection_slug" varchar NOT NULL,
  	"operation" "enum_payload_upload_sessions_operation" NOT NULL,
  	"target_i_d" varchar,
  	"reserved_filename" varchar,
  	"reservation_key" varchar NOT NULL,
  	"file" jsonb NOT NULL,
  	"storage" jsonb NOT NULL,
  	"transfer" jsonb NOT NULL,
  	"error" jsonb,
  	"intent" jsonb,
  	"cancel_reason" "enum_payload_upload_sessions_cancel_reason",
  	"document_i_d" varchar,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"last_activity_at" timestamp(3) with time zone NOT NULL,
  	"finalizing_until" timestamp(3) with time zone,
  	"file_references_valid_until" timestamp(3) with time zone,
  	"storage_completed_at" timestamp(3) with time zone,
  	"completed_at" timestamp(3) with time zone,
  	"cancelled_at" timestamp(3) with time zone,
  	"cleanup_completed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"folders_id" integer,
  	"pages_id" integer,
  	"news_id" integer,
  	"events_id" integer,
  	"amenities_id" integer,
  	"programs_id" integer,
  	"products_id" integer,
  	"jobs_id" integer,
  	"images_id" integer,
  	"documents_id" integer,
  	"fonts_id" integer,
  	"users_id" integer,
  	"site_settings_id" integer,
  	"header_id" integer,
  	"footer_id" integer,
  	"redirects_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "mtncms_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"applied" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "folders" ADD CONSTRAINT "folders__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header" ADD CONSTRAINT "pages_blocks_page_header_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header" ADD CONSTRAINT "pages_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header_locales" ADD CONSTRAINT "pages_blocks_page_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_snow_metrics" ADD CONSTRAINT "pages_blocks_hero_snow_metrics_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_open_metrics" ADD CONSTRAINT "pages_blocks_hero_open_metrics_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items_locales" ADD CONSTRAINT "pages_blocks_quick_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links" ADD CONSTRAINT "pages_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_locales" ADD CONSTRAINT "pages_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_locales" ADD CONSTRAINT "pages_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards_items" ADD CONSTRAINT "pages_blocks_cards_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards_items" ADD CONSTRAINT "pages_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards_items_locales" ADD CONSTRAINT "pages_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items_locales" ADD CONSTRAINT "pages_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_locales" ADD CONSTRAINT "pages_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_quotes" ADD CONSTRAINT "pages_blocks_quote_quotes_icon_id_images_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_quotes" ADD CONSTRAINT "pages_blocks_quote_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_quotes_locales" ADD CONSTRAINT "pages_blocks_quote_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quote_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote" ADD CONSTRAINT "pages_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_locales" ADD CONSTRAINT "pages_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_photos" ADD CONSTRAINT "pages_blocks_gallery_photos_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_photos" ADD CONSTRAINT "pages_blocks_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_photos_locales" ADD CONSTRAINT "pages_blocks_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_locales" ADD CONSTRAINT "pages_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_poster_id_images_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_locales" ADD CONSTRAINT "pages_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_embed_allow" ADD CONSTRAINT "pages_blocks_embed_allow_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_embed" ADD CONSTRAINT "pages_blocks_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_embed_locales" ADD CONSTRAINT "pages_blocks_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_logos" ADD CONSTRAINT "pages_blocks_logos_logos_logo_id_images_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_logos" ADD CONSTRAINT "pages_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos" ADD CONSTRAINT "pages_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_locales" ADD CONSTRAINT "pages_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items_locales" ADD CONSTRAINT "pages_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_locales" ADD CONSTRAINT "pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_details" ADD CONSTRAINT "pages_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_details_locales" ADD CONSTRAINT "pages_blocks_contact_details_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hotel_booking" ADD CONSTRAINT "pages_blocks_hotel_booking_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hotel_booking" ADD CONSTRAINT "pages_blocks_hotel_booking_amenity_id_amenities_id_fk" FOREIGN KEY ("amenity_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hotel_booking" ADD CONSTRAINT "pages_blocks_hotel_booking_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hotel_booking_locales" ADD CONSTRAINT "pages_blocks_hotel_booking_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hotel_booking"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_snow_report_sections" ADD CONSTRAINT "pages_blocks_mtn_snow_report_sections_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_mtn_snow_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_snow_report" ADD CONSTRAINT "pages_blocks_mtn_snow_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_snow_report_locales" ADD CONSTRAINT "pages_blocks_mtn_snow_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_snow_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_hours_amenities" ADD CONSTRAINT "pages_blocks_mtn_hours_amenities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_hours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_hours" ADD CONSTRAINT "pages_blocks_mtn_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_trail_map" ADD CONSTRAINT "pages_blocks_mtn_trail_map_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_trail_map" ADD CONSTRAINT "pages_blocks_mtn_trail_map_download_id_documents_id_fk" FOREIGN KEY ("download_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_trail_map" ADD CONSTRAINT "pages_blocks_mtn_trail_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_trail_map_locales" ADD CONSTRAINT "pages_blocks_mtn_trail_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_trail_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_webcam_cameras" ADD CONSTRAINT "pages_blocks_mtn_webcam_cameras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_webcam"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_webcam_cameras_locales" ADD CONSTRAINT "pages_blocks_mtn_webcam_cameras_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_webcam_cameras"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_webcam" ADD CONSTRAINT "pages_blocks_mtn_webcam_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_highlights_items" ADD CONSTRAINT "pages_blocks_mtn_highlights_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_highlights_items" ADD CONSTRAINT "pages_blocks_mtn_highlights_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_highlights_items_locales" ADD CONSTRAINT "pages_blocks_mtn_highlights_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_highlights_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_highlights" ADD CONSTRAINT "pages_blocks_mtn_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_highlights_locales" ADD CONSTRAINT "pages_blocks_mtn_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_parking_status" ADD CONSTRAINT "pages_blocks_mtn_parking_status_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_parking_status_locales" ADD CONSTRAINT "pages_blocks_mtn_parking_status_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_parking_status"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_news_feed" ADD CONSTRAINT "pages_blocks_news_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_news_feed_locales" ADD CONSTRAINT "pages_blocks_news_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_news_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_events_list" ADD CONSTRAINT "pages_blocks_events_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_events_list_locales" ADD CONSTRAINT "pages_blocks_events_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_events_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_amenities_directory_categories" ADD CONSTRAINT "pages_blocks_amenities_directory_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_amenities_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_amenities_directory" ADD CONSTRAINT "pages_blocks_amenities_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_amenities_directory_locales" ADD CONSTRAINT "pages_blocks_amenities_directory_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_amenities_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_table" ADD CONSTRAINT "pages_blocks_pricing_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_table_locales" ADD CONSTRAINT "pages_blocks_pricing_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_programs_list" ADD CONSTRAINT "pages_blocks_programs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_programs_list_locales" ADD CONSTRAINT "pages_blocks_programs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_programs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_jobs_list" ADD CONSTRAINT "pages_blocks_jobs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_jobs_list_locales" ADD CONSTRAINT "pages_blocks_jobs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_jobs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter_signup" ADD CONSTRAINT "pages_blocks_newsletter_signup_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter_signup" ADD CONSTRAINT "pages_blocks_newsletter_signup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter_signup_locales" ADD CONSTRAINT "pages_blocks_newsletter_signup_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_newsletter_signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_powder_alerts_thresholds" ADD CONSTRAINT "pages_blocks_mtn_powder_alerts_thresholds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_mtn_powder_alerts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_powder_alerts_countries" ADD CONSTRAINT "pages_blocks_mtn_powder_alerts_countries_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_mtn_powder_alerts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_powder_alerts" ADD CONSTRAINT "pages_blocks_mtn_powder_alerts_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_powder_alerts" ADD CONSTRAINT "pages_blocks_mtn_powder_alerts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mtn_powder_alerts_locales" ADD CONSTRAINT "pages_blocks_mtn_powder_alerts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mtn_powder_alerts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_meta_image_id_images_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header" ADD CONSTRAINT "_pages_v_blocks_page_header_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header" ADD CONSTRAINT "_pages_v_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header_locales" ADD CONSTRAINT "_pages_v_blocks_page_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_snow_metrics" ADD CONSTRAINT "_pages_v_blocks_hero_snow_metrics_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_open_metrics" ADD CONSTRAINT "_pages_v_blocks_hero_open_metrics_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD CONSTRAINT "_pages_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items_locales" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD CONSTRAINT "_pages_v_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_locales" ADD CONSTRAINT "_pages_v_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content" ADD CONSTRAINT "_pages_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_locales" ADD CONSTRAINT "_pages_v_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards_items" ADD CONSTRAINT "_pages_v_blocks_cards_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards_items" ADD CONSTRAINT "_pages_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards" ADD CONSTRAINT "_pages_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items" ADD CONSTRAINT "_pages_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items_locales" ADD CONSTRAINT "_pages_v_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats" ADD CONSTRAINT "_pages_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_locales" ADD CONSTRAINT "_pages_v_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_quotes" ADD CONSTRAINT "_pages_v_blocks_quote_quotes_icon_id_images_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_quotes" ADD CONSTRAINT "_pages_v_blocks_quote_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_quotes_locales" ADD CONSTRAINT "_pages_v_blocks_quote_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quote_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote" ADD CONSTRAINT "_pages_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_locales" ADD CONSTRAINT "_pages_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_photos" ADD CONSTRAINT "_pages_v_blocks_gallery_photos_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_photos" ADD CONSTRAINT "_pages_v_blocks_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_photos_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_poster_id_images_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_locales" ADD CONSTRAINT "_pages_v_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_embed_allow" ADD CONSTRAINT "_pages_v_blocks_embed_allow_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_embed" ADD CONSTRAINT "_pages_v_blocks_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_embed_locales" ADD CONSTRAINT "_pages_v_blocks_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_logos" ADD CONSTRAINT "_pages_v_blocks_logos_logos_logo_id_images_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_logos" ADD CONSTRAINT "_pages_v_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos" ADD CONSTRAINT "_pages_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_locales" ADD CONSTRAINT "_pages_v_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_locales" ADD CONSTRAINT "_pages_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_details" ADD CONSTRAINT "_pages_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_details_locales" ADD CONSTRAINT "_pages_v_blocks_contact_details_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hotel_booking" ADD CONSTRAINT "_pages_v_blocks_hotel_booking_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hotel_booking" ADD CONSTRAINT "_pages_v_blocks_hotel_booking_amenity_id_amenities_id_fk" FOREIGN KEY ("amenity_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hotel_booking" ADD CONSTRAINT "_pages_v_blocks_hotel_booking_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hotel_booking_locales" ADD CONSTRAINT "_pages_v_blocks_hotel_booking_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hotel_booking"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_snow_report_sections" ADD CONSTRAINT "_pages_v_blocks_mtn_snow_report_sections_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_mtn_snow_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_snow_report" ADD CONSTRAINT "_pages_v_blocks_mtn_snow_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_snow_report_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_snow_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_snow_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_hours_amenities" ADD CONSTRAINT "_pages_v_blocks_mtn_hours_amenities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_hours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_hours" ADD CONSTRAINT "_pages_v_blocks_mtn_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_trail_map" ADD CONSTRAINT "_pages_v_blocks_mtn_trail_map_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_trail_map" ADD CONSTRAINT "_pages_v_blocks_mtn_trail_map_download_id_documents_id_fk" FOREIGN KEY ("download_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_trail_map" ADD CONSTRAINT "_pages_v_blocks_mtn_trail_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_trail_map_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_trail_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_trail_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_webcam_cameras" ADD CONSTRAINT "_pages_v_blocks_mtn_webcam_cameras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_webcam"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_webcam_cameras_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_webcam_cameras_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_webcam_cameras"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_webcam" ADD CONSTRAINT "_pages_v_blocks_mtn_webcam_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_highlights_items" ADD CONSTRAINT "_pages_v_blocks_mtn_highlights_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_highlights_items" ADD CONSTRAINT "_pages_v_blocks_mtn_highlights_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_highlights_items_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_highlights_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_highlights_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_highlights" ADD CONSTRAINT "_pages_v_blocks_mtn_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_highlights_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_parking_status" ADD CONSTRAINT "_pages_v_blocks_mtn_parking_status_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_parking_status_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_parking_status_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_parking_status"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_news_feed" ADD CONSTRAINT "_pages_v_blocks_news_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_news_feed_locales" ADD CONSTRAINT "_pages_v_blocks_news_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_news_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_list" ADD CONSTRAINT "_pages_v_blocks_events_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_list_locales" ADD CONSTRAINT "_pages_v_blocks_events_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_events_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_amenities_directory_categories" ADD CONSTRAINT "_pages_v_blocks_amenities_directory_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_amenities_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_amenities_directory" ADD CONSTRAINT "_pages_v_blocks_amenities_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_amenities_directory_locales" ADD CONSTRAINT "_pages_v_blocks_amenities_directory_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_amenities_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_table" ADD CONSTRAINT "_pages_v_blocks_pricing_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_table_locales" ADD CONSTRAINT "_pages_v_blocks_pricing_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_programs_list" ADD CONSTRAINT "_pages_v_blocks_programs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_programs_list_locales" ADD CONSTRAINT "_pages_v_blocks_programs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_programs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_jobs_list" ADD CONSTRAINT "_pages_v_blocks_jobs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_jobs_list_locales" ADD CONSTRAINT "_pages_v_blocks_jobs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_jobs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter_signup" ADD CONSTRAINT "_pages_v_blocks_newsletter_signup_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter_signup" ADD CONSTRAINT "_pages_v_blocks_newsletter_signup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter_signup_locales" ADD CONSTRAINT "_pages_v_blocks_newsletter_signup_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_newsletter_signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_powder_alerts_thresholds" ADD CONSTRAINT "_pages_v_blocks_mtn_powder_alerts_thresholds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_mtn_powder_alerts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_powder_alerts_countries" ADD CONSTRAINT "_pages_v_blocks_mtn_powder_alerts_countries_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_mtn_powder_alerts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_powder_alerts" ADD CONSTRAINT "_pages_v_blocks_mtn_powder_alerts_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_powder_alerts" ADD CONSTRAINT "_pages_v_blocks_mtn_powder_alerts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mtn_powder_alerts_locales" ADD CONSTRAINT "_pages_v_blocks_mtn_powder_alerts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mtn_powder_alerts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_version_meta_image_id_images_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news" ADD CONSTRAINT "news_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_locales" ADD CONSTRAINT "news_locales_meta_image_id_images_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_locales" ADD CONSTRAINT "news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_rels" ADD CONSTRAINT "news_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_rels" ADD CONSTRAINT "news_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_parent_id_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_image_id_images_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_locales" ADD CONSTRAINT "_news_v_locales_version_meta_image_id_images_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_locales" ADD CONSTRAINT "_news_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_rels" ADD CONSTRAINT "_news_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_rels" ADD CONSTRAINT "_news_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_amenity_id_amenities_id_fk" FOREIGN KEY ("amenity_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_meta_image_id_images_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_amenity_id_amenities_id_fk" FOREIGN KEY ("version_amenity_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_image_id_images_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_version_meta_image_id_images_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_cards_items" ADD CONSTRAINT "amenities_blocks_cards_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_blocks_cards_items" ADD CONSTRAINT "amenities_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_cards_items_locales" ADD CONSTRAINT "amenities_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_cards" ADD CONSTRAINT "amenities_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_quote_quotes" ADD CONSTRAINT "amenities_blocks_quote_quotes_icon_id_images_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_blocks_quote_quotes" ADD CONSTRAINT "amenities_blocks_quote_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_quote_quotes_locales" ADD CONSTRAINT "amenities_blocks_quote_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_quote_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_quote" ADD CONSTRAINT "amenities_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_quote_locales" ADD CONSTRAINT "amenities_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_gallery_photos" ADD CONSTRAINT "amenities_blocks_gallery_photos_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_blocks_gallery_photos" ADD CONSTRAINT "amenities_blocks_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_gallery_photos_locales" ADD CONSTRAINT "amenities_blocks_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_gallery" ADD CONSTRAINT "amenities_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_gallery_locales" ADD CONSTRAINT "amenities_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_video" ADD CONSTRAINT "amenities_blocks_video_poster_id_images_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_blocks_video" ADD CONSTRAINT "amenities_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_video_locales" ADD CONSTRAINT "amenities_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_faq_items" ADD CONSTRAINT "amenities_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_faq_items_locales" ADD CONSTRAINT "amenities_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_faq" ADD CONSTRAINT "amenities_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_faq_locales" ADD CONSTRAINT "amenities_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_programs_list" ADD CONSTRAINT "amenities_blocks_programs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_blocks_programs_list_locales" ADD CONSTRAINT "amenities_blocks_programs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities_blocks_programs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities" ADD CONSTRAINT "amenities_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_locales" ADD CONSTRAINT "amenities_locales_meta_image_id_images_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_locales" ADD CONSTRAINT "amenities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities_rels" ADD CONSTRAINT "amenities_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_cards_items" ADD CONSTRAINT "_amenities_v_blocks_cards_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_cards_items" ADD CONSTRAINT "_amenities_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_cards_items_locales" ADD CONSTRAINT "_amenities_v_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_cards" ADD CONSTRAINT "_amenities_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_quote_quotes" ADD CONSTRAINT "_amenities_v_blocks_quote_quotes_icon_id_images_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_quote_quotes" ADD CONSTRAINT "_amenities_v_blocks_quote_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_quote_quotes_locales" ADD CONSTRAINT "_amenities_v_blocks_quote_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_quote_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_quote" ADD CONSTRAINT "_amenities_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_quote_locales" ADD CONSTRAINT "_amenities_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_gallery_photos" ADD CONSTRAINT "_amenities_v_blocks_gallery_photos_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_gallery_photos" ADD CONSTRAINT "_amenities_v_blocks_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_gallery_photos_locales" ADD CONSTRAINT "_amenities_v_blocks_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_gallery" ADD CONSTRAINT "_amenities_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_gallery_locales" ADD CONSTRAINT "_amenities_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_video" ADD CONSTRAINT "_amenities_v_blocks_video_poster_id_images_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_video" ADD CONSTRAINT "_amenities_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_video_locales" ADD CONSTRAINT "_amenities_v_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_faq_items" ADD CONSTRAINT "_amenities_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_faq_items_locales" ADD CONSTRAINT "_amenities_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_faq" ADD CONSTRAINT "_amenities_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_faq_locales" ADD CONSTRAINT "_amenities_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_programs_list" ADD CONSTRAINT "_amenities_v_blocks_programs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_blocks_programs_list_locales" ADD CONSTRAINT "_amenities_v_blocks_programs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v_blocks_programs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v" ADD CONSTRAINT "_amenities_v_parent_id_amenities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v" ADD CONSTRAINT "_amenities_v_version_image_id_images_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_locales" ADD CONSTRAINT "_amenities_v_locales_version_meta_image_id_images_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_locales" ADD CONSTRAINT "_amenities_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v_rels" ADD CONSTRAINT "_amenities_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_levels" ADD CONSTRAINT "programs_levels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_sports" ADD CONSTRAINT "programs_sports_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_prices" ADD CONSTRAINT "programs_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_prices_locales" ADD CONSTRAINT "programs_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_cards_items" ADD CONSTRAINT "programs_blocks_cards_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_blocks_cards_items" ADD CONSTRAINT "programs_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_cards_items_locales" ADD CONSTRAINT "programs_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_cards" ADD CONSTRAINT "programs_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_quote_quotes" ADD CONSTRAINT "programs_blocks_quote_quotes_icon_id_images_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_blocks_quote_quotes" ADD CONSTRAINT "programs_blocks_quote_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_quote_quotes_locales" ADD CONSTRAINT "programs_blocks_quote_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_quote_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_quote" ADD CONSTRAINT "programs_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_quote_locales" ADD CONSTRAINT "programs_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_gallery_photos" ADD CONSTRAINT "programs_blocks_gallery_photos_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_blocks_gallery_photos" ADD CONSTRAINT "programs_blocks_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_gallery_photos_locales" ADD CONSTRAINT "programs_blocks_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_gallery" ADD CONSTRAINT "programs_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_gallery_locales" ADD CONSTRAINT "programs_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_video" ADD CONSTRAINT "programs_blocks_video_poster_id_images_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_blocks_video" ADD CONSTRAINT "programs_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_video_locales" ADD CONSTRAINT "programs_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_faq_items" ADD CONSTRAINT "programs_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_faq_items_locales" ADD CONSTRAINT "programs_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_faq" ADD CONSTRAINT "programs_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_faq_locales" ADD CONSTRAINT "programs_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_programs_list" ADD CONSTRAINT "programs_blocks_programs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_blocks_programs_list_locales" ADD CONSTRAINT "programs_blocks_programs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_blocks_programs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs" ADD CONSTRAINT "programs_amenity_id_amenities_id_fk" FOREIGN KEY ("amenity_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs" ADD CONSTRAINT "programs_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_locales" ADD CONSTRAINT "programs_locales_meta_image_id_images_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_locales" ADD CONSTRAINT "programs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_rels" ADD CONSTRAINT "programs_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_levels" ADD CONSTRAINT "_programs_v_version_levels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_sports" ADD CONSTRAINT "_programs_v_version_sports_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_prices" ADD CONSTRAINT "_programs_v_version_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_prices_locales" ADD CONSTRAINT "_programs_v_version_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_version_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_cards_items" ADD CONSTRAINT "_programs_v_blocks_cards_items_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_cards_items" ADD CONSTRAINT "_programs_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_cards_items_locales" ADD CONSTRAINT "_programs_v_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_cards" ADD CONSTRAINT "_programs_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_quote_quotes" ADD CONSTRAINT "_programs_v_blocks_quote_quotes_icon_id_images_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_quote_quotes" ADD CONSTRAINT "_programs_v_blocks_quote_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_quote_quotes_locales" ADD CONSTRAINT "_programs_v_blocks_quote_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_quote_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_quote" ADD CONSTRAINT "_programs_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_quote_locales" ADD CONSTRAINT "_programs_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_gallery_photos" ADD CONSTRAINT "_programs_v_blocks_gallery_photos_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_gallery_photos" ADD CONSTRAINT "_programs_v_blocks_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_gallery_photos_locales" ADD CONSTRAINT "_programs_v_blocks_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_gallery" ADD CONSTRAINT "_programs_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_gallery_locales" ADD CONSTRAINT "_programs_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_video" ADD CONSTRAINT "_programs_v_blocks_video_poster_id_images_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_video" ADD CONSTRAINT "_programs_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_video_locales" ADD CONSTRAINT "_programs_v_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_faq_items" ADD CONSTRAINT "_programs_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_faq_items_locales" ADD CONSTRAINT "_programs_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_faq" ADD CONSTRAINT "_programs_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_faq_locales" ADD CONSTRAINT "_programs_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_programs_list" ADD CONSTRAINT "_programs_v_blocks_programs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_blocks_programs_list_locales" ADD CONSTRAINT "_programs_v_blocks_programs_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_blocks_programs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_parent_id_programs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_version_amenity_id_amenities_id_fk" FOREIGN KEY ("version_amenity_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_version_image_id_images_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_locales" ADD CONSTRAINT "_programs_v_locales_version_meta_image_id_images_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_locales" ADD CONSTRAINT "_programs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_rels" ADD CONSTRAINT "_programs_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_prices" ADD CONSTRAINT "products_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_prices_locales" ADD CONSTRAINT "products_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_features" ADD CONSTRAINT "products_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_features_locales" ADD CONSTRAINT "products_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_locales" ADD CONSTRAINT "products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_prices" ADD CONSTRAINT "_products_v_version_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_prices_locales" ADD CONSTRAINT "_products_v_version_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_features" ADD CONSTRAINT "_products_v_version_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_features_locales" ADD CONSTRAINT "_products_v_version_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_image_id_images_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_locales" ADD CONSTRAINT "_products_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "jobs_locales" ADD CONSTRAINT "jobs_locales_meta_image_id_images_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "jobs_locales" ADD CONSTRAINT "jobs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "jobs_rels" ADD CONSTRAINT "jobs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "jobs_rels" ADD CONSTRAINT "jobs_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_jobs_v" ADD CONSTRAINT "_jobs_v_parent_id_jobs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."jobs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_jobs_v_locales" ADD CONSTRAINT "_jobs_v_locales_version_meta_image_id_images_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_jobs_v_locales" ADD CONSTRAINT "_jobs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_jobs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_jobs_v_rels" ADD CONSTRAINT "_jobs_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_jobs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_jobs_v_rels" ADD CONSTRAINT "_jobs_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "images" ADD CONSTRAINT "images__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "images_locales" ADD CONSTRAINT "images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "images_rels" ADD CONSTRAINT "images_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "images_rels" ADD CONSTRAINT "images_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "documents" ADD CONSTRAINT "documents__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_locales" ADD CONSTRAINT "documents_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "documents_rels" ADD CONSTRAINT "documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "documents_rels" ADD CONSTRAINT "documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_languages" ADD CONSTRAINT "site_settings_languages_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social" ADD CONSTRAINT "site_settings_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seasons_winter_home_page_id_pages_id_fk" FOREIGN KEY ("seasons_winter_home_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seasons_summer_home_page_id_pages_id_fk" FOREIGN KEY ("seasons_summer_home_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_images_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_favicon_id_images_id_fk" FOREIGN KEY ("favicon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_apple_touch_icon_id_images_id_fk" FOREIGN KEY ("apple_touch_icon_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_share_image_id_images_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_theme_heading_font_file_id_fonts_id_fk" FOREIGN KEY ("theme_heading_font_file_id") REFERENCES "public"."fonts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_theme_body_font_file_id_fonts_id_fk" FOREIGN KEY ("theme_body_font_file_id") REFERENCES "public"."fonts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_theme_body_bold_font_file_id_fonts_id_fk" FOREIGN KEY ("theme_body_bold_font_file_id") REFERENCES "public"."fonts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children_locales" ADD CONSTRAINT "header_nav_items_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_locales" ADD CONSTRAINT "header_nav_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_logos_logos" ADD CONSTRAINT "footer_blocks_logos_logos_logo_id_images_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_blocks_logos_logos" ADD CONSTRAINT "footer_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_logos" ADD CONSTRAINT "footer_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_logos_locales" ADD CONSTRAINT "footer_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items_children" ADD CONSTRAINT "footer_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items_children_locales" ADD CONSTRAINT "footer_nav_items_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_nav_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items" ADD CONSTRAINT "footer_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items_locales" ADD CONSTRAINT "footer_nav_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links_locales" ADD CONSTRAINT "footer_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_folders_fk" FOREIGN KEY ("folders_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_images_fk" FOREIGN KEY ("images_id") REFERENCES "public"."images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_fonts_fk" FOREIGN KEY ("fonts_id") REFERENCES "public"."fonts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_site_settings_fk" FOREIGN KEY ("site_settings_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_header_fk" FOREIGN KEY ("header_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_footer_fk" FOREIGN KEY ("footer_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "folders__h_folders_idx" ON "folders" USING btree ("_h_folders_id");
  CREATE INDEX "folders_resort_idx" ON "folders" USING btree ("resort");
  CREATE INDEX "folders_updated_at_idx" ON "folders" USING btree ("updated_at");
  CREATE INDEX "folders_created_at_idx" ON "folders" USING btree ("created_at");
  CREATE INDEX "pages_blocks_page_header_order_idx" ON "pages_blocks_page_header" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_header_parent_id_idx" ON "pages_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_header_path_idx" ON "pages_blocks_page_header" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_header_image_idx" ON "pages_blocks_page_header" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_page_header_locales_parent_id_locale_unique" ON "pages_blocks_page_header_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_hero_snow_metrics_order_idx" ON "pages_blocks_hero_snow_metrics" USING btree ("order");
  CREATE INDEX "pages_blocks_hero_snow_metrics_parent_idx" ON "pages_blocks_hero_snow_metrics" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_hero_open_metrics_order_idx" ON "pages_blocks_hero_open_metrics" USING btree ("order");
  CREATE INDEX "pages_blocks_hero_open_metrics_parent_idx" ON "pages_blocks_hero_open_metrics" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_parent_id_locale_unique" ON "pages_blocks_hero_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_quick_links_items_order_idx" ON "pages_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_items_parent_id_idx" ON "pages_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_quick_links_items_locales_parent_id_locale_uniq" ON "pages_blocks_quick_links_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_quick_links_order_idx" ON "pages_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_parent_id_idx" ON "pages_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_path_idx" ON "pages_blocks_quick_links" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_quick_links_locales_parent_id_locale_unique" ON "pages_blocks_quick_links_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_content_locales_parent_id_locale_unique" ON "pages_blocks_content_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_cards_items_order_idx" ON "pages_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_items_parent_id_idx" ON "pages_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_items_image_idx" ON "pages_blocks_cards_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_cards_items_locales_parent_id_locale_unique" ON "pages_blocks_cards_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_cards_order_idx" ON "pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_parent_id_idx" ON "pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_path_idx" ON "pages_blocks_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_items_order_idx" ON "pages_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_items_parent_id_idx" ON "pages_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_stats_items_locales_parent_id_locale_unique" ON "pages_blocks_stats_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_stats_locales_parent_id_locale_unique" ON "pages_blocks_stats_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_quote_quotes_order_idx" ON "pages_blocks_quote_quotes" USING btree ("_order");
  CREATE INDEX "pages_blocks_quote_quotes_parent_id_idx" ON "pages_blocks_quote_quotes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_quotes_icon_idx" ON "pages_blocks_quote_quotes" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pages_blocks_quote_quotes_locales_parent_id_locale_unique" ON "pages_blocks_quote_quotes_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_quote_order_idx" ON "pages_blocks_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_quote_parent_id_idx" ON "pages_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_path_idx" ON "pages_blocks_quote" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_quote_locales_parent_id_locale_unique" ON "pages_blocks_quote_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_gallery_photos_order_idx" ON "pages_blocks_gallery_photos" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_photos_parent_id_idx" ON "pages_blocks_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_photos_image_idx" ON "pages_blocks_gallery_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_gallery_photos_locales_parent_id_locale_unique" ON "pages_blocks_gallery_photos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_gallery_locales_parent_id_locale_unique" ON "pages_blocks_gallery_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_poster_idx" ON "pages_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "pages_blocks_video_locales_parent_id_locale_unique" ON "pages_blocks_video_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_embed_allow_order_idx" ON "pages_blocks_embed_allow" USING btree ("order");
  CREATE INDEX "pages_blocks_embed_allow_parent_idx" ON "pages_blocks_embed_allow" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_embed_order_idx" ON "pages_blocks_embed" USING btree ("_order");
  CREATE INDEX "pages_blocks_embed_parent_id_idx" ON "pages_blocks_embed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_embed_path_idx" ON "pages_blocks_embed" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_embed_locales_parent_id_locale_unique" ON "pages_blocks_embed_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_logos_logos_order_idx" ON "pages_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logos_logos_parent_id_idx" ON "pages_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logos_logos_logo_idx" ON "pages_blocks_logos_logos" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_logos_order_idx" ON "pages_blocks_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logos_parent_id_idx" ON "pages_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logos_path_idx" ON "pages_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_logos_locales_parent_id_locale_unique" ON "pages_blocks_logos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_faq_items_locales_parent_id_locale_unique" ON "pages_blocks_faq_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_faq_locales_parent_id_locale_unique" ON "pages_blocks_faq_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_contact_details_order_idx" ON "pages_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_details_parent_id_idx" ON "pages_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_details_path_idx" ON "pages_blocks_contact_details" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_contact_details_locales_parent_id_locale_unique" ON "pages_blocks_contact_details_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_hotel_booking_order_idx" ON "pages_blocks_hotel_booking" USING btree ("_order");
  CREATE INDEX "pages_blocks_hotel_booking_parent_id_idx" ON "pages_blocks_hotel_booking" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hotel_booking_path_idx" ON "pages_blocks_hotel_booking" USING btree ("_path");
  CREATE INDEX "pages_blocks_hotel_booking_image_idx" ON "pages_blocks_hotel_booking" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hotel_booking_amenity_idx" ON "pages_blocks_hotel_booking" USING btree ("amenity_id");
  CREATE UNIQUE INDEX "pages_blocks_hotel_booking_locales_parent_id_locale_unique" ON "pages_blocks_hotel_booking_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_snow_report_sections_order_idx" ON "pages_blocks_mtn_snow_report_sections" USING btree ("order");
  CREATE INDEX "pages_blocks_mtn_snow_report_sections_parent_idx" ON "pages_blocks_mtn_snow_report_sections" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_mtn_snow_report_order_idx" ON "pages_blocks_mtn_snow_report" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_snow_report_parent_id_idx" ON "pages_blocks_mtn_snow_report" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_snow_report_path_idx" ON "pages_blocks_mtn_snow_report" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_mtn_snow_report_locales_parent_id_locale_unique" ON "pages_blocks_mtn_snow_report_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_hours_amenities_order_idx" ON "pages_blocks_mtn_hours_amenities" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_hours_amenities_parent_id_idx" ON "pages_blocks_mtn_hours_amenities" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_hours_order_idx" ON "pages_blocks_mtn_hours" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_hours_parent_id_idx" ON "pages_blocks_mtn_hours" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_hours_path_idx" ON "pages_blocks_mtn_hours" USING btree ("_path");
  CREATE INDEX "pages_blocks_mtn_trail_map_order_idx" ON "pages_blocks_mtn_trail_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_trail_map_parent_id_idx" ON "pages_blocks_mtn_trail_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_trail_map_path_idx" ON "pages_blocks_mtn_trail_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_mtn_trail_map_image_idx" ON "pages_blocks_mtn_trail_map" USING btree ("image_id");
  CREATE INDEX "pages_blocks_mtn_trail_map_download_idx" ON "pages_blocks_mtn_trail_map" USING btree ("download_id");
  CREATE UNIQUE INDEX "pages_blocks_mtn_trail_map_locales_parent_id_locale_unique" ON "pages_blocks_mtn_trail_map_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_webcam_cameras_order_idx" ON "pages_blocks_mtn_webcam_cameras" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_webcam_cameras_parent_id_idx" ON "pages_blocks_mtn_webcam_cameras" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_mtn_webcam_cameras_locales_parent_id_locale_uni" ON "pages_blocks_mtn_webcam_cameras_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_webcam_order_idx" ON "pages_blocks_mtn_webcam" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_webcam_parent_id_idx" ON "pages_blocks_mtn_webcam" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_webcam_path_idx" ON "pages_blocks_mtn_webcam" USING btree ("_path");
  CREATE INDEX "pages_blocks_mtn_highlights_items_order_idx" ON "pages_blocks_mtn_highlights_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_highlights_items_parent_id_idx" ON "pages_blocks_mtn_highlights_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_highlights_items_image_idx" ON "pages_blocks_mtn_highlights_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_mtn_highlights_items_locales_parent_id_locale_u" ON "pages_blocks_mtn_highlights_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_highlights_order_idx" ON "pages_blocks_mtn_highlights" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_highlights_parent_id_idx" ON "pages_blocks_mtn_highlights" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_highlights_path_idx" ON "pages_blocks_mtn_highlights" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_mtn_highlights_locales_parent_id_locale_unique" ON "pages_blocks_mtn_highlights_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_parking_status_order_idx" ON "pages_blocks_mtn_parking_status" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_parking_status_parent_id_idx" ON "pages_blocks_mtn_parking_status" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_parking_status_path_idx" ON "pages_blocks_mtn_parking_status" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_mtn_parking_status_locales_parent_id_locale_uni" ON "pages_blocks_mtn_parking_status_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_news_feed_order_idx" ON "pages_blocks_news_feed" USING btree ("_order");
  CREATE INDEX "pages_blocks_news_feed_parent_id_idx" ON "pages_blocks_news_feed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_news_feed_path_idx" ON "pages_blocks_news_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_news_feed_locales_parent_id_locale_unique" ON "pages_blocks_news_feed_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_events_list_order_idx" ON "pages_blocks_events_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_events_list_parent_id_idx" ON "pages_blocks_events_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_events_list_path_idx" ON "pages_blocks_events_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_events_list_locales_parent_id_locale_unique" ON "pages_blocks_events_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_amenities_directory_categories_order_idx" ON "pages_blocks_amenities_directory_categories" USING btree ("order");
  CREATE INDEX "pages_blocks_amenities_directory_categories_parent_idx" ON "pages_blocks_amenities_directory_categories" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_amenities_directory_order_idx" ON "pages_blocks_amenities_directory" USING btree ("_order");
  CREATE INDEX "pages_blocks_amenities_directory_parent_id_idx" ON "pages_blocks_amenities_directory" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_amenities_directory_path_idx" ON "pages_blocks_amenities_directory" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_amenities_directory_locales_parent_id_locale_un" ON "pages_blocks_amenities_directory_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_pricing_table_order_idx" ON "pages_blocks_pricing_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_table_parent_id_idx" ON "pages_blocks_pricing_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_table_path_idx" ON "pages_blocks_pricing_table" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_pricing_table_locales_parent_id_locale_unique" ON "pages_blocks_pricing_table_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_programs_list_order_idx" ON "pages_blocks_programs_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_programs_list_parent_id_idx" ON "pages_blocks_programs_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_programs_list_path_idx" ON "pages_blocks_programs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_programs_list_locales_parent_id_locale_unique" ON "pages_blocks_programs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_jobs_list_order_idx" ON "pages_blocks_jobs_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_jobs_list_parent_id_idx" ON "pages_blocks_jobs_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_jobs_list_path_idx" ON "pages_blocks_jobs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_jobs_list_locales_parent_id_locale_unique" ON "pages_blocks_jobs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_newsletter_signup_order_idx" ON "pages_blocks_newsletter_signup" USING btree ("_order");
  CREATE INDEX "pages_blocks_newsletter_signup_parent_id_idx" ON "pages_blocks_newsletter_signup" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_newsletter_signup_path_idx" ON "pages_blocks_newsletter_signup" USING btree ("_path");
  CREATE INDEX "pages_blocks_newsletter_signup_image_idx" ON "pages_blocks_newsletter_signup" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_newsletter_signup_locales_parent_id_locale_uniq" ON "pages_blocks_newsletter_signup_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_thresholds_order_idx" ON "pages_blocks_mtn_powder_alerts_thresholds" USING btree ("order");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_thresholds_parent_idx" ON "pages_blocks_mtn_powder_alerts_thresholds" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_countries_order_idx" ON "pages_blocks_mtn_powder_alerts_countries" USING btree ("order");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_countries_parent_idx" ON "pages_blocks_mtn_powder_alerts_countries" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_order_idx" ON "pages_blocks_mtn_powder_alerts" USING btree ("_order");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_parent_id_idx" ON "pages_blocks_mtn_powder_alerts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_path_idx" ON "pages_blocks_mtn_powder_alerts" USING btree ("_path");
  CREATE INDEX "pages_blocks_mtn_powder_alerts_image_idx" ON "pages_blocks_mtn_powder_alerts" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_mtn_powder_alerts_locales_parent_id_locale_uniq" ON "pages_blocks_mtn_powder_alerts_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_resort_idx" ON "pages" USING btree ("resort");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages_slug_idx" ON "pages_locales" USING btree ("slug","_locale");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "pages__status_idx" ON "pages_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "pages_locales_parent_id_locale_unique" ON "pages_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_news_id_idx" ON "pages_rels" USING btree ("news_id");
  CREATE INDEX "pages_rels_events_id_idx" ON "pages_rels" USING btree ("events_id");
  CREATE INDEX "pages_rels_amenities_id_idx" ON "pages_rels" USING btree ("amenities_id");
  CREATE INDEX "pages_rels_programs_id_idx" ON "pages_rels" USING btree ("programs_id");
  CREATE INDEX "pages_rels_jobs_id_idx" ON "pages_rels" USING btree ("jobs_id");
  CREATE INDEX "pages_rels_documents_id_idx" ON "pages_rels" USING btree ("documents_id");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id");
  CREATE INDEX "pages_rels_users_id_idx" ON "pages_rels" USING btree ("users_id");
  CREATE INDEX "_pages_v_blocks_page_header_order_idx" ON "_pages_v_blocks_page_header" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_header_parent_id_idx" ON "_pages_v_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_header_path_idx" ON "_pages_v_blocks_page_header" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_header_image_idx" ON "_pages_v_blocks_page_header" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_page_header_locales_parent_id_locale_unique" ON "_pages_v_blocks_page_header_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_hero_snow_metrics_order_idx" ON "_pages_v_blocks_hero_snow_metrics" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_hero_snow_metrics_parent_idx" ON "_pages_v_blocks_hero_snow_metrics" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_hero_open_metrics_order_idx" ON "_pages_v_blocks_hero_open_metrics" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_hero_open_metrics_parent_idx" ON "_pages_v_blocks_hero_open_metrics" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_locales_parent_id_locale_unique" ON "_pages_v_blocks_hero_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_quick_links_items_order_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_items_parent_id_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quick_links_items_locales_parent_id_locale_u" ON "_pages_v_blocks_quick_links_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_quick_links_order_idx" ON "_pages_v_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_parent_id_idx" ON "_pages_v_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_path_idx" ON "_pages_v_blocks_quick_links" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_quick_links_locales_parent_id_locale_unique" ON "_pages_v_blocks_quick_links_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_content_order_idx" ON "_pages_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_parent_id_idx" ON "_pages_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_path_idx" ON "_pages_v_blocks_content" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_content_locales_parent_id_locale_unique" ON "_pages_v_blocks_content_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_cards_items_order_idx" ON "_pages_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_items_parent_id_idx" ON "_pages_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_items_image_idx" ON "_pages_v_blocks_cards_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cards_items_locales_parent_id_locale_unique" ON "_pages_v_blocks_cards_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_cards_order_idx" ON "_pages_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_parent_id_idx" ON "_pages_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_path_idx" ON "_pages_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stats_items_order_idx" ON "_pages_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_items_parent_id_idx" ON "_pages_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_items_locales_parent_id_locale_unique" ON "_pages_v_blocks_stats_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_stats_order_idx" ON "_pages_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_parent_id_idx" ON "_pages_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_path_idx" ON "_pages_v_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_locales_parent_id_locale_unique" ON "_pages_v_blocks_stats_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_quote_quotes_order_idx" ON "_pages_v_blocks_quote_quotes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quote_quotes_parent_id_idx" ON "_pages_v_blocks_quote_quotes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_quotes_icon_idx" ON "_pages_v_blocks_quote_quotes" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quote_quotes_locales_parent_id_locale_unique" ON "_pages_v_blocks_quote_quotes_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_quote_order_idx" ON "_pages_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quote_parent_id_idx" ON "_pages_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_path_idx" ON "_pages_v_blocks_quote" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_quote_locales_parent_id_locale_unique" ON "_pages_v_blocks_quote_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_gallery_photos_order_idx" ON "_pages_v_blocks_gallery_photos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_photos_parent_id_idx" ON "_pages_v_blocks_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_photos_image_idx" ON "_pages_v_blocks_gallery_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_photos_locales_parent_id_locale_uniq" ON "_pages_v_blocks_gallery_photos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_locales_parent_id_locale_unique" ON "_pages_v_blocks_gallery_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_poster_idx" ON "_pages_v_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_video_locales_parent_id_locale_unique" ON "_pages_v_blocks_video_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_embed_allow_order_idx" ON "_pages_v_blocks_embed_allow" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_embed_allow_parent_idx" ON "_pages_v_blocks_embed_allow" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_embed_order_idx" ON "_pages_v_blocks_embed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_embed_parent_id_idx" ON "_pages_v_blocks_embed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_embed_path_idx" ON "_pages_v_blocks_embed" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_embed_locales_parent_id_locale_unique" ON "_pages_v_blocks_embed_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_logos_logos_order_idx" ON "_pages_v_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logos_logos_parent_id_idx" ON "_pages_v_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_logos_logo_idx" ON "_pages_v_blocks_logos_logos" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_logos_order_idx" ON "_pages_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logos_parent_id_idx" ON "_pages_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_path_idx" ON "_pages_v_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_logos_locales_parent_id_locale_unique" ON "_pages_v_blocks_logos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_items_locales_parent_id_locale_unique" ON "_pages_v_blocks_faq_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_locales_parent_id_locale_unique" ON "_pages_v_blocks_faq_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_contact_details_order_idx" ON "_pages_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_details_parent_id_idx" ON "_pages_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_details_path_idx" ON "_pages_v_blocks_contact_details" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_details_locales_parent_id_locale_uni" ON "_pages_v_blocks_contact_details_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_hotel_booking_order_idx" ON "_pages_v_blocks_hotel_booking" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hotel_booking_parent_id_idx" ON "_pages_v_blocks_hotel_booking" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hotel_booking_path_idx" ON "_pages_v_blocks_hotel_booking" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hotel_booking_image_idx" ON "_pages_v_blocks_hotel_booking" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hotel_booking_amenity_idx" ON "_pages_v_blocks_hotel_booking" USING btree ("amenity_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hotel_booking_locales_parent_id_locale_uniqu" ON "_pages_v_blocks_hotel_booking_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_snow_report_sections_order_idx" ON "_pages_v_blocks_mtn_snow_report_sections" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_mtn_snow_report_sections_parent_idx" ON "_pages_v_blocks_mtn_snow_report_sections" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_snow_report_order_idx" ON "_pages_v_blocks_mtn_snow_report" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_snow_report_parent_id_idx" ON "_pages_v_blocks_mtn_snow_report" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_snow_report_path_idx" ON "_pages_v_blocks_mtn_snow_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_snow_report_locales_parent_id_locale_uni" ON "_pages_v_blocks_mtn_snow_report_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_hours_amenities_order_idx" ON "_pages_v_blocks_mtn_hours_amenities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_hours_amenities_parent_id_idx" ON "_pages_v_blocks_mtn_hours_amenities" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_hours_order_idx" ON "_pages_v_blocks_mtn_hours" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_hours_parent_id_idx" ON "_pages_v_blocks_mtn_hours" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_hours_path_idx" ON "_pages_v_blocks_mtn_hours" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mtn_trail_map_order_idx" ON "_pages_v_blocks_mtn_trail_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_trail_map_parent_id_idx" ON "_pages_v_blocks_mtn_trail_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_trail_map_path_idx" ON "_pages_v_blocks_mtn_trail_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mtn_trail_map_image_idx" ON "_pages_v_blocks_mtn_trail_map" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_mtn_trail_map_download_idx" ON "_pages_v_blocks_mtn_trail_map" USING btree ("download_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_trail_map_locales_parent_id_locale_uniqu" ON "_pages_v_blocks_mtn_trail_map_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_webcam_cameras_order_idx" ON "_pages_v_blocks_mtn_webcam_cameras" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_webcam_cameras_parent_id_idx" ON "_pages_v_blocks_mtn_webcam_cameras" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_webcam_cameras_locales_parent_id_locale_" ON "_pages_v_blocks_mtn_webcam_cameras_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_webcam_order_idx" ON "_pages_v_blocks_mtn_webcam" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_webcam_parent_id_idx" ON "_pages_v_blocks_mtn_webcam" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_webcam_path_idx" ON "_pages_v_blocks_mtn_webcam" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mtn_highlights_items_order_idx" ON "_pages_v_blocks_mtn_highlights_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_highlights_items_parent_id_idx" ON "_pages_v_blocks_mtn_highlights_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_highlights_items_image_idx" ON "_pages_v_blocks_mtn_highlights_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_highlights_items_locales_parent_id_local" ON "_pages_v_blocks_mtn_highlights_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_highlights_order_idx" ON "_pages_v_blocks_mtn_highlights" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_highlights_parent_id_idx" ON "_pages_v_blocks_mtn_highlights" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_highlights_path_idx" ON "_pages_v_blocks_mtn_highlights" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_highlights_locales_parent_id_locale_uniq" ON "_pages_v_blocks_mtn_highlights_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_parking_status_order_idx" ON "_pages_v_blocks_mtn_parking_status" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_parking_status_parent_id_idx" ON "_pages_v_blocks_mtn_parking_status" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_parking_status_path_idx" ON "_pages_v_blocks_mtn_parking_status" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_parking_status_locales_parent_id_locale_" ON "_pages_v_blocks_mtn_parking_status_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_news_feed_order_idx" ON "_pages_v_blocks_news_feed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_news_feed_parent_id_idx" ON "_pages_v_blocks_news_feed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_news_feed_path_idx" ON "_pages_v_blocks_news_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_news_feed_locales_parent_id_locale_unique" ON "_pages_v_blocks_news_feed_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_events_list_order_idx" ON "_pages_v_blocks_events_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_events_list_parent_id_idx" ON "_pages_v_blocks_events_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_events_list_path_idx" ON "_pages_v_blocks_events_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_events_list_locales_parent_id_locale_unique" ON "_pages_v_blocks_events_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_amenities_directory_categories_order_idx" ON "_pages_v_blocks_amenities_directory_categories" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_amenities_directory_categories_parent_idx" ON "_pages_v_blocks_amenities_directory_categories" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_amenities_directory_order_idx" ON "_pages_v_blocks_amenities_directory" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_amenities_directory_parent_id_idx" ON "_pages_v_blocks_amenities_directory" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_amenities_directory_path_idx" ON "_pages_v_blocks_amenities_directory" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_amenities_directory_locales_parent_id_locale" ON "_pages_v_blocks_amenities_directory_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_pricing_table_order_idx" ON "_pages_v_blocks_pricing_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_table_parent_id_idx" ON "_pages_v_blocks_pricing_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_table_path_idx" ON "_pages_v_blocks_pricing_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_pricing_table_locales_parent_id_locale_uniqu" ON "_pages_v_blocks_pricing_table_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_programs_list_order_idx" ON "_pages_v_blocks_programs_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_programs_list_parent_id_idx" ON "_pages_v_blocks_programs_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_programs_list_path_idx" ON "_pages_v_blocks_programs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_programs_list_locales_parent_id_locale_uniqu" ON "_pages_v_blocks_programs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_jobs_list_order_idx" ON "_pages_v_blocks_jobs_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_jobs_list_parent_id_idx" ON "_pages_v_blocks_jobs_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_jobs_list_path_idx" ON "_pages_v_blocks_jobs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_jobs_list_locales_parent_id_locale_unique" ON "_pages_v_blocks_jobs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_newsletter_signup_order_idx" ON "_pages_v_blocks_newsletter_signup" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_newsletter_signup_parent_id_idx" ON "_pages_v_blocks_newsletter_signup" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_signup_path_idx" ON "_pages_v_blocks_newsletter_signup" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_newsletter_signup_image_idx" ON "_pages_v_blocks_newsletter_signup" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_newsletter_signup_locales_parent_id_locale_u" ON "_pages_v_blocks_newsletter_signup_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_thresholds_order_idx" ON "_pages_v_blocks_mtn_powder_alerts_thresholds" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_thresholds_parent_idx" ON "_pages_v_blocks_mtn_powder_alerts_thresholds" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_countries_order_idx" ON "_pages_v_blocks_mtn_powder_alerts_countries" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_countries_parent_idx" ON "_pages_v_blocks_mtn_powder_alerts_countries" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_order_idx" ON "_pages_v_blocks_mtn_powder_alerts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_parent_id_idx" ON "_pages_v_blocks_mtn_powder_alerts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_path_idx" ON "_pages_v_blocks_mtn_powder_alerts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mtn_powder_alerts_image_idx" ON "_pages_v_blocks_mtn_powder_alerts" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_mtn_powder_alerts_locales_parent_id_locale_u" ON "_pages_v_blocks_mtn_powder_alerts_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_resort_idx" ON "_pages_v" USING btree ("version_resort");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_parent_id_locale_unique" ON "_pages_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_news_id_idx" ON "_pages_v_rels" USING btree ("news_id");
  CREATE INDEX "_pages_v_rels_events_id_idx" ON "_pages_v_rels" USING btree ("events_id");
  CREATE INDEX "_pages_v_rels_amenities_id_idx" ON "_pages_v_rels" USING btree ("amenities_id");
  CREATE INDEX "_pages_v_rels_programs_id_idx" ON "_pages_v_rels" USING btree ("programs_id");
  CREATE INDEX "_pages_v_rels_jobs_id_idx" ON "_pages_v_rels" USING btree ("jobs_id");
  CREATE INDEX "_pages_v_rels_documents_id_idx" ON "_pages_v_rels" USING btree ("documents_id");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id");
  CREATE INDEX "_pages_v_rels_users_id_idx" ON "_pages_v_rels" USING btree ("users_id");
  CREATE INDEX "news_image_idx" ON "news" USING btree ("image_id");
  CREATE INDEX "news_resort_idx" ON "news" USING btree ("resort");
  CREATE INDEX "news_updated_at_idx" ON "news" USING btree ("updated_at");
  CREATE INDEX "news_created_at_idx" ON "news" USING btree ("created_at");
  CREATE INDEX "news_slug_idx" ON "news_locales" USING btree ("slug","_locale");
  CREATE INDEX "news_meta_meta_image_idx" ON "news_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "news__status_idx" ON "news_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "news_locales_parent_id_locale_unique" ON "news_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "news_rels_order_idx" ON "news_rels" USING btree ("order");
  CREATE INDEX "news_rels_parent_idx" ON "news_rels" USING btree ("parent_id");
  CREATE INDEX "news_rels_path_idx" ON "news_rels" USING btree ("path");
  CREATE INDEX "news_rels_users_id_idx" ON "news_rels" USING btree ("users_id");
  CREATE INDEX "_news_v_parent_idx" ON "_news_v" USING btree ("parent_id");
  CREATE INDEX "_news_v_version_version_image_idx" ON "_news_v" USING btree ("version_image_id");
  CREATE INDEX "_news_v_version_version_resort_idx" ON "_news_v" USING btree ("version_resort");
  CREATE INDEX "_news_v_version_version_updated_at_idx" ON "_news_v" USING btree ("version_updated_at");
  CREATE INDEX "_news_v_version_version_created_at_idx" ON "_news_v" USING btree ("version_created_at");
  CREATE INDEX "_news_v_created_at_idx" ON "_news_v" USING btree ("created_at");
  CREATE INDEX "_news_v_updated_at_idx" ON "_news_v" USING btree ("updated_at");
  CREATE INDEX "_news_v_published_locale_idx" ON "_news_v" USING btree ("published_locale");
  CREATE INDEX "_news_v_latest_idx" ON "_news_v" USING btree ("latest");
  CREATE INDEX "_news_v_version_version_slug_idx" ON "_news_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_news_v_version_meta_version_meta_image_idx" ON "_news_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_news_v_version_version__status_idx" ON "_news_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_news_v_locales_parent_id_locale_unique" ON "_news_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_news_v_rels_order_idx" ON "_news_v_rels" USING btree ("order");
  CREATE INDEX "_news_v_rels_parent_idx" ON "_news_v_rels" USING btree ("parent_id");
  CREATE INDEX "_news_v_rels_path_idx" ON "_news_v_rels" USING btree ("path");
  CREATE INDEX "_news_v_rels_users_id_idx" ON "_news_v_rels" USING btree ("users_id");
  CREATE INDEX "events_starts_at_idx" ON "events" USING btree ("starts_at");
  CREATE INDEX "events_amenity_idx" ON "events" USING btree ("amenity_id");
  CREATE INDEX "events_image_idx" ON "events" USING btree ("image_id");
  CREATE INDEX "events_resort_idx" ON "events" USING btree ("resort");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events_slug_idx" ON "events_locales" USING btree ("slug","_locale");
  CREATE INDEX "events_meta_meta_image_idx" ON "events_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "events__status_idx" ON "events_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "events_locales_parent_id_locale_unique" ON "events_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "events_rels_order_idx" ON "events_rels" USING btree ("order");
  CREATE INDEX "events_rels_parent_idx" ON "events_rels" USING btree ("parent_id");
  CREATE INDEX "events_rels_path_idx" ON "events_rels" USING btree ("path");
  CREATE INDEX "events_rels_pages_id_idx" ON "events_rels" USING btree ("pages_id");
  CREATE INDEX "events_rels_news_id_idx" ON "events_rels" USING btree ("news_id");
  CREATE INDEX "events_rels_events_id_idx" ON "events_rels" USING btree ("events_id");
  CREATE INDEX "events_rels_amenities_id_idx" ON "events_rels" USING btree ("amenities_id");
  CREATE INDEX "events_rels_programs_id_idx" ON "events_rels" USING btree ("programs_id");
  CREATE INDEX "events_rels_jobs_id_idx" ON "events_rels" USING btree ("jobs_id");
  CREATE INDEX "events_rels_documents_id_idx" ON "events_rels" USING btree ("documents_id");
  CREATE INDEX "events_rels_users_id_idx" ON "events_rels" USING btree ("users_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_starts_at_idx" ON "_events_v" USING btree ("version_starts_at");
  CREATE INDEX "_events_v_version_version_amenity_idx" ON "_events_v" USING btree ("version_amenity_id");
  CREATE INDEX "_events_v_version_version_image_idx" ON "_events_v" USING btree ("version_image_id");
  CREATE INDEX "_events_v_version_version_resort_idx" ON "_events_v" USING btree ("version_resort");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_published_locale_idx" ON "_events_v" USING btree ("published_locale");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_events_v_version_meta_version_meta_image_idx" ON "_events_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_events_v_locales_parent_id_locale_unique" ON "_events_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_events_v_rels_order_idx" ON "_events_v_rels" USING btree ("order");
  CREATE INDEX "_events_v_rels_parent_idx" ON "_events_v_rels" USING btree ("parent_id");
  CREATE INDEX "_events_v_rels_path_idx" ON "_events_v_rels" USING btree ("path");
  CREATE INDEX "_events_v_rels_pages_id_idx" ON "_events_v_rels" USING btree ("pages_id");
  CREATE INDEX "_events_v_rels_news_id_idx" ON "_events_v_rels" USING btree ("news_id");
  CREATE INDEX "_events_v_rels_events_id_idx" ON "_events_v_rels" USING btree ("events_id");
  CREATE INDEX "_events_v_rels_amenities_id_idx" ON "_events_v_rels" USING btree ("amenities_id");
  CREATE INDEX "_events_v_rels_programs_id_idx" ON "_events_v_rels" USING btree ("programs_id");
  CREATE INDEX "_events_v_rels_jobs_id_idx" ON "_events_v_rels" USING btree ("jobs_id");
  CREATE INDEX "_events_v_rels_documents_id_idx" ON "_events_v_rels" USING btree ("documents_id");
  CREATE INDEX "_events_v_rels_users_id_idx" ON "_events_v_rels" USING btree ("users_id");
  CREATE INDEX "amenities_blocks_cards_items_order_idx" ON "amenities_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "amenities_blocks_cards_items_parent_id_idx" ON "amenities_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_cards_items_image_idx" ON "amenities_blocks_cards_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "amenities_blocks_cards_items_locales_parent_id_locale_unique" ON "amenities_blocks_cards_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_cards_order_idx" ON "amenities_blocks_cards" USING btree ("_order");
  CREATE INDEX "amenities_blocks_cards_parent_id_idx" ON "amenities_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_cards_path_idx" ON "amenities_blocks_cards" USING btree ("_path");
  CREATE INDEX "amenities_blocks_quote_quotes_order_idx" ON "amenities_blocks_quote_quotes" USING btree ("_order");
  CREATE INDEX "amenities_blocks_quote_quotes_parent_id_idx" ON "amenities_blocks_quote_quotes" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_quote_quotes_icon_idx" ON "amenities_blocks_quote_quotes" USING btree ("icon_id");
  CREATE UNIQUE INDEX "amenities_blocks_quote_quotes_locales_parent_id_locale_uniqu" ON "amenities_blocks_quote_quotes_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_quote_order_idx" ON "amenities_blocks_quote" USING btree ("_order");
  CREATE INDEX "amenities_blocks_quote_parent_id_idx" ON "amenities_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_quote_path_idx" ON "amenities_blocks_quote" USING btree ("_path");
  CREATE UNIQUE INDEX "amenities_blocks_quote_locales_parent_id_locale_unique" ON "amenities_blocks_quote_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_gallery_photos_order_idx" ON "amenities_blocks_gallery_photos" USING btree ("_order");
  CREATE INDEX "amenities_blocks_gallery_photos_parent_id_idx" ON "amenities_blocks_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_gallery_photos_image_idx" ON "amenities_blocks_gallery_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "amenities_blocks_gallery_photos_locales_parent_id_locale_uni" ON "amenities_blocks_gallery_photos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_gallery_order_idx" ON "amenities_blocks_gallery" USING btree ("_order");
  CREATE INDEX "amenities_blocks_gallery_parent_id_idx" ON "amenities_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_gallery_path_idx" ON "amenities_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "amenities_blocks_gallery_locales_parent_id_locale_unique" ON "amenities_blocks_gallery_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_video_order_idx" ON "amenities_blocks_video" USING btree ("_order");
  CREATE INDEX "amenities_blocks_video_parent_id_idx" ON "amenities_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_video_path_idx" ON "amenities_blocks_video" USING btree ("_path");
  CREATE INDEX "amenities_blocks_video_poster_idx" ON "amenities_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "amenities_blocks_video_locales_parent_id_locale_unique" ON "amenities_blocks_video_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_faq_items_order_idx" ON "amenities_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "amenities_blocks_faq_items_parent_id_idx" ON "amenities_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "amenities_blocks_faq_items_locales_parent_id_locale_unique" ON "amenities_blocks_faq_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_faq_order_idx" ON "amenities_blocks_faq" USING btree ("_order");
  CREATE INDEX "amenities_blocks_faq_parent_id_idx" ON "amenities_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_faq_path_idx" ON "amenities_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "amenities_blocks_faq_locales_parent_id_locale_unique" ON "amenities_blocks_faq_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_blocks_programs_list_order_idx" ON "amenities_blocks_programs_list" USING btree ("_order");
  CREATE INDEX "amenities_blocks_programs_list_parent_id_idx" ON "amenities_blocks_programs_list" USING btree ("_parent_id");
  CREATE INDEX "amenities_blocks_programs_list_path_idx" ON "amenities_blocks_programs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "amenities_blocks_programs_list_locales_parent_id_locale_uniq" ON "amenities_blocks_programs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_amenity_idx" ON "amenities" USING btree ("amenity");
  CREATE INDEX "amenities_image_idx" ON "amenities" USING btree ("image_id");
  CREATE INDEX "amenities_resort_idx" ON "amenities" USING btree ("resort");
  CREATE INDEX "amenities_updated_at_idx" ON "amenities" USING btree ("updated_at");
  CREATE INDEX "amenities_created_at_idx" ON "amenities" USING btree ("created_at");
  CREATE UNIQUE INDEX "resort_amenity_idx" ON "amenities" USING btree ("resort","amenity");
  CREATE INDEX "amenities_slug_idx" ON "amenities_locales" USING btree ("slug","_locale");
  CREATE INDEX "amenities_meta_meta_image_idx" ON "amenities_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "amenities__status_idx" ON "amenities_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "amenities_locales_parent_id_locale_unique" ON "amenities_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "amenities_rels_order_idx" ON "amenities_rels" USING btree ("order");
  CREATE INDEX "amenities_rels_parent_idx" ON "amenities_rels" USING btree ("parent_id");
  CREATE INDEX "amenities_rels_path_idx" ON "amenities_rels" USING btree ("path");
  CREATE INDEX "amenities_rels_pages_id_idx" ON "amenities_rels" USING btree ("pages_id");
  CREATE INDEX "amenities_rels_news_id_idx" ON "amenities_rels" USING btree ("news_id");
  CREATE INDEX "amenities_rels_events_id_idx" ON "amenities_rels" USING btree ("events_id");
  CREATE INDEX "amenities_rels_amenities_id_idx" ON "amenities_rels" USING btree ("amenities_id");
  CREATE INDEX "amenities_rels_programs_id_idx" ON "amenities_rels" USING btree ("programs_id");
  CREATE INDEX "amenities_rels_jobs_id_idx" ON "amenities_rels" USING btree ("jobs_id");
  CREATE INDEX "amenities_rels_documents_id_idx" ON "amenities_rels" USING btree ("documents_id");
  CREATE INDEX "amenities_rels_users_id_idx" ON "amenities_rels" USING btree ("users_id");
  CREATE INDEX "_amenities_v_blocks_cards_items_order_idx" ON "_amenities_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_cards_items_parent_id_idx" ON "_amenities_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_cards_items_image_idx" ON "_amenities_v_blocks_cards_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_amenities_v_blocks_cards_items_locales_parent_id_locale_uni" ON "_amenities_v_blocks_cards_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_cards_order_idx" ON "_amenities_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_cards_parent_id_idx" ON "_amenities_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_cards_path_idx" ON "_amenities_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_amenities_v_blocks_quote_quotes_order_idx" ON "_amenities_v_blocks_quote_quotes" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_quote_quotes_parent_id_idx" ON "_amenities_v_blocks_quote_quotes" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_quote_quotes_icon_idx" ON "_amenities_v_blocks_quote_quotes" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_amenities_v_blocks_quote_quotes_locales_parent_id_locale_un" ON "_amenities_v_blocks_quote_quotes_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_quote_order_idx" ON "_amenities_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_quote_parent_id_idx" ON "_amenities_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_quote_path_idx" ON "_amenities_v_blocks_quote" USING btree ("_path");
  CREATE UNIQUE INDEX "_amenities_v_blocks_quote_locales_parent_id_locale_unique" ON "_amenities_v_blocks_quote_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_gallery_photos_order_idx" ON "_amenities_v_blocks_gallery_photos" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_gallery_photos_parent_id_idx" ON "_amenities_v_blocks_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_gallery_photos_image_idx" ON "_amenities_v_blocks_gallery_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "_amenities_v_blocks_gallery_photos_locales_parent_id_locale_" ON "_amenities_v_blocks_gallery_photos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_gallery_order_idx" ON "_amenities_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_gallery_parent_id_idx" ON "_amenities_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_gallery_path_idx" ON "_amenities_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_amenities_v_blocks_gallery_locales_parent_id_locale_unique" ON "_amenities_v_blocks_gallery_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_video_order_idx" ON "_amenities_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_video_parent_id_idx" ON "_amenities_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_video_path_idx" ON "_amenities_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_amenities_v_blocks_video_poster_idx" ON "_amenities_v_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "_amenities_v_blocks_video_locales_parent_id_locale_unique" ON "_amenities_v_blocks_video_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_faq_items_order_idx" ON "_amenities_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_faq_items_parent_id_idx" ON "_amenities_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_amenities_v_blocks_faq_items_locales_parent_id_locale_uniqu" ON "_amenities_v_blocks_faq_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_faq_order_idx" ON "_amenities_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_faq_parent_id_idx" ON "_amenities_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_faq_path_idx" ON "_amenities_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_amenities_v_blocks_faq_locales_parent_id_locale_unique" ON "_amenities_v_blocks_faq_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_blocks_programs_list_order_idx" ON "_amenities_v_blocks_programs_list" USING btree ("_order");
  CREATE INDEX "_amenities_v_blocks_programs_list_parent_id_idx" ON "_amenities_v_blocks_programs_list" USING btree ("_parent_id");
  CREATE INDEX "_amenities_v_blocks_programs_list_path_idx" ON "_amenities_v_blocks_programs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_amenities_v_blocks_programs_list_locales_parent_id_locale_u" ON "_amenities_v_blocks_programs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_parent_idx" ON "_amenities_v" USING btree ("parent_id");
  CREATE INDEX "_amenities_v_version_version_amenity_idx" ON "_amenities_v" USING btree ("version_amenity");
  CREATE INDEX "_amenities_v_version_version_image_idx" ON "_amenities_v" USING btree ("version_image_id");
  CREATE INDEX "_amenities_v_version_version_resort_idx" ON "_amenities_v" USING btree ("version_resort");
  CREATE INDEX "_amenities_v_version_version_updated_at_idx" ON "_amenities_v" USING btree ("version_updated_at");
  CREATE INDEX "_amenities_v_version_version_created_at_idx" ON "_amenities_v" USING btree ("version_created_at");
  CREATE INDEX "_amenities_v_created_at_idx" ON "_amenities_v" USING btree ("created_at");
  CREATE INDEX "_amenities_v_updated_at_idx" ON "_amenities_v" USING btree ("updated_at");
  CREATE INDEX "_amenities_v_published_locale_idx" ON "_amenities_v" USING btree ("published_locale");
  CREATE INDEX "_amenities_v_latest_idx" ON "_amenities_v" USING btree ("latest");
  CREATE INDEX "version_resort_version_amenity_idx" ON "_amenities_v" USING btree ("version_resort","version_amenity");
  CREATE INDEX "_amenities_v_version_version_slug_idx" ON "_amenities_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_amenities_v_version_meta_version_meta_image_idx" ON "_amenities_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_amenities_v_version_version__status_idx" ON "_amenities_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_amenities_v_locales_parent_id_locale_unique" ON "_amenities_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_amenities_v_rels_order_idx" ON "_amenities_v_rels" USING btree ("order");
  CREATE INDEX "_amenities_v_rels_parent_idx" ON "_amenities_v_rels" USING btree ("parent_id");
  CREATE INDEX "_amenities_v_rels_path_idx" ON "_amenities_v_rels" USING btree ("path");
  CREATE INDEX "_amenities_v_rels_pages_id_idx" ON "_amenities_v_rels" USING btree ("pages_id");
  CREATE INDEX "_amenities_v_rels_news_id_idx" ON "_amenities_v_rels" USING btree ("news_id");
  CREATE INDEX "_amenities_v_rels_events_id_idx" ON "_amenities_v_rels" USING btree ("events_id");
  CREATE INDEX "_amenities_v_rels_amenities_id_idx" ON "_amenities_v_rels" USING btree ("amenities_id");
  CREATE INDEX "_amenities_v_rels_programs_id_idx" ON "_amenities_v_rels" USING btree ("programs_id");
  CREATE INDEX "_amenities_v_rels_jobs_id_idx" ON "_amenities_v_rels" USING btree ("jobs_id");
  CREATE INDEX "_amenities_v_rels_documents_id_idx" ON "_amenities_v_rels" USING btree ("documents_id");
  CREATE INDEX "_amenities_v_rels_users_id_idx" ON "_amenities_v_rels" USING btree ("users_id");
  CREATE INDEX "programs_levels_order_idx" ON "programs_levels" USING btree ("order");
  CREATE INDEX "programs_levels_parent_idx" ON "programs_levels" USING btree ("parent_id");
  CREATE INDEX "programs_sports_order_idx" ON "programs_sports" USING btree ("order");
  CREATE INDEX "programs_sports_parent_idx" ON "programs_sports" USING btree ("parent_id");
  CREATE INDEX "programs_prices_order_idx" ON "programs_prices" USING btree ("_order");
  CREATE INDEX "programs_prices_parent_id_idx" ON "programs_prices" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "programs_prices_locales_parent_id_locale_unique" ON "programs_prices_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_cards_items_order_idx" ON "programs_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "programs_blocks_cards_items_parent_id_idx" ON "programs_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_cards_items_image_idx" ON "programs_blocks_cards_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "programs_blocks_cards_items_locales_parent_id_locale_unique" ON "programs_blocks_cards_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_cards_order_idx" ON "programs_blocks_cards" USING btree ("_order");
  CREATE INDEX "programs_blocks_cards_parent_id_idx" ON "programs_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_cards_path_idx" ON "programs_blocks_cards" USING btree ("_path");
  CREATE INDEX "programs_blocks_quote_quotes_order_idx" ON "programs_blocks_quote_quotes" USING btree ("_order");
  CREATE INDEX "programs_blocks_quote_quotes_parent_id_idx" ON "programs_blocks_quote_quotes" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_quote_quotes_icon_idx" ON "programs_blocks_quote_quotes" USING btree ("icon_id");
  CREATE UNIQUE INDEX "programs_blocks_quote_quotes_locales_parent_id_locale_unique" ON "programs_blocks_quote_quotes_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_quote_order_idx" ON "programs_blocks_quote" USING btree ("_order");
  CREATE INDEX "programs_blocks_quote_parent_id_idx" ON "programs_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_quote_path_idx" ON "programs_blocks_quote" USING btree ("_path");
  CREATE UNIQUE INDEX "programs_blocks_quote_locales_parent_id_locale_unique" ON "programs_blocks_quote_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_gallery_photos_order_idx" ON "programs_blocks_gallery_photos" USING btree ("_order");
  CREATE INDEX "programs_blocks_gallery_photos_parent_id_idx" ON "programs_blocks_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_gallery_photos_image_idx" ON "programs_blocks_gallery_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "programs_blocks_gallery_photos_locales_parent_id_locale_uniq" ON "programs_blocks_gallery_photos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_gallery_order_idx" ON "programs_blocks_gallery" USING btree ("_order");
  CREATE INDEX "programs_blocks_gallery_parent_id_idx" ON "programs_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_gallery_path_idx" ON "programs_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "programs_blocks_gallery_locales_parent_id_locale_unique" ON "programs_blocks_gallery_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_video_order_idx" ON "programs_blocks_video" USING btree ("_order");
  CREATE INDEX "programs_blocks_video_parent_id_idx" ON "programs_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_video_path_idx" ON "programs_blocks_video" USING btree ("_path");
  CREATE INDEX "programs_blocks_video_poster_idx" ON "programs_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "programs_blocks_video_locales_parent_id_locale_unique" ON "programs_blocks_video_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_faq_items_order_idx" ON "programs_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "programs_blocks_faq_items_parent_id_idx" ON "programs_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "programs_blocks_faq_items_locales_parent_id_locale_unique" ON "programs_blocks_faq_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_faq_order_idx" ON "programs_blocks_faq" USING btree ("_order");
  CREATE INDEX "programs_blocks_faq_parent_id_idx" ON "programs_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_faq_path_idx" ON "programs_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "programs_blocks_faq_locales_parent_id_locale_unique" ON "programs_blocks_faq_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_blocks_programs_list_order_idx" ON "programs_blocks_programs_list" USING btree ("_order");
  CREATE INDEX "programs_blocks_programs_list_parent_id_idx" ON "programs_blocks_programs_list" USING btree ("_parent_id");
  CREATE INDEX "programs_blocks_programs_list_path_idx" ON "programs_blocks_programs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "programs_blocks_programs_list_locales_parent_id_locale_uniqu" ON "programs_blocks_programs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs__order_idx" ON "programs" USING btree ("_order");
  CREATE INDEX "programs_amenity_idx" ON "programs" USING btree ("amenity_id");
  CREATE INDEX "programs_image_idx" ON "programs" USING btree ("image_id");
  CREATE INDEX "programs_resort_idx" ON "programs" USING btree ("resort");
  CREATE INDEX "programs_updated_at_idx" ON "programs" USING btree ("updated_at");
  CREATE INDEX "programs_created_at_idx" ON "programs" USING btree ("created_at");
  CREATE INDEX "programs_slug_idx" ON "programs_locales" USING btree ("slug","_locale");
  CREATE INDEX "programs_meta_meta_image_idx" ON "programs_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "programs__status_idx" ON "programs_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "programs_locales_parent_id_locale_unique" ON "programs_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "programs_rels_order_idx" ON "programs_rels" USING btree ("order");
  CREATE INDEX "programs_rels_parent_idx" ON "programs_rels" USING btree ("parent_id");
  CREATE INDEX "programs_rels_path_idx" ON "programs_rels" USING btree ("path");
  CREATE INDEX "programs_rels_pages_id_idx" ON "programs_rels" USING btree ("pages_id");
  CREATE INDEX "programs_rels_news_id_idx" ON "programs_rels" USING btree ("news_id");
  CREATE INDEX "programs_rels_events_id_idx" ON "programs_rels" USING btree ("events_id");
  CREATE INDEX "programs_rels_amenities_id_idx" ON "programs_rels" USING btree ("amenities_id");
  CREATE INDEX "programs_rels_programs_id_idx" ON "programs_rels" USING btree ("programs_id");
  CREATE INDEX "programs_rels_jobs_id_idx" ON "programs_rels" USING btree ("jobs_id");
  CREATE INDEX "programs_rels_documents_id_idx" ON "programs_rels" USING btree ("documents_id");
  CREATE INDEX "programs_rels_users_id_idx" ON "programs_rels" USING btree ("users_id");
  CREATE INDEX "_programs_v_version_levels_order_idx" ON "_programs_v_version_levels" USING btree ("order");
  CREATE INDEX "_programs_v_version_levels_parent_idx" ON "_programs_v_version_levels" USING btree ("parent_id");
  CREATE INDEX "_programs_v_version_sports_order_idx" ON "_programs_v_version_sports" USING btree ("order");
  CREATE INDEX "_programs_v_version_sports_parent_idx" ON "_programs_v_version_sports" USING btree ("parent_id");
  CREATE INDEX "_programs_v_version_prices_order_idx" ON "_programs_v_version_prices" USING btree ("_order");
  CREATE INDEX "_programs_v_version_prices_parent_id_idx" ON "_programs_v_version_prices" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_programs_v_version_prices_locales_parent_id_locale_unique" ON "_programs_v_version_prices_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_cards_items_order_idx" ON "_programs_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_cards_items_parent_id_idx" ON "_programs_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_cards_items_image_idx" ON "_programs_v_blocks_cards_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_programs_v_blocks_cards_items_locales_parent_id_locale_uniq" ON "_programs_v_blocks_cards_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_cards_order_idx" ON "_programs_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_cards_parent_id_idx" ON "_programs_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_cards_path_idx" ON "_programs_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_programs_v_blocks_quote_quotes_order_idx" ON "_programs_v_blocks_quote_quotes" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_quote_quotes_parent_id_idx" ON "_programs_v_blocks_quote_quotes" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_quote_quotes_icon_idx" ON "_programs_v_blocks_quote_quotes" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_programs_v_blocks_quote_quotes_locales_parent_id_locale_uni" ON "_programs_v_blocks_quote_quotes_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_quote_order_idx" ON "_programs_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_quote_parent_id_idx" ON "_programs_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_quote_path_idx" ON "_programs_v_blocks_quote" USING btree ("_path");
  CREATE UNIQUE INDEX "_programs_v_blocks_quote_locales_parent_id_locale_unique" ON "_programs_v_blocks_quote_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_gallery_photos_order_idx" ON "_programs_v_blocks_gallery_photos" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_gallery_photos_parent_id_idx" ON "_programs_v_blocks_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_gallery_photos_image_idx" ON "_programs_v_blocks_gallery_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "_programs_v_blocks_gallery_photos_locales_parent_id_locale_u" ON "_programs_v_blocks_gallery_photos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_gallery_order_idx" ON "_programs_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_gallery_parent_id_idx" ON "_programs_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_gallery_path_idx" ON "_programs_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_programs_v_blocks_gallery_locales_parent_id_locale_unique" ON "_programs_v_blocks_gallery_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_video_order_idx" ON "_programs_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_video_parent_id_idx" ON "_programs_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_video_path_idx" ON "_programs_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_programs_v_blocks_video_poster_idx" ON "_programs_v_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "_programs_v_blocks_video_locales_parent_id_locale_unique" ON "_programs_v_blocks_video_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_faq_items_order_idx" ON "_programs_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_faq_items_parent_id_idx" ON "_programs_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_programs_v_blocks_faq_items_locales_parent_id_locale_unique" ON "_programs_v_blocks_faq_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_faq_order_idx" ON "_programs_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_faq_parent_id_idx" ON "_programs_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_faq_path_idx" ON "_programs_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_programs_v_blocks_faq_locales_parent_id_locale_unique" ON "_programs_v_blocks_faq_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_blocks_programs_list_order_idx" ON "_programs_v_blocks_programs_list" USING btree ("_order");
  CREATE INDEX "_programs_v_blocks_programs_list_parent_id_idx" ON "_programs_v_blocks_programs_list" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_blocks_programs_list_path_idx" ON "_programs_v_blocks_programs_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_programs_v_blocks_programs_list_locales_parent_id_locale_un" ON "_programs_v_blocks_programs_list_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_parent_idx" ON "_programs_v" USING btree ("parent_id");
  CREATE INDEX "_programs_v_version_version__order_idx" ON "_programs_v" USING btree ("version__order");
  CREATE INDEX "_programs_v_version_version_amenity_idx" ON "_programs_v" USING btree ("version_amenity_id");
  CREATE INDEX "_programs_v_version_version_image_idx" ON "_programs_v" USING btree ("version_image_id");
  CREATE INDEX "_programs_v_version_version_resort_idx" ON "_programs_v" USING btree ("version_resort");
  CREATE INDEX "_programs_v_version_version_updated_at_idx" ON "_programs_v" USING btree ("version_updated_at");
  CREATE INDEX "_programs_v_version_version_created_at_idx" ON "_programs_v" USING btree ("version_created_at");
  CREATE INDEX "_programs_v_created_at_idx" ON "_programs_v" USING btree ("created_at");
  CREATE INDEX "_programs_v_updated_at_idx" ON "_programs_v" USING btree ("updated_at");
  CREATE INDEX "_programs_v_published_locale_idx" ON "_programs_v" USING btree ("published_locale");
  CREATE INDEX "_programs_v_latest_idx" ON "_programs_v" USING btree ("latest");
  CREATE INDEX "_programs_v_version_version_slug_idx" ON "_programs_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_programs_v_version_meta_version_meta_image_idx" ON "_programs_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_programs_v_version_version__status_idx" ON "_programs_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_programs_v_locales_parent_id_locale_unique" ON "_programs_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_programs_v_rels_order_idx" ON "_programs_v_rels" USING btree ("order");
  CREATE INDEX "_programs_v_rels_parent_idx" ON "_programs_v_rels" USING btree ("parent_id");
  CREATE INDEX "_programs_v_rels_path_idx" ON "_programs_v_rels" USING btree ("path");
  CREATE INDEX "_programs_v_rels_pages_id_idx" ON "_programs_v_rels" USING btree ("pages_id");
  CREATE INDEX "_programs_v_rels_news_id_idx" ON "_programs_v_rels" USING btree ("news_id");
  CREATE INDEX "_programs_v_rels_events_id_idx" ON "_programs_v_rels" USING btree ("events_id");
  CREATE INDEX "_programs_v_rels_amenities_id_idx" ON "_programs_v_rels" USING btree ("amenities_id");
  CREATE INDEX "_programs_v_rels_programs_id_idx" ON "_programs_v_rels" USING btree ("programs_id");
  CREATE INDEX "_programs_v_rels_jobs_id_idx" ON "_programs_v_rels" USING btree ("jobs_id");
  CREATE INDEX "_programs_v_rels_documents_id_idx" ON "_programs_v_rels" USING btree ("documents_id");
  CREATE INDEX "_programs_v_rels_users_id_idx" ON "_programs_v_rels" USING btree ("users_id");
  CREATE INDEX "products_prices_order_idx" ON "products_prices" USING btree ("_order");
  CREATE INDEX "products_prices_parent_id_idx" ON "products_prices" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_prices_locales_parent_id_locale_unique" ON "products_prices_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "products_features_order_idx" ON "products_features" USING btree ("_order");
  CREATE INDEX "products_features_parent_id_idx" ON "products_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_features_locales_parent_id_locale_unique" ON "products_features_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "products__order_idx" ON "products" USING btree ("_order");
  CREATE INDEX "products_image_idx" ON "products" USING btree ("image_id");
  CREATE INDEX "products_resort_idx" ON "products" USING btree ("resort");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products__status_idx" ON "products_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "products_locales_parent_id_locale_unique" ON "products_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_pages_id_idx" ON "products_rels" USING btree ("pages_id");
  CREATE INDEX "products_rels_news_id_idx" ON "products_rels" USING btree ("news_id");
  CREATE INDEX "products_rels_events_id_idx" ON "products_rels" USING btree ("events_id");
  CREATE INDEX "products_rels_amenities_id_idx" ON "products_rels" USING btree ("amenities_id");
  CREATE INDEX "products_rels_programs_id_idx" ON "products_rels" USING btree ("programs_id");
  CREATE INDEX "products_rels_jobs_id_idx" ON "products_rels" USING btree ("jobs_id");
  CREATE INDEX "products_rels_documents_id_idx" ON "products_rels" USING btree ("documents_id");
  CREATE INDEX "products_rels_users_id_idx" ON "products_rels" USING btree ("users_id");
  CREATE INDEX "_products_v_version_prices_order_idx" ON "_products_v_version_prices" USING btree ("_order");
  CREATE INDEX "_products_v_version_prices_parent_id_idx" ON "_products_v_version_prices" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_products_v_version_prices_locales_parent_id_locale_unique" ON "_products_v_version_prices_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_products_v_version_features_order_idx" ON "_products_v_version_features" USING btree ("_order");
  CREATE INDEX "_products_v_version_features_parent_id_idx" ON "_products_v_version_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_products_v_version_features_locales_parent_id_locale_unique" ON "_products_v_version_features_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_version__order_idx" ON "_products_v" USING btree ("version__order");
  CREATE INDEX "_products_v_version_version_image_idx" ON "_products_v" USING btree ("version_image_id");
  CREATE INDEX "_products_v_version_version_resort_idx" ON "_products_v" USING btree ("version_resort");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_published_locale_idx" ON "_products_v" USING btree ("published_locale");
  CREATE INDEX "_products_v_latest_idx" ON "_products_v" USING btree ("latest");
  CREATE INDEX "_products_v_version_version__status_idx" ON "_products_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_products_v_locales_parent_id_locale_unique" ON "_products_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_products_v_rels_order_idx" ON "_products_v_rels" USING btree ("order");
  CREATE INDEX "_products_v_rels_parent_idx" ON "_products_v_rels" USING btree ("parent_id");
  CREATE INDEX "_products_v_rels_path_idx" ON "_products_v_rels" USING btree ("path");
  CREATE INDEX "_products_v_rels_pages_id_idx" ON "_products_v_rels" USING btree ("pages_id");
  CREATE INDEX "_products_v_rels_news_id_idx" ON "_products_v_rels" USING btree ("news_id");
  CREATE INDEX "_products_v_rels_events_id_idx" ON "_products_v_rels" USING btree ("events_id");
  CREATE INDEX "_products_v_rels_amenities_id_idx" ON "_products_v_rels" USING btree ("amenities_id");
  CREATE INDEX "_products_v_rels_programs_id_idx" ON "_products_v_rels" USING btree ("programs_id");
  CREATE INDEX "_products_v_rels_jobs_id_idx" ON "_products_v_rels" USING btree ("jobs_id");
  CREATE INDEX "_products_v_rels_documents_id_idx" ON "_products_v_rels" USING btree ("documents_id");
  CREATE INDEX "_products_v_rels_users_id_idx" ON "_products_v_rels" USING btree ("users_id");
  CREATE INDEX "jobs_closes_at_idx" ON "jobs" USING btree ("closes_at");
  CREATE INDEX "jobs_resort_idx" ON "jobs" USING btree ("resort");
  CREATE INDEX "jobs_updated_at_idx" ON "jobs" USING btree ("updated_at");
  CREATE INDEX "jobs_created_at_idx" ON "jobs" USING btree ("created_at");
  CREATE INDEX "jobs_slug_idx" ON "jobs_locales" USING btree ("slug","_locale");
  CREATE INDEX "jobs_meta_meta_image_idx" ON "jobs_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "jobs__status_idx" ON "jobs_locales" USING btree ("_status","_locale");
  CREATE UNIQUE INDEX "jobs_locales_parent_id_locale_unique" ON "jobs_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "jobs_rels_order_idx" ON "jobs_rels" USING btree ("order");
  CREATE INDEX "jobs_rels_parent_idx" ON "jobs_rels" USING btree ("parent_id");
  CREATE INDEX "jobs_rels_path_idx" ON "jobs_rels" USING btree ("path");
  CREATE INDEX "jobs_rels_users_id_idx" ON "jobs_rels" USING btree ("users_id");
  CREATE INDEX "_jobs_v_parent_idx" ON "_jobs_v" USING btree ("parent_id");
  CREATE INDEX "_jobs_v_version_version_closes_at_idx" ON "_jobs_v" USING btree ("version_closes_at");
  CREATE INDEX "_jobs_v_version_version_resort_idx" ON "_jobs_v" USING btree ("version_resort");
  CREATE INDEX "_jobs_v_version_version_updated_at_idx" ON "_jobs_v" USING btree ("version_updated_at");
  CREATE INDEX "_jobs_v_version_version_created_at_idx" ON "_jobs_v" USING btree ("version_created_at");
  CREATE INDEX "_jobs_v_created_at_idx" ON "_jobs_v" USING btree ("created_at");
  CREATE INDEX "_jobs_v_updated_at_idx" ON "_jobs_v" USING btree ("updated_at");
  CREATE INDEX "_jobs_v_published_locale_idx" ON "_jobs_v" USING btree ("published_locale");
  CREATE INDEX "_jobs_v_latest_idx" ON "_jobs_v" USING btree ("latest");
  CREATE INDEX "_jobs_v_version_version_slug_idx" ON "_jobs_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_jobs_v_version_meta_version_meta_image_idx" ON "_jobs_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_jobs_v_version_version__status_idx" ON "_jobs_v_locales" USING btree ("version__status","_locale");
  CREATE UNIQUE INDEX "_jobs_v_locales_parent_id_locale_unique" ON "_jobs_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "_jobs_v_rels_order_idx" ON "_jobs_v_rels" USING btree ("order");
  CREATE INDEX "_jobs_v_rels_parent_idx" ON "_jobs_v_rels" USING btree ("parent_id");
  CREATE INDEX "_jobs_v_rels_path_idx" ON "_jobs_v_rels" USING btree ("path");
  CREATE INDEX "_jobs_v_rels_users_id_idx" ON "_jobs_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "images_filename_compound_idx" ON "images" USING btree ("filename","resort");
  CREATE INDEX "images__h_folders_idx" ON "images" USING btree ("_h_folders_id");
  CREATE INDEX "images_resort_idx" ON "images" USING btree ("resort");
  CREATE INDEX "images_updated_at_idx" ON "images" USING btree ("updated_at");
  CREATE INDEX "images_created_at_idx" ON "images" USING btree ("created_at");
  CREATE INDEX "images_filename_idx" ON "images" USING btree ("filename");
  CREATE INDEX "images_original_original_filename_idx" ON "images" USING btree ("original_filename");
  CREATE INDEX "images_variants_small_variants_small_filename_idx" ON "images" USING btree ("variants_small_filename");
  CREATE INDEX "images_variants_medium_variants_medium_filename_idx" ON "images" USING btree ("variants_medium_filename");
  CREATE INDEX "images_variants_large_variants_large_filename_idx" ON "images" USING btree ("variants_large_filename");
  CREATE INDEX "images_variants_xlarge_variants_xlarge_filename_idx" ON "images" USING btree ("variants_xlarge_filename");
  CREATE UNIQUE INDEX "images_locales_parent_id_locale_unique" ON "images_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "images_rels_order_idx" ON "images_rels" USING btree ("order");
  CREATE INDEX "images_rels_parent_idx" ON "images_rels" USING btree ("parent_id");
  CREATE INDEX "images_rels_path_idx" ON "images_rels" USING btree ("path");
  CREATE INDEX "images_rels_users_id_idx" ON "images_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "documents_filename_compound_idx" ON "documents" USING btree ("filename","resort");
  CREATE INDEX "documents__h_folders_idx" ON "documents" USING btree ("_h_folders_id");
  CREATE INDEX "documents_resort_idx" ON "documents" USING btree ("resort");
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  CREATE INDEX "documents_original_original_filename_idx" ON "documents" USING btree ("original_filename");
  CREATE UNIQUE INDEX "documents_locales_parent_id_locale_unique" ON "documents_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "documents_rels_order_idx" ON "documents_rels" USING btree ("order");
  CREATE INDEX "documents_rels_parent_idx" ON "documents_rels" USING btree ("parent_id");
  CREATE INDEX "documents_rels_path_idx" ON "documents_rels" USING btree ("path");
  CREATE INDEX "documents_rels_users_id_idx" ON "documents_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "fonts_filename_compound_idx" ON "fonts" USING btree ("filename","resort");
  CREATE INDEX "fonts_resort_idx" ON "fonts" USING btree ("resort");
  CREATE INDEX "fonts_updated_at_idx" ON "fonts" USING btree ("updated_at");
  CREATE INDEX "fonts_created_at_idx" ON "fonts" USING btree ("created_at");
  CREATE INDEX "fonts_filename_idx" ON "fonts" USING btree ("filename");
  CREATE INDEX "fonts_original_original_filename_idx" ON "fonts" USING btree ("original_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_external_id_idx" ON "users" USING btree ("external_id");
  CREATE INDEX "users_resort_idx" ON "users" USING btree ("resort");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "resort_email_idx" ON "users" USING btree ("resort","email");
  CREATE UNIQUE INDEX "resort_externalId_idx" ON "users" USING btree ("resort","external_id");
  CREATE INDEX "site_settings_languages_order_idx" ON "site_settings_languages" USING btree ("order");
  CREATE INDEX "site_settings_languages_parent_idx" ON "site_settings_languages" USING btree ("parent_id");
  CREATE INDEX "site_settings_social_order_idx" ON "site_settings_social" USING btree ("_order");
  CREATE INDEX "site_settings_social_parent_id_idx" ON "site_settings_social" USING btree ("_parent_id");
  CREATE INDEX "site_settings_seasons_seasons_winter_home_page_idx" ON "site_settings" USING btree ("seasons_winter_home_page_id");
  CREATE INDEX "site_settings_seasons_seasons_summer_home_page_idx" ON "site_settings" USING btree ("seasons_summer_home_page_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_favicon_idx" ON "site_settings" USING btree ("favicon_id");
  CREATE INDEX "site_settings_apple_touch_icon_idx" ON "site_settings" USING btree ("apple_touch_icon_id");
  CREATE INDEX "site_settings_share_image_idx" ON "site_settings" USING btree ("share_image_id");
  CREATE INDEX "site_settings_theme_theme_heading_font_file_idx" ON "site_settings" USING btree ("theme_heading_font_file_id");
  CREATE INDEX "site_settings_theme_theme_body_font_file_idx" ON "site_settings" USING btree ("theme_body_font_file_id");
  CREATE INDEX "site_settings_theme_theme_body_bold_font_file_idx" ON "site_settings" USING btree ("theme_body_bold_font_file_id");
  CREATE INDEX "site_settings_resort_idx" ON "site_settings" USING btree ("resort");
  CREATE INDEX "site_settings_updated_at_idx" ON "site_settings" USING btree ("updated_at");
  CREATE INDEX "site_settings_created_at_idx" ON "site_settings" USING btree ("created_at");
  CREATE UNIQUE INDEX "resort_idx" ON "site_settings" USING btree ("resort");
  CREATE INDEX "site_settings_rels_order_idx" ON "site_settings_rels" USING btree ("order");
  CREATE INDEX "site_settings_rels_parent_idx" ON "site_settings_rels" USING btree ("parent_id");
  CREATE INDEX "site_settings_rels_path_idx" ON "site_settings_rels" USING btree ("path");
  CREATE INDEX "site_settings_rels_users_id_idx" ON "site_settings_rels" USING btree ("users_id");
  CREATE INDEX "header_nav_items_children_order_idx" ON "header_nav_items_children" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_parent_id_idx" ON "header_nav_items_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_nav_items_children_locales_parent_id_locale_unique" ON "header_nav_items_children_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_nav_items_locales_parent_id_locale_unique" ON "header_nav_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "header_resort_idx" ON "header" USING btree ("resort");
  CREATE INDEX "header_updated_at_idx" ON "header" USING btree ("updated_at");
  CREATE INDEX "header_created_at_idx" ON "header" USING btree ("created_at");
  CREATE UNIQUE INDEX "resort_1_idx" ON "header" USING btree ("resort");
  CREATE UNIQUE INDEX "header_locales_parent_id_locale_unique" ON "header_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_news_id_idx" ON "header_rels" USING btree ("news_id");
  CREATE INDEX "header_rels_events_id_idx" ON "header_rels" USING btree ("events_id");
  CREATE INDEX "header_rels_amenities_id_idx" ON "header_rels" USING btree ("amenities_id");
  CREATE INDEX "header_rels_programs_id_idx" ON "header_rels" USING btree ("programs_id");
  CREATE INDEX "header_rels_jobs_id_idx" ON "header_rels" USING btree ("jobs_id");
  CREATE INDEX "header_rels_documents_id_idx" ON "header_rels" USING btree ("documents_id");
  CREATE INDEX "header_rels_users_id_idx" ON "header_rels" USING btree ("users_id");
  CREATE INDEX "footer_blocks_logos_logos_order_idx" ON "footer_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "footer_blocks_logos_logos_parent_id_idx" ON "footer_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_logos_logos_logo_idx" ON "footer_blocks_logos_logos" USING btree ("logo_id");
  CREATE INDEX "footer_blocks_logos_order_idx" ON "footer_blocks_logos" USING btree ("_order");
  CREATE INDEX "footer_blocks_logos_parent_id_idx" ON "footer_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_logos_path_idx" ON "footer_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "footer_blocks_logos_locales_parent_id_locale_unique" ON "footer_blocks_logos_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "footer_nav_items_children_order_idx" ON "footer_nav_items_children" USING btree ("_order");
  CREATE INDEX "footer_nav_items_children_parent_id_idx" ON "footer_nav_items_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_nav_items_children_locales_parent_id_locale_unique" ON "footer_nav_items_children_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "footer_nav_items_order_idx" ON "footer_nav_items" USING btree ("_order");
  CREATE INDEX "footer_nav_items_parent_id_idx" ON "footer_nav_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_nav_items_locales_parent_id_locale_unique" ON "footer_nav_items_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_legal_links_locales_parent_id_locale_unique" ON "footer_legal_links_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "footer_resort_idx" ON "footer" USING btree ("resort");
  CREATE INDEX "footer_updated_at_idx" ON "footer" USING btree ("updated_at");
  CREATE INDEX "footer_created_at_idx" ON "footer" USING btree ("created_at");
  CREATE UNIQUE INDEX "resort_2_idx" ON "footer" USING btree ("resort");
  CREATE UNIQUE INDEX "footer_locales_parent_id_locale_unique" ON "footer_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_news_id_idx" ON "footer_rels" USING btree ("news_id");
  CREATE INDEX "footer_rels_events_id_idx" ON "footer_rels" USING btree ("events_id");
  CREATE INDEX "footer_rels_amenities_id_idx" ON "footer_rels" USING btree ("amenities_id");
  CREATE INDEX "footer_rels_programs_id_idx" ON "footer_rels" USING btree ("programs_id");
  CREATE INDEX "footer_rels_jobs_id_idx" ON "footer_rels" USING btree ("jobs_id");
  CREATE INDEX "footer_rels_documents_id_idx" ON "footer_rels" USING btree ("documents_id");
  CREATE INDEX "footer_rels_users_id_idx" ON "footer_rels" USING btree ("users_id");
  CREATE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_resort_idx" ON "redirects" USING btree ("resort");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE UNIQUE INDEX "resort_from_idx" ON "redirects" USING btree ("resort","from");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_news_id_idx" ON "redirects_rels" USING btree ("news_id");
  CREATE INDEX "redirects_rels_events_id_idx" ON "redirects_rels" USING btree ("events_id");
  CREATE INDEX "redirects_rels_amenities_id_idx" ON "redirects_rels" USING btree ("amenities_id");
  CREATE INDEX "redirects_rels_programs_id_idx" ON "redirects_rels" USING btree ("programs_id");
  CREATE INDEX "redirects_rels_jobs_id_idx" ON "redirects_rels" USING btree ("jobs_id");
  CREATE INDEX "redirects_rels_documents_id_idx" ON "redirects_rels" USING btree ("documents_id");
  CREATE INDEX "payload_upload_sessions_status_idx" ON "payload_upload_sessions" USING btree ("status");
  CREATE INDEX "payload_upload_sessions_owner_collection_idx" ON "payload_upload_sessions" USING btree ("owner_collection");
  CREATE INDEX "payload_upload_sessions_owner_i_d_idx" ON "payload_upload_sessions" USING btree ("owner_i_d");
  CREATE INDEX "payload_upload_sessions_reserved_filename_idx" ON "payload_upload_sessions" USING btree ("reserved_filename");
  CREATE UNIQUE INDEX "payload_upload_sessions_reservation_key_idx" ON "payload_upload_sessions" USING btree ("reservation_key");
  CREATE INDEX "payload_upload_sessions_expires_at_idx" ON "payload_upload_sessions" USING btree ("expires_at");
  CREATE INDEX "payload_upload_sessions_cleanup_completed_at_idx" ON "payload_upload_sessions" USING btree ("cleanup_completed_at");
  CREATE INDEX "payload_upload_sessions_updated_at_idx" ON "payload_upload_sessions" USING btree ("updated_at");
  CREATE INDEX "payload_upload_sessions_created_at_idx" ON "payload_upload_sessions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("folders_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_news_id_idx" ON "payload_locked_documents_rels" USING btree ("news_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_amenities_id_idx" ON "payload_locked_documents_rels" USING btree ("amenities_id");
  CREATE INDEX "payload_locked_documents_rels_programs_id_idx" ON "payload_locked_documents_rels" USING btree ("programs_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_jobs_id_idx" ON "payload_locked_documents_rels" USING btree ("jobs_id");
  CREATE INDEX "payload_locked_documents_rels_images_id_idx" ON "payload_locked_documents_rels" USING btree ("images_id");
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  CREATE INDEX "payload_locked_documents_rels_fonts_id_idx" ON "payload_locked_documents_rels" USING btree ("fonts_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_site_settings_id_idx" ON "payload_locked_documents_rels" USING btree ("site_settings_id");
  CREATE INDEX "payload_locked_documents_rels_header_id_idx" ON "payload_locked_documents_rels" USING btree ("header_id");
  CREATE INDEX "payload_locked_documents_rels_footer_id_idx" ON "payload_locked_documents_rels" USING btree ("footer_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
  // A new database has no data to move: record every data move as run.
  await markCoreMigrations({ db, payload, req })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "folders" CASCADE;
  DROP TABLE "pages_blocks_page_header" CASCADE;
  DROP TABLE "pages_blocks_page_header_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_snow_metrics" CASCADE;
  DROP TABLE "pages_blocks_hero_open_metrics" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_quick_links_items" CASCADE;
  DROP TABLE "pages_blocks_quick_links_items_locales" CASCADE;
  DROP TABLE "pages_blocks_quick_links" CASCADE;
  DROP TABLE "pages_blocks_quick_links_locales" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_content_locales" CASCADE;
  DROP TABLE "pages_blocks_cards_items" CASCADE;
  DROP TABLE "pages_blocks_cards_items_locales" CASCADE;
  DROP TABLE "pages_blocks_cards" CASCADE;
  DROP TABLE "pages_blocks_stats_items" CASCADE;
  DROP TABLE "pages_blocks_stats_items_locales" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_quote_quotes" CASCADE;
  DROP TABLE "pages_blocks_quote_quotes_locales" CASCADE;
  DROP TABLE "pages_blocks_quote" CASCADE;
  DROP TABLE "pages_blocks_quote_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery_photos" CASCADE;
  DROP TABLE "pages_blocks_gallery_photos_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_gallery_locales" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_video_locales" CASCADE;
  DROP TABLE "pages_blocks_embed_allow" CASCADE;
  DROP TABLE "pages_blocks_embed" CASCADE;
  DROP TABLE "pages_blocks_embed_locales" CASCADE;
  DROP TABLE "pages_blocks_logos_logos" CASCADE;
  DROP TABLE "pages_blocks_logos" CASCADE;
  DROP TABLE "pages_blocks_logos_locales" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq_items_locales" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_contact_details" CASCADE;
  DROP TABLE "pages_blocks_contact_details_locales" CASCADE;
  DROP TABLE "pages_blocks_hotel_booking" CASCADE;
  DROP TABLE "pages_blocks_hotel_booking_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_snow_report_sections" CASCADE;
  DROP TABLE "pages_blocks_mtn_snow_report" CASCADE;
  DROP TABLE "pages_blocks_mtn_snow_report_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_hours_amenities" CASCADE;
  DROP TABLE "pages_blocks_mtn_hours" CASCADE;
  DROP TABLE "pages_blocks_mtn_trail_map" CASCADE;
  DROP TABLE "pages_blocks_mtn_trail_map_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_webcam_cameras" CASCADE;
  DROP TABLE "pages_blocks_mtn_webcam_cameras_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_webcam" CASCADE;
  DROP TABLE "pages_blocks_mtn_highlights_items" CASCADE;
  DROP TABLE "pages_blocks_mtn_highlights_items_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_highlights" CASCADE;
  DROP TABLE "pages_blocks_mtn_highlights_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_parking_status" CASCADE;
  DROP TABLE "pages_blocks_mtn_parking_status_locales" CASCADE;
  DROP TABLE "pages_blocks_news_feed" CASCADE;
  DROP TABLE "pages_blocks_news_feed_locales" CASCADE;
  DROP TABLE "pages_blocks_events_list" CASCADE;
  DROP TABLE "pages_blocks_events_list_locales" CASCADE;
  DROP TABLE "pages_blocks_amenities_directory_categories" CASCADE;
  DROP TABLE "pages_blocks_amenities_directory" CASCADE;
  DROP TABLE "pages_blocks_amenities_directory_locales" CASCADE;
  DROP TABLE "pages_blocks_pricing_table" CASCADE;
  DROP TABLE "pages_blocks_pricing_table_locales" CASCADE;
  DROP TABLE "pages_blocks_programs_list" CASCADE;
  DROP TABLE "pages_blocks_programs_list_locales" CASCADE;
  DROP TABLE "pages_blocks_jobs_list" CASCADE;
  DROP TABLE "pages_blocks_jobs_list_locales" CASCADE;
  DROP TABLE "pages_blocks_newsletter_signup" CASCADE;
  DROP TABLE "pages_blocks_newsletter_signup_locales" CASCADE;
  DROP TABLE "pages_blocks_mtn_powder_alerts_thresholds" CASCADE;
  DROP TABLE "pages_blocks_mtn_powder_alerts_countries" CASCADE;
  DROP TABLE "pages_blocks_mtn_powder_alerts" CASCADE;
  DROP TABLE "pages_blocks_mtn_powder_alerts_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_page_header" CASCADE;
  DROP TABLE "_pages_v_blocks_page_header_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_snow_metrics" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_open_metrics" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_content" CASCADE;
  DROP TABLE "_pages_v_blocks_content_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_cards_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quote_quotes" CASCADE;
  DROP TABLE "_pages_v_blocks_quote_quotes_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quote" CASCADE;
  DROP TABLE "_pages_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_photos" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_photos_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_video_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_embed_allow" CASCADE;
  DROP TABLE "_pages_v_blocks_embed" CASCADE;
  DROP TABLE "_pages_v_blocks_embed_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_logos_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logos_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_details" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_details_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hotel_booking" CASCADE;
  DROP TABLE "_pages_v_blocks_hotel_booking_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_snow_report_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_snow_report" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_snow_report_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_hours_amenities" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_hours" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_trail_map" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_trail_map_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_webcam_cameras" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_webcam_cameras_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_webcam" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_highlights_items" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_highlights_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_highlights" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_highlights_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_parking_status" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_parking_status_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_news_feed" CASCADE;
  DROP TABLE "_pages_v_blocks_news_feed_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_events_list" CASCADE;
  DROP TABLE "_pages_v_blocks_events_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_amenities_directory_categories" CASCADE;
  DROP TABLE "_pages_v_blocks_amenities_directory" CASCADE;
  DROP TABLE "_pages_v_blocks_amenities_directory_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_table" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_table_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_programs_list" CASCADE;
  DROP TABLE "_pages_v_blocks_programs_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_jobs_list" CASCADE;
  DROP TABLE "_pages_v_blocks_jobs_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter_signup" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter_signup_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_powder_alerts_thresholds" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_powder_alerts_countries" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_powder_alerts" CASCADE;
  DROP TABLE "_pages_v_blocks_mtn_powder_alerts_locales" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "news" CASCADE;
  DROP TABLE "news_locales" CASCADE;
  DROP TABLE "news_rels" CASCADE;
  DROP TABLE "_news_v" CASCADE;
  DROP TABLE "_news_v_locales" CASCADE;
  DROP TABLE "_news_v_rels" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "events_locales" CASCADE;
  DROP TABLE "events_rels" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_locales" CASCADE;
  DROP TABLE "_events_v_rels" CASCADE;
  DROP TABLE "amenities_blocks_cards_items" CASCADE;
  DROP TABLE "amenities_blocks_cards_items_locales" CASCADE;
  DROP TABLE "amenities_blocks_cards" CASCADE;
  DROP TABLE "amenities_blocks_quote_quotes" CASCADE;
  DROP TABLE "amenities_blocks_quote_quotes_locales" CASCADE;
  DROP TABLE "amenities_blocks_quote" CASCADE;
  DROP TABLE "amenities_blocks_quote_locales" CASCADE;
  DROP TABLE "amenities_blocks_gallery_photos" CASCADE;
  DROP TABLE "amenities_blocks_gallery_photos_locales" CASCADE;
  DROP TABLE "amenities_blocks_gallery" CASCADE;
  DROP TABLE "amenities_blocks_gallery_locales" CASCADE;
  DROP TABLE "amenities_blocks_video" CASCADE;
  DROP TABLE "amenities_blocks_video_locales" CASCADE;
  DROP TABLE "amenities_blocks_faq_items" CASCADE;
  DROP TABLE "amenities_blocks_faq_items_locales" CASCADE;
  DROP TABLE "amenities_blocks_faq" CASCADE;
  DROP TABLE "amenities_blocks_faq_locales" CASCADE;
  DROP TABLE "amenities_blocks_programs_list" CASCADE;
  DROP TABLE "amenities_blocks_programs_list_locales" CASCADE;
  DROP TABLE "amenities" CASCADE;
  DROP TABLE "amenities_locales" CASCADE;
  DROP TABLE "amenities_rels" CASCADE;
  DROP TABLE "_amenities_v_blocks_cards_items" CASCADE;
  DROP TABLE "_amenities_v_blocks_cards_items_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_cards" CASCADE;
  DROP TABLE "_amenities_v_blocks_quote_quotes" CASCADE;
  DROP TABLE "_amenities_v_blocks_quote_quotes_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_quote" CASCADE;
  DROP TABLE "_amenities_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_gallery_photos" CASCADE;
  DROP TABLE "_amenities_v_blocks_gallery_photos_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_gallery" CASCADE;
  DROP TABLE "_amenities_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_video" CASCADE;
  DROP TABLE "_amenities_v_blocks_video_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_faq_items" CASCADE;
  DROP TABLE "_amenities_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_faq" CASCADE;
  DROP TABLE "_amenities_v_blocks_faq_locales" CASCADE;
  DROP TABLE "_amenities_v_blocks_programs_list" CASCADE;
  DROP TABLE "_amenities_v_blocks_programs_list_locales" CASCADE;
  DROP TABLE "_amenities_v" CASCADE;
  DROP TABLE "_amenities_v_locales" CASCADE;
  DROP TABLE "_amenities_v_rels" CASCADE;
  DROP TABLE "programs_levels" CASCADE;
  DROP TABLE "programs_sports" CASCADE;
  DROP TABLE "programs_prices" CASCADE;
  DROP TABLE "programs_prices_locales" CASCADE;
  DROP TABLE "programs_blocks_cards_items" CASCADE;
  DROP TABLE "programs_blocks_cards_items_locales" CASCADE;
  DROP TABLE "programs_blocks_cards" CASCADE;
  DROP TABLE "programs_blocks_quote_quotes" CASCADE;
  DROP TABLE "programs_blocks_quote_quotes_locales" CASCADE;
  DROP TABLE "programs_blocks_quote" CASCADE;
  DROP TABLE "programs_blocks_quote_locales" CASCADE;
  DROP TABLE "programs_blocks_gallery_photos" CASCADE;
  DROP TABLE "programs_blocks_gallery_photos_locales" CASCADE;
  DROP TABLE "programs_blocks_gallery" CASCADE;
  DROP TABLE "programs_blocks_gallery_locales" CASCADE;
  DROP TABLE "programs_blocks_video" CASCADE;
  DROP TABLE "programs_blocks_video_locales" CASCADE;
  DROP TABLE "programs_blocks_faq_items" CASCADE;
  DROP TABLE "programs_blocks_faq_items_locales" CASCADE;
  DROP TABLE "programs_blocks_faq" CASCADE;
  DROP TABLE "programs_blocks_faq_locales" CASCADE;
  DROP TABLE "programs_blocks_programs_list" CASCADE;
  DROP TABLE "programs_blocks_programs_list_locales" CASCADE;
  DROP TABLE "programs" CASCADE;
  DROP TABLE "programs_locales" CASCADE;
  DROP TABLE "programs_rels" CASCADE;
  DROP TABLE "_programs_v_version_levels" CASCADE;
  DROP TABLE "_programs_v_version_sports" CASCADE;
  DROP TABLE "_programs_v_version_prices" CASCADE;
  DROP TABLE "_programs_v_version_prices_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_cards_items" CASCADE;
  DROP TABLE "_programs_v_blocks_cards_items_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_cards" CASCADE;
  DROP TABLE "_programs_v_blocks_quote_quotes" CASCADE;
  DROP TABLE "_programs_v_blocks_quote_quotes_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_quote" CASCADE;
  DROP TABLE "_programs_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_gallery_photos" CASCADE;
  DROP TABLE "_programs_v_blocks_gallery_photos_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_gallery" CASCADE;
  DROP TABLE "_programs_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_video" CASCADE;
  DROP TABLE "_programs_v_blocks_video_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_faq_items" CASCADE;
  DROP TABLE "_programs_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_faq" CASCADE;
  DROP TABLE "_programs_v_blocks_faq_locales" CASCADE;
  DROP TABLE "_programs_v_blocks_programs_list" CASCADE;
  DROP TABLE "_programs_v_blocks_programs_list_locales" CASCADE;
  DROP TABLE "_programs_v" CASCADE;
  DROP TABLE "_programs_v_locales" CASCADE;
  DROP TABLE "_programs_v_rels" CASCADE;
  DROP TABLE "products_prices" CASCADE;
  DROP TABLE "products_prices_locales" CASCADE;
  DROP TABLE "products_features" CASCADE;
  DROP TABLE "products_features_locales" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_locales" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "_products_v_version_prices" CASCADE;
  DROP TABLE "_products_v_version_prices_locales" CASCADE;
  DROP TABLE "_products_v_version_features" CASCADE;
  DROP TABLE "_products_v_version_features_locales" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "_products_v_locales" CASCADE;
  DROP TABLE "_products_v_rels" CASCADE;
  DROP TABLE "jobs" CASCADE;
  DROP TABLE "jobs_locales" CASCADE;
  DROP TABLE "jobs_rels" CASCADE;
  DROP TABLE "_jobs_v" CASCADE;
  DROP TABLE "_jobs_v_locales" CASCADE;
  DROP TABLE "_jobs_v_rels" CASCADE;
  DROP TABLE "images" CASCADE;
  DROP TABLE "images_locales" CASCADE;
  DROP TABLE "images_rels" CASCADE;
  DROP TABLE "documents" CASCADE;
  DROP TABLE "documents_locales" CASCADE;
  DROP TABLE "documents_rels" CASCADE;
  DROP TABLE "fonts" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "site_settings_languages" CASCADE;
  DROP TABLE "site_settings_social" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_rels" CASCADE;
  DROP TABLE "header_nav_items_children" CASCADE;
  DROP TABLE "header_nav_items_children_locales" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header_nav_items_locales" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_locales" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_blocks_logos_logos" CASCADE;
  DROP TABLE "footer_blocks_logos" CASCADE;
  DROP TABLE "footer_blocks_logos_locales" CASCADE;
  DROP TABLE "footer_nav_items_children" CASCADE;
  DROP TABLE "footer_nav_items_children_locales" CASCADE;
  DROP TABLE "footer_nav_items" CASCADE;
  DROP TABLE "footer_nav_items_locales" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer_legal_links_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_upload_sessions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "mtncms_migrations" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_page_header_tone";
  DROP TYPE "public"."enum_pages_blocks_hero_snow_metrics";
  DROP TYPE "public"."enum_pages_blocks_hero_open_metrics";
  DROP TYPE "public"."enum_pages_blocks_hero_button_type";
  DROP TYPE "public"."enum_pages_blocks_hero_season";
  DROP TYPE "public"."enum_pages_blocks_hero_card_tone";
  DROP TYPE "public"."enum_pages_blocks_hero_conditions_link_type";
  DROP TYPE "public"."enum_pages_blocks_hero_webcams_link_type";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_color";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_type";
  DROP TYPE "public"."enum_pages_blocks_quick_links_tone";
  DROP TYPE "public"."enum_pages_blocks_quick_links_colors";
  DROP TYPE "public"."enum_pages_blocks_content_tone";
  DROP TYPE "public"."enum_pages_blocks_cards_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_cards_items_card_tone";
  DROP TYPE "public"."enum_pages_blocks_cards_tone";
  DROP TYPE "public"."enum_pages_blocks_stats_items_color";
  DROP TYPE "public"."enum_pages_blocks_stats_tone";
  DROP TYPE "public"."enum_pages_blocks_stats_colors";
  DROP TYPE "public"."enum_pages_blocks_quote_tone";
  DROP TYPE "public"."enum_pages_blocks_quote_colors";
  DROP TYPE "public"."enum_pages_blocks_gallery_photos_button_type";
  DROP TYPE "public"."enum_pages_blocks_gallery_tone";
  DROP TYPE "public"."enum_pages_blocks_video_shape";
  DROP TYPE "public"."enum_pages_blocks_video_tone";
  DROP TYPE "public"."enum_pages_blocks_embed_allow";
  DROP TYPE "public"."enum_pages_blocks_embed_shape";
  DROP TYPE "public"."enum_pages_blocks_embed_tone";
  DROP TYPE "public"."enum_pages_blocks_logos_size";
  DROP TYPE "public"."enum_pages_blocks_logos_tone";
  DROP TYPE "public"."enum_pages_blocks_faq_tone";
  DROP TYPE "public"."enum_pages_blocks_contact_details_tone";
  DROP TYPE "public"."enum_pages_blocks_hotel_booking_image_height";
  DROP TYPE "public"."enum_pages_blocks_hotel_booking_tone";
  DROP TYPE "public"."enum_pages_blocks_hotel_booking_card_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_sections";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_season";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_webcams_link_type";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_lifts_link_type";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_runs_link_type";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_trails_link_type";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_parks_link_type";
  DROP TYPE "public"."enum_pages_blocks_mtn_snow_report_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_hours_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_trail_map_kind";
  DROP TYPE "public"."enum_pages_blocks_mtn_trail_map_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_webcam_cameras_kind";
  DROP TYPE "public"."enum_pages_blocks_mtn_webcam_cameras_elevation_unit";
  DROP TYPE "public"."enum_pages_blocks_mtn_webcam_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_highlights_items_card_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_highlights_kind";
  DROP TYPE "public"."enum_pages_blocks_mtn_highlights_card_layout";
  DROP TYPE "public"."enum_pages_blocks_mtn_highlights_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_parking_status_tone";
  DROP TYPE "public"."enum_pages_blocks_news_feed_tone";
  DROP TYPE "public"."enum_pages_blocks_events_list_category";
  DROP TYPE "public"."enum_pages_blocks_events_list_tone";
  DROP TYPE "public"."enum_pages_blocks_amenities_directory_categories";
  DROP TYPE "public"."enum_pages_blocks_amenities_directory_tone";
  DROP TYPE "public"."enum_pages_blocks_pricing_table_category";
  DROP TYPE "public"."enum_pages_blocks_pricing_table_card_tone";
  DROP TYPE "public"."enum_pages_blocks_pricing_table_tone";
  DROP TYPE "public"."enum_pages_blocks_programs_list_category";
  DROP TYPE "public"."enum_pages_blocks_programs_list_audience";
  DROP TYPE "public"."enum_pages_blocks_programs_list_sport";
  DROP TYPE "public"."enum_pages_blocks_programs_list_season";
  DROP TYPE "public"."enum_pages_blocks_programs_list_card_tone";
  DROP TYPE "public"."enum_pages_blocks_programs_list_tone";
  DROP TYPE "public"."enum_pages_blocks_jobs_list_tone";
  DROP TYPE "public"."enum_pages_blocks_newsletter_signup_image_height";
  DROP TYPE "public"."enum_pages_blocks_newsletter_signup_tone";
  DROP TYPE "public"."enum_pages_blocks_newsletter_signup_card_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_powder_alerts_thresholds";
  DROP TYPE "public"."enum_pages_blocks_mtn_powder_alerts_countries";
  DROP TYPE "public"."enum_pages_blocks_mtn_powder_alerts_image_height";
  DROP TYPE "public"."enum_pages_blocks_mtn_powder_alerts_tone";
  DROP TYPE "public"."enum_pages_blocks_mtn_powder_alerts_card_tone";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_page_header_tone";
  DROP TYPE "public"."enum__pages_v_blocks_hero_snow_metrics";
  DROP TYPE "public"."enum__pages_v_blocks_hero_open_metrics";
  DROP TYPE "public"."enum__pages_v_blocks_hero_button_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_season";
  DROP TYPE "public"."enum__pages_v_blocks_hero_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_hero_conditions_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_webcams_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_color";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_type";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_tone";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_colors";
  DROP TYPE "public"."enum__pages_v_blocks_content_tone";
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_cards_tone";
  DROP TYPE "public"."enum__pages_v_blocks_stats_items_color";
  DROP TYPE "public"."enum__pages_v_blocks_stats_tone";
  DROP TYPE "public"."enum__pages_v_blocks_stats_colors";
  DROP TYPE "public"."enum__pages_v_blocks_quote_tone";
  DROP TYPE "public"."enum__pages_v_blocks_quote_colors";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_photos_button_type";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_tone";
  DROP TYPE "public"."enum__pages_v_blocks_video_shape";
  DROP TYPE "public"."enum__pages_v_blocks_video_tone";
  DROP TYPE "public"."enum__pages_v_blocks_embed_allow";
  DROP TYPE "public"."enum__pages_v_blocks_embed_shape";
  DROP TYPE "public"."enum__pages_v_blocks_embed_tone";
  DROP TYPE "public"."enum__pages_v_blocks_logos_size";
  DROP TYPE "public"."enum__pages_v_blocks_logos_tone";
  DROP TYPE "public"."enum__pages_v_blocks_faq_tone";
  DROP TYPE "public"."enum__pages_v_blocks_contact_details_tone";
  DROP TYPE "public"."enum__pages_v_blocks_hotel_booking_image_height";
  DROP TYPE "public"."enum__pages_v_blocks_hotel_booking_tone";
  DROP TYPE "public"."enum__pages_v_blocks_hotel_booking_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_sections";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_season";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_webcams_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_lifts_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_runs_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_trails_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_parks_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_snow_report_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_hours_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_trail_map_kind";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_trail_map_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_webcam_cameras_kind";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_webcam_cameras_elevation_unit";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_webcam_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_highlights_items_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_highlights_kind";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_highlights_card_layout";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_highlights_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_parking_status_tone";
  DROP TYPE "public"."enum__pages_v_blocks_news_feed_tone";
  DROP TYPE "public"."enum__pages_v_blocks_events_list_category";
  DROP TYPE "public"."enum__pages_v_blocks_events_list_tone";
  DROP TYPE "public"."enum__pages_v_blocks_amenities_directory_categories";
  DROP TYPE "public"."enum__pages_v_blocks_amenities_directory_tone";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_table_category";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_table_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_table_tone";
  DROP TYPE "public"."enum__pages_v_blocks_programs_list_category";
  DROP TYPE "public"."enum__pages_v_blocks_programs_list_audience";
  DROP TYPE "public"."enum__pages_v_blocks_programs_list_sport";
  DROP TYPE "public"."enum__pages_v_blocks_programs_list_season";
  DROP TYPE "public"."enum__pages_v_blocks_programs_list_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_programs_list_tone";
  DROP TYPE "public"."enum__pages_v_blocks_jobs_list_tone";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_signup_image_height";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_signup_tone";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_signup_card_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_thresholds";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_countries";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_image_height";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_tone";
  DROP TYPE "public"."enum__pages_v_blocks_mtn_powder_alerts_card_tone";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_news_status";
  DROP TYPE "public"."enum__news_v_published_locale";
  DROP TYPE "public"."enum__news_v_version_status";
  DROP TYPE "public"."enum_events_category";
  DROP TYPE "public"."enum_events_link_type";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_category";
  DROP TYPE "public"."enum__events_v_version_link_type";
  DROP TYPE "public"."enum__events_v_published_locale";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum_amenities_blocks_cards_items_link_type";
  DROP TYPE "public"."enum_amenities_blocks_cards_items_card_tone";
  DROP TYPE "public"."enum_amenities_blocks_cards_tone";
  DROP TYPE "public"."enum_amenities_blocks_quote_tone";
  DROP TYPE "public"."enum_amenities_blocks_quote_colors";
  DROP TYPE "public"."enum_amenities_blocks_gallery_photos_button_type";
  DROP TYPE "public"."enum_amenities_blocks_gallery_tone";
  DROP TYPE "public"."enum_amenities_blocks_video_shape";
  DROP TYPE "public"."enum_amenities_blocks_video_tone";
  DROP TYPE "public"."enum_amenities_blocks_faq_tone";
  DROP TYPE "public"."enum_amenities_blocks_programs_list_category";
  DROP TYPE "public"."enum_amenities_blocks_programs_list_audience";
  DROP TYPE "public"."enum_amenities_blocks_programs_list_sport";
  DROP TYPE "public"."enum_amenities_blocks_programs_list_season";
  DROP TYPE "public"."enum_amenities_blocks_programs_list_card_tone";
  DROP TYPE "public"."enum_amenities_blocks_programs_list_tone";
  DROP TYPE "public"."enum_amenities_link_type";
  DROP TYPE "public"."enum_amenities_booking_engine";
  DROP TYPE "public"."enum_amenities_status";
  DROP TYPE "public"."enum__amenities_v_blocks_cards_items_link_type";
  DROP TYPE "public"."enum__amenities_v_blocks_cards_items_card_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_cards_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_quote_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_quote_colors";
  DROP TYPE "public"."enum__amenities_v_blocks_gallery_photos_button_type";
  DROP TYPE "public"."enum__amenities_v_blocks_gallery_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_video_shape";
  DROP TYPE "public"."enum__amenities_v_blocks_video_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_faq_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_programs_list_category";
  DROP TYPE "public"."enum__amenities_v_blocks_programs_list_audience";
  DROP TYPE "public"."enum__amenities_v_blocks_programs_list_sport";
  DROP TYPE "public"."enum__amenities_v_blocks_programs_list_season";
  DROP TYPE "public"."enum__amenities_v_blocks_programs_list_card_tone";
  DROP TYPE "public"."enum__amenities_v_blocks_programs_list_tone";
  DROP TYPE "public"."enum__amenities_v_version_link_type";
  DROP TYPE "public"."enum__amenities_v_version_booking_engine";
  DROP TYPE "public"."enum__amenities_v_published_locale";
  DROP TYPE "public"."enum__amenities_v_version_status";
  DROP TYPE "public"."enum_programs_levels";
  DROP TYPE "public"."enum_programs_sports";
  DROP TYPE "public"."enum_programs_blocks_cards_items_link_type";
  DROP TYPE "public"."enum_programs_blocks_cards_items_card_tone";
  DROP TYPE "public"."enum_programs_blocks_cards_tone";
  DROP TYPE "public"."enum_programs_blocks_quote_tone";
  DROP TYPE "public"."enum_programs_blocks_quote_colors";
  DROP TYPE "public"."enum_programs_blocks_gallery_photos_button_type";
  DROP TYPE "public"."enum_programs_blocks_gallery_tone";
  DROP TYPE "public"."enum_programs_blocks_video_shape";
  DROP TYPE "public"."enum_programs_blocks_video_tone";
  DROP TYPE "public"."enum_programs_blocks_faq_tone";
  DROP TYPE "public"."enum_programs_blocks_programs_list_category";
  DROP TYPE "public"."enum_programs_blocks_programs_list_audience";
  DROP TYPE "public"."enum_programs_blocks_programs_list_sport";
  DROP TYPE "public"."enum_programs_blocks_programs_list_season";
  DROP TYPE "public"."enum_programs_blocks_programs_list_card_tone";
  DROP TYPE "public"."enum_programs_blocks_programs_list_tone";
  DROP TYPE "public"."enum_programs_category";
  DROP TYPE "public"."enum_programs_season";
  DROP TYPE "public"."enum_programs_price_unit";
  DROP TYPE "public"."enum_programs_book_link_type";
  DROP TYPE "public"."enum_programs_status";
  DROP TYPE "public"."enum__programs_v_version_levels";
  DROP TYPE "public"."enum__programs_v_version_sports";
  DROP TYPE "public"."enum__programs_v_blocks_cards_items_link_type";
  DROP TYPE "public"."enum__programs_v_blocks_cards_items_card_tone";
  DROP TYPE "public"."enum__programs_v_blocks_cards_tone";
  DROP TYPE "public"."enum__programs_v_blocks_quote_tone";
  DROP TYPE "public"."enum__programs_v_blocks_quote_colors";
  DROP TYPE "public"."enum__programs_v_blocks_gallery_photos_button_type";
  DROP TYPE "public"."enum__programs_v_blocks_gallery_tone";
  DROP TYPE "public"."enum__programs_v_blocks_video_shape";
  DROP TYPE "public"."enum__programs_v_blocks_video_tone";
  DROP TYPE "public"."enum__programs_v_blocks_faq_tone";
  DROP TYPE "public"."enum__programs_v_blocks_programs_list_category";
  DROP TYPE "public"."enum__programs_v_blocks_programs_list_audience";
  DROP TYPE "public"."enum__programs_v_blocks_programs_list_sport";
  DROP TYPE "public"."enum__programs_v_blocks_programs_list_season";
  DROP TYPE "public"."enum__programs_v_blocks_programs_list_card_tone";
  DROP TYPE "public"."enum__programs_v_blocks_programs_list_tone";
  DROP TYPE "public"."enum__programs_v_version_category";
  DROP TYPE "public"."enum__programs_v_version_season";
  DROP TYPE "public"."enum__programs_v_version_price_unit";
  DROP TYPE "public"."enum__programs_v_version_book_link_type";
  DROP TYPE "public"."enum__programs_v_published_locale";
  DROP TYPE "public"."enum__programs_v_version_status";
  DROP TYPE "public"."enum_products_category";
  DROP TYPE "public"."enum_products_price_unit";
  DROP TYPE "public"."enum_products_link_type";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum__products_v_version_category";
  DROP TYPE "public"."enum__products_v_version_price_unit";
  DROP TYPE "public"."enum__products_v_version_link_type";
  DROP TYPE "public"."enum__products_v_published_locale";
  DROP TYPE "public"."enum__products_v_version_status";
  DROP TYPE "public"."enum_jobs_employment_type";
  DROP TYPE "public"."enum_jobs_status";
  DROP TYPE "public"."enum__jobs_v_version_employment_type";
  DROP TYPE "public"."enum__jobs_v_published_locale";
  DROP TYPE "public"."enum__jobs_v_version_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_site_settings_languages";
  DROP TYPE "public"."enum_site_settings_social_platform";
  DROP TYPE "public"."enum_site_settings_currency";
  DROP TYPE "public"."enum_site_settings_seasons_mode";
  DROP TYPE "public"."enum_site_settings_theme_color_style";
  DROP TYPE "public"."enum_site_settings_theme_dark_mode";
  DROP TYPE "public"."enum_site_settings_theme_heading_font";
  DROP TYPE "public"."enum_site_settings_theme_body_font";
  DROP TYPE "public"."enum_header_nav_items_children_show_in";
  DROP TYPE "public"."enum_header_nav_items_children_type";
  DROP TYPE "public"."enum_header_nav_items_show_in";
  DROP TYPE "public"."enum_header_nav_items_type";
  DROP TYPE "public"."enum_header_cta_type";
  DROP TYPE "public"."enum_header_alert_style";
  DROP TYPE "public"."enum_header_alert_link_type";
  DROP TYPE "public"."enum_header_status_bar_link_type";
  DROP TYPE "public"."enum_header_status_bar_hours_link_type";
  DROP TYPE "public"."enum_footer_blocks_logos_size";
  DROP TYPE "public"."enum_footer_blocks_logos_tone";
  DROP TYPE "public"."enum_footer_nav_items_children_type";
  DROP TYPE "public"."enum_footer_nav_items_type";
  DROP TYPE "public"."enum_footer_legal_links_type";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_payload_upload_sessions_status";
  DROP TYPE "public"."enum_payload_upload_sessions_operation";
  DROP TYPE "public"."enum_payload_upload_sessions_cancel_reason";`)
}
