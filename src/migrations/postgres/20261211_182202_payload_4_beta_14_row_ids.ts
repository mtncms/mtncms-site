import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { migrateSQLRowIDs } from '@payloadcms/db-postgres/migration-utils'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await migrateSQLRowIDs({ db, plan: {
    "createStatements": [
      "CREATE TABLE \"__payload_rows_1\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"tone\" \"enum_pages_blocks_page_header_tone\" DEFAULT 'header',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_3\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"button_type\" \"enum_pages_blocks_hero_button_type\" DEFAULT 'reference',\n\t\"button_url\" varchar,\n\t\"image_id\" integer,\n\t\"show_conditions\" boolean,\n\t\"season\" \"enum_pages_blocks_hero_season\" DEFAULT 'auto',\n\t\"card_tone\" \"enum_pages_blocks_hero_card_tone\" DEFAULT 'accent',\n\t\"conditions_link_type\" \"enum_pages_blocks_hero_conditions_link_type\" DEFAULT 'custom',\n\t\"conditions_link_url\" varchar,\n\t\"webcams_link_type\" \"enum_pages_blocks_hero_webcams_link_type\" DEFAULT 'custom',\n\t\"webcams_link_url\" varchar,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_5\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_quick_links_tone\" DEFAULT 'default',\n\t\"colors\" \"enum_pages_blocks_quick_links_colors\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_7\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"icon\" \"enum_pages_blocks_quick_links_items_icon\",\n\t\"color\" \"enum_pages_blocks_quick_links_items_color\" DEFAULT 'auto',\n\t\"type\" \"enum_pages_blocks_quick_links_items_type\" DEFAULT 'reference',\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_9\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_content_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_11\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_cards_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_13\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"link_type\" \"enum_pages_blocks_cards_items_link_type\" DEFAULT 'reference',\n\t\"link_url\" varchar,\n\t\"card_tone\" \"enum_pages_blocks_cards_items_card_tone\" DEFAULT 'none',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_15\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_stats_tone\" DEFAULT 'default',\n\t\"colors\" \"enum_pages_blocks_stats_colors\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_17\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"value\" varchar,\n\t\"color\" \"enum_pages_blocks_stats_items_color\" DEFAULT 'auto',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_19\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_quote_tone\" DEFAULT 'default',\n\t\"colors\" \"enum_pages_blocks_quote_colors\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_21\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar,\n\t\"icon_id\" integer,\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_23\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"full_screen\" boolean DEFAULT true,\n\t\"tone\" \"enum_pages_blocks_gallery_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_25\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"button_type\" \"enum_pages_blocks_gallery_photos_button_type\" DEFAULT 'custom',\n\t\"button_url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_27\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"shape\" \"enum_pages_blocks_video_shape\" DEFAULT 'auto',\n\t\"poster_id\" integer,\n\t\"tone\" \"enum_pages_blocks_video_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_29\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"shape\" \"enum_pages_blocks_embed_shape\" DEFAULT 'height',\n\t\"height\" numeric DEFAULT 600,\n\t\"tone\" \"enum_pages_blocks_embed_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_31\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"size\" \"enum_pages_blocks_logos_size\" DEFAULT 'medium',\n\t\"tone\" \"enum_pages_blocks_logos_tone\" DEFAULT 'primary',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_33\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar,\n\t\"logo_id\" integer,\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_35\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_faq_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_37\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_39\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"show_directions\" boolean DEFAULT true,\n\t\"show_map\" boolean DEFAULT true,\n\t\"map_link\" varchar,\n\t\"tone\" \"enum_pages_blocks_contact_details_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_41\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"image_height\" \"enum_pages_blocks_hotel_booking_image_height\" DEFAULT 'short',\n\t\"amenity_id\" integer,\n\t\"tone\" \"enum_pages_blocks_hotel_booking_tone\" DEFAULT 'default',\n\t\"card_tone\" \"enum_pages_blocks_hotel_booking_card_tone\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_43\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"season\" \"enum_pages_blocks_mtn_snow_report_season\" DEFAULT 'auto',\n\t\"snow_figures_snow_overnight\" boolean DEFAULT true,\n\t\"snow_figures_snow24h\" boolean DEFAULT true,\n\t\"snow_figures_snow48h\" boolean DEFAULT true,\n\t\"snow_figures_snow7d\" boolean DEFAULT true,\n\t\"snow_figures_snow_season\" boolean DEFAULT true,\n\t\"snow_figures_base_depth\" boolean DEFAULT true,\n\t\"show_timestamps\" boolean DEFAULT true,\n\t\"show_gauges\" boolean DEFAULT true,\n\t\"webcams_link_type\" \"enum_pages_blocks_mtn_snow_report_webcams_link_type\" DEFAULT 'custom',\n\t\"webcams_link_url\" varchar,\n\t\"lifts_link_type\" \"enum_pages_blocks_mtn_snow_report_lifts_link_type\" DEFAULT 'reference',\n\t\"lifts_link_url\" varchar,\n\t\"runs_link_type\" \"enum_pages_blocks_mtn_snow_report_runs_link_type\" DEFAULT 'reference',\n\t\"runs_link_url\" varchar,\n\t\"trails_link_type\" \"enum_pages_blocks_mtn_snow_report_trails_link_type\" DEFAULT 'reference',\n\t\"trails_link_url\" varchar,\n\t\"parks_link_type\" \"enum_pages_blocks_mtn_snow_report_parks_link_type\" DEFAULT 'reference',\n\t\"parks_link_url\" varchar,\n\t\"tone\" \"enum_pages_blocks_mtn_snow_report_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_45\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"show_regular_hours\" boolean DEFAULT true,\n\t\"show_calendar\" boolean DEFAULT true,\n\t\"show_calendar_events\" boolean DEFAULT true,\n\t\"show_amenity_hours\" boolean DEFAULT false,\n\t\"tone\" \"enum_pages_blocks_mtn_hours_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_47\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"amenity\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_49\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"kind\" \"enum_pages_blocks_mtn_trail_map_kind\" DEFAULT 'source',\n\t\"trail_map\" varchar,\n\t\"image_id\" integer,\n\t\"download_id\" integer,\n\t\"height\" numeric DEFAULT 640,\n\t\"tone\" \"enum_pages_blocks_mtn_trail_map_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_51\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"all_webcams\" boolean DEFAULT true,\n\t\"daylight\" boolean DEFAULT false,\n\t\"tone\" \"enum_pages_blocks_mtn_webcam_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_53\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"kind\" \"enum_pages_blocks_mtn_webcam_cameras_kind\" DEFAULT 'source',\n\t\"webcam\" varchar,\n\t\"image_url\" varchar,\n\t\"elevation\" numeric,\n\t\"elevation_unit\" \"enum_pages_blocks_mtn_webcam_cameras_elevation_unit\" DEFAULT 'm',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_55\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"kind\" \"enum_pages_blocks_mtn_highlights_kind\",\n\t\"show_area\" boolean DEFAULT true,\n\t\"show_features\" boolean DEFAULT true,\n\t\"card_layout\" \"enum_pages_blocks_mtn_highlights_card_layout\" DEFAULT 'auto',\n\t\"tone\" \"enum_pages_blocks_mtn_highlights_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_57\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"entity\" varchar,\n\t\"image_id\" integer,\n\t\"card_tone\" \"enum_pages_blocks_mtn_highlights_items_card_tone\" DEFAULT 'none',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_59\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_mtn_parking_status_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_61\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"limit\" numeric DEFAULT 3,\n\t\"tone\" \"enum_pages_blocks_news_feed_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_63\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"limit\" numeric DEFAULT 5,\n\t\"tone\" \"enum_pages_blocks_events_list_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_65\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_amenities_directory_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_67\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"category\" \"enum_pages_blocks_pricing_table_category\",\n\t\"card_tone\" \"enum_pages_blocks_pricing_table_card_tone\" DEFAULT 'none',\n\t\"tone\" \"enum_pages_blocks_pricing_table_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_69\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"category\" \"enum_pages_blocks_programs_list_category\",\n\t\"audience\" \"enum_pages_blocks_programs_list_audience\",\n\t\"sport\" \"enum_pages_blocks_programs_list_sport\",\n\t\"season\" \"enum_pages_blocks_programs_list_season\",\n\t\"card_tone\" \"enum_pages_blocks_programs_list_card_tone\" DEFAULT 'none',\n\t\"tone\" \"enum_pages_blocks_programs_list_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_71\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_pages_blocks_jobs_list_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_73\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"image_height\" \"enum_pages_blocks_newsletter_signup_image_height\" DEFAULT 'short',\n\t\"action_url\" varchar,\n\t\"email_field_name\" varchar DEFAULT 'EMAIL',\n\t\"tone\" \"enum_pages_blocks_newsletter_signup_tone\" DEFAULT 'default',\n\t\"card_tone\" \"enum_pages_blocks_newsletter_signup_card_tone\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_75\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"image_height\" \"enum_pages_blocks_mtn_powder_alerts_image_height\" DEFAULT 'short',\n\t\"tone\" \"enum_pages_blocks_mtn_powder_alerts_tone\" DEFAULT 'default',\n\t\"card_tone\" \"enum_pages_blocks_mtn_powder_alerts_card_tone\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_77\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"date\" timestamp(3) with time zone,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_79\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_amenities_blocks_cards_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_81\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"link_type\" \"enum_amenities_blocks_cards_items_link_type\" DEFAULT 'reference',\n\t\"link_url\" varchar,\n\t\"card_tone\" \"enum_amenities_blocks_cards_items_card_tone\" DEFAULT 'none',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_83\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_amenities_blocks_quote_tone\" DEFAULT 'default',\n\t\"colors\" \"enum_amenities_blocks_quote_colors\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_85\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar,\n\t\"icon_id\" integer,\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_87\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"full_screen\" boolean DEFAULT true,\n\t\"tone\" \"enum_amenities_blocks_gallery_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_89\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"button_type\" \"enum_amenities_blocks_gallery_photos_button_type\" DEFAULT 'custom',\n\t\"button_url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_91\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"shape\" \"enum_amenities_blocks_video_shape\" DEFAULT 'auto',\n\t\"poster_id\" integer,\n\t\"tone\" \"enum_amenities_blocks_video_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_93\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_amenities_blocks_faq_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_95\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_97\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"category\" \"enum_amenities_blocks_programs_list_category\",\n\t\"audience\" \"enum_amenities_blocks_programs_list_audience\",\n\t\"sport\" \"enum_amenities_blocks_programs_list_sport\",\n\t\"season\" \"enum_amenities_blocks_programs_list_season\",\n\t\"card_tone\" \"enum_amenities_blocks_programs_list_card_tone\" DEFAULT 'none',\n\t\"tone\" \"enum_amenities_blocks_programs_list_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_99\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"amount\" numeric,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_101\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_programs_blocks_cards_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_103\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"link_type\" \"enum_programs_blocks_cards_items_link_type\" DEFAULT 'reference',\n\t\"link_url\" varchar,\n\t\"card_tone\" \"enum_programs_blocks_cards_items_card_tone\" DEFAULT 'none',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_105\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_programs_blocks_quote_tone\" DEFAULT 'default',\n\t\"colors\" \"enum_programs_blocks_quote_colors\" DEFAULT 'auto',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_107\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar,\n\t\"icon_id\" integer,\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_109\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"full_screen\" boolean DEFAULT true,\n\t\"tone\" \"enum_programs_blocks_gallery_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_111\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"image_id\" integer,\n\t\"button_type\" \"enum_programs_blocks_gallery_photos_button_type\" DEFAULT 'custom',\n\t\"button_url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_113\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"shape\" \"enum_programs_blocks_video_shape\" DEFAULT 'auto',\n\t\"poster_id\" integer,\n\t\"tone\" \"enum_programs_blocks_video_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_115\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"tone\" \"enum_programs_blocks_faq_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_117\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_119\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"category\" \"enum_programs_blocks_programs_list_category\",\n\t\"audience\" \"enum_programs_blocks_programs_list_audience\",\n\t\"sport\" \"enum_programs_blocks_programs_list_sport\",\n\t\"season\" \"enum_programs_blocks_programs_list_season\",\n\t\"card_tone\" \"enum_programs_blocks_programs_list_card_tone\" DEFAULT 'none',\n\t\"tone\" \"enum_programs_blocks_programs_list_tone\" DEFAULT 'default',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_121\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"amount\" numeric,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_123\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_125\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"created_at\" timestamp(3) with time zone,\n\t\"expires_at\" timestamp(3) with time zone NOT NULL,\n\t\"refresh_count\" numeric,\n\t\"refreshed_at\" timestamp(3) with time zone,\n\t\"label\" varchar,\n\t\"type\" varchar,\n\t\"metadata\" jsonb,\n\t\"_uuid\" varchar NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_127\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"platform\" \"enum_site_settings_social_platform\" NOT NULL,\n\t\"url\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_129\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"show_in\" \"enum_header_nav_items_show_in\" DEFAULT 'always',\n\t\"type\" \"enum_header_nav_items_type\" DEFAULT 'reference',\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_131\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"show_in\" \"enum_header_nav_items_children_show_in\" DEFAULT 'always',\n\t\"type\" \"enum_header_nav_items_children_type\" DEFAULT 'reference',\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_133\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"size\" \"enum_footer_blocks_logos_size\" DEFAULT 'medium' NOT NULL,\n\t\"tone\" \"enum_footer_blocks_logos_tone\" DEFAULT 'primary',\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_135\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"logo_id\" integer NOT NULL,\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_137\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"type\" \"enum_footer_nav_items_type\" DEFAULT 'menu',\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_139\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"type\" \"enum_footer_nav_items_children_type\" DEFAULT 'reference',\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_141\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"type\" \"enum_footer_legal_links_type\" DEFAULT 'reference',\n\t\"url\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_143\" (\n\t\"heading\" varchar,\n\t\"subheading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_145\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_hero_snow_metrics\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_147\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_hero_open_metrics\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_149\" (\n\t\"heading\" varchar,\n\t\"subheading\" varchar,\n\t\"button_label\" varchar,\n\t\"conditions_link_label\" varchar,\n\t\"webcams_link_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_151\" (\n\t\"label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_153\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_155\" (\n\t\"rich_text\" jsonb,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_157\" (\n\t\"badge\" varchar,\n\t\"title\" varchar,\n\t\"content\" jsonb,\n\t\"link_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_159\" (\n\t\"unit\" varchar,\n\t\"label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_161\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_163\" (\n\t\"quote\" varchar,\n\t\"detail\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_165\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_167\" (\n\t\"title\" varchar,\n\t\"description\" varchar,\n\t\"button_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_169\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_171\" (\n\t\"heading\" varchar,\n\t\"url\" varchar,\n\t\"caption\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_173\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_embed_allow\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_175\" (\n\t\"heading\" varchar,\n\t\"url\" varchar,\n\t\"title\" varchar,\n\t\"caption\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_177\" (\n\t\"heading\" varchar DEFAULT 'Our Partners',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_179\" (\n\t\"question\" varchar,\n\t\"answer\" jsonb,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_181\" (\n\t\"heading\" varchar DEFAULT 'Frequently Asked Questions',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_183\" (\n\t\"heading\" varchar DEFAULT 'Find Us',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_185\" (\n\t\"heading\" varchar,\n\t\"body\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_187\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_mtn_snow_report_sections\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_189\" (\n\t\"webcams_link_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_191\" (\n\t\"name\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_193\" (\n\t\"name\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_195\" (\n\t\"content\" jsonb,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_197\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_199\" (\n\t\"heading\" varchar DEFAULT 'Parking Lots',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_201\" (\n\t\"heading\" varchar DEFAULT 'Latest Stories',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_203\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_events_list_categories\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_205\" (\n\t\"heading\" varchar DEFAULT 'Upcoming Events',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_207\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_amenities_directory_categories\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_209\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_211\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_213\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_215\" (\n\t\"heading\" varchar DEFAULT 'Open Positions',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_217\" (\n\t\"heading\" varchar DEFAULT 'Get the Newsletter',\n\t\"body\" varchar,\n\t\"button_label\" varchar DEFAULT 'Subscribe',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_219\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_mtn_powder_alerts_thresholds\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_221\" (\n\t\"order\" integer NOT NULL,\n\t\"parent_id\" integer NOT NULL,\n\t\"value\" \"enum_pages_blocks_mtn_powder_alerts_countries\",\n\t\"id\" serial PRIMARY KEY NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_223\" (\n\t\"heading\" varchar,\n\t\"body\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_225\" (\n\t\"badge\" varchar,\n\t\"title\" varchar,\n\t\"content\" jsonb,\n\t\"link_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_227\" (\n\t\"quote\" varchar,\n\t\"detail\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_229\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_231\" (\n\t\"title\" varchar,\n\t\"description\" varchar,\n\t\"button_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_233\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_235\" (\n\t\"heading\" varchar,\n\t\"url\" varchar,\n\t\"caption\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_237\" (\n\t\"question\" varchar,\n\t\"answer\" jsonb,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_239\" (\n\t\"heading\" varchar DEFAULT 'Frequently Asked Questions',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_241\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_243\" (\n\t\"label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_245\" (\n\t\"badge\" varchar,\n\t\"title\" varchar,\n\t\"content\" jsonb,\n\t\"link_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_247\" (\n\t\"quote\" varchar,\n\t\"detail\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_249\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_251\" (\n\t\"title\" varchar,\n\t\"description\" varchar,\n\t\"button_label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_253\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_255\" (\n\t\"heading\" varchar,\n\t\"url\" varchar,\n\t\"caption\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_257\" (\n\t\"question\" varchar,\n\t\"answer\" jsonb,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_259\" (\n\t\"heading\" varchar DEFAULT 'Frequently Asked Questions',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_261\" (\n\t\"heading\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_263\" (\n\t\"label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_265\" (\n\t\"text\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_267\" (\n\t\"label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_269\" (\n\t\"label\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_271\" (\n\t\"heading\" varchar DEFAULT 'Our Partners',\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_273\" (\n\t\"label\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_275\" (\n\t\"label\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_277\" (\n\t\"label\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"pages_blocks_page_header_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"pages_blocks_page_header_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"pages_blocks_hero_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"pages_blocks_hero_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_5\" ADD CONSTRAINT \"pages_blocks_quick_links_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_7\" ADD CONSTRAINT \"pages_blocks_quick_links_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_5\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_9\" ADD CONSTRAINT \"pages_blocks_content_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_11\" ADD CONSTRAINT \"pages_blocks_cards_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_13\" ADD CONSTRAINT \"pages_blocks_cards_items_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_13\" ADD CONSTRAINT \"pages_blocks_cards_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_11\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_15\" ADD CONSTRAINT \"pages_blocks_stats_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_17\" ADD CONSTRAINT \"pages_blocks_stats_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_15\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_19\" ADD CONSTRAINT \"pages_blocks_quote_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_21\" ADD CONSTRAINT \"pages_blocks_quote_quotes_icon_id_images_id_fk\" FOREIGN KEY (\"icon_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_21\" ADD CONSTRAINT \"pages_blocks_quote_quotes_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_19\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_23\" ADD CONSTRAINT \"pages_blocks_gallery_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_25\" ADD CONSTRAINT \"pages_blocks_gallery_photos_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_25\" ADD CONSTRAINT \"pages_blocks_gallery_photos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_23\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_27\" ADD CONSTRAINT \"pages_blocks_video_poster_id_images_id_fk\" FOREIGN KEY (\"poster_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_27\" ADD CONSTRAINT \"pages_blocks_video_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_29\" ADD CONSTRAINT \"pages_blocks_embed_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_31\" ADD CONSTRAINT \"pages_blocks_logos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_33\" ADD CONSTRAINT \"pages_blocks_logos_logos_logo_id_images_id_fk\" FOREIGN KEY (\"logo_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_33\" ADD CONSTRAINT \"pages_blocks_logos_logos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_31\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_35\" ADD CONSTRAINT \"pages_blocks_faq_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_37\" ADD CONSTRAINT \"pages_blocks_faq_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_35\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_39\" ADD CONSTRAINT \"pages_blocks_contact_details_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_41\" ADD CONSTRAINT \"pages_blocks_hotel_booking_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_41\" ADD CONSTRAINT \"pages_blocks_hotel_booking_amenity_id_amenities_id_fk\" FOREIGN KEY (\"amenity_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_41\" ADD CONSTRAINT \"pages_blocks_hotel_booking_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_43\" ADD CONSTRAINT \"pages_blocks_mtn_snow_report_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_45\" ADD CONSTRAINT \"pages_blocks_mtn_hours_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_47\" ADD CONSTRAINT \"pages_blocks_mtn_hours_amenities_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_45\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_49\" ADD CONSTRAINT \"pages_blocks_mtn_trail_map_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_49\" ADD CONSTRAINT \"pages_blocks_mtn_trail_map_download_id_documents_id_fk\" FOREIGN KEY (\"download_id\") REFERENCES \"public\".\"documents\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_49\" ADD CONSTRAINT \"pages_blocks_mtn_trail_map_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_51\" ADD CONSTRAINT \"pages_blocks_mtn_webcam_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_53\" ADD CONSTRAINT \"pages_blocks_mtn_webcam_cameras_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_51\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_55\" ADD CONSTRAINT \"pages_blocks_mtn_highlights_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_57\" ADD CONSTRAINT \"pages_blocks_mtn_highlights_items_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_57\" ADD CONSTRAINT \"pages_blocks_mtn_highlights_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_55\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_59\" ADD CONSTRAINT \"pages_blocks_mtn_parking_status_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_61\" ADD CONSTRAINT \"pages_blocks_news_feed_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_63\" ADD CONSTRAINT \"pages_blocks_events_list_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_65\" ADD CONSTRAINT \"pages_blocks_amenities_directory_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_67\" ADD CONSTRAINT \"pages_blocks_pricing_table_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_69\" ADD CONSTRAINT \"pages_blocks_programs_list_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_71\" ADD CONSTRAINT \"pages_blocks_jobs_list_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_73\" ADD CONSTRAINT \"pages_blocks_newsletter_signup_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_73\" ADD CONSTRAINT \"pages_blocks_newsletter_signup_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_75\" ADD CONSTRAINT \"pages_blocks_mtn_powder_alerts_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_75\" ADD CONSTRAINT \"pages_blocks_mtn_powder_alerts_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_77\" ADD CONSTRAINT \"events_repeat_skip_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"events\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_79\" ADD CONSTRAINT \"amenities_blocks_cards_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_81\" ADD CONSTRAINT \"amenities_blocks_cards_items_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_81\" ADD CONSTRAINT \"amenities_blocks_cards_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_79\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_83\" ADD CONSTRAINT \"amenities_blocks_quote_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_85\" ADD CONSTRAINT \"amenities_blocks_quote_quotes_icon_id_images_id_fk\" FOREIGN KEY (\"icon_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_85\" ADD CONSTRAINT \"amenities_blocks_quote_quotes_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_83\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_87\" ADD CONSTRAINT \"amenities_blocks_gallery_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_89\" ADD CONSTRAINT \"amenities_blocks_gallery_photos_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_89\" ADD CONSTRAINT \"amenities_blocks_gallery_photos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_87\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_91\" ADD CONSTRAINT \"amenities_blocks_video_poster_id_images_id_fk\" FOREIGN KEY (\"poster_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_91\" ADD CONSTRAINT \"amenities_blocks_video_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_93\" ADD CONSTRAINT \"amenities_blocks_faq_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_95\" ADD CONSTRAINT \"amenities_blocks_faq_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_93\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_97\" ADD CONSTRAINT \"amenities_blocks_programs_list_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"amenities\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_99\" ADD CONSTRAINT \"programs_prices_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_101\" ADD CONSTRAINT \"programs_blocks_cards_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_103\" ADD CONSTRAINT \"programs_blocks_cards_items_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_103\" ADD CONSTRAINT \"programs_blocks_cards_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_101\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_105\" ADD CONSTRAINT \"programs_blocks_quote_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_107\" ADD CONSTRAINT \"programs_blocks_quote_quotes_icon_id_images_id_fk\" FOREIGN KEY (\"icon_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_107\" ADD CONSTRAINT \"programs_blocks_quote_quotes_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_105\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_109\" ADD CONSTRAINT \"programs_blocks_gallery_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_111\" ADD CONSTRAINT \"programs_blocks_gallery_photos_image_id_images_id_fk\" FOREIGN KEY (\"image_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_111\" ADD CONSTRAINT \"programs_blocks_gallery_photos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_109\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_113\" ADD CONSTRAINT \"programs_blocks_video_poster_id_images_id_fk\" FOREIGN KEY (\"poster_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_113\" ADD CONSTRAINT \"programs_blocks_video_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_115\" ADD CONSTRAINT \"programs_blocks_faq_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_117\" ADD CONSTRAINT \"programs_blocks_faq_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_115\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_119\" ADD CONSTRAINT \"programs_blocks_programs_list_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"programs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_121\" ADD CONSTRAINT \"products_prices_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"products\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_123\" ADD CONSTRAINT \"products_features_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"products\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_125\" ADD CONSTRAINT \"users_sessions_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"users\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_127\" ADD CONSTRAINT \"site_settings_social_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"site_settings\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_129\" ADD CONSTRAINT \"header_nav_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"header\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_131\" ADD CONSTRAINT \"header_nav_items_children_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_129\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_133\" ADD CONSTRAINT \"footer_blocks_logos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"footer\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_135\" ADD CONSTRAINT \"footer_blocks_logos_logos_logo_id_images_id_fk\" FOREIGN KEY (\"logo_id\") REFERENCES \"public\".\"images\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_135\" ADD CONSTRAINT \"footer_blocks_logos_logos_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_133\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_137\" ADD CONSTRAINT \"footer_nav_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"footer\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_139\" ADD CONSTRAINT \"footer_nav_items_children_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_137\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_141\" ADD CONSTRAINT \"footer_legal_links_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"footer\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_143\" ADD CONSTRAINT \"pages_blocks_page_header_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_1\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_145\" ADD CONSTRAINT \"pages_blocks_hero_snow_metrics_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_3\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_147\" ADD CONSTRAINT \"pages_blocks_hero_open_metrics_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_3\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_149\" ADD CONSTRAINT \"pages_blocks_hero_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_3\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_151\" ADD CONSTRAINT \"pages_blocks_quick_links_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_7\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_153\" ADD CONSTRAINT \"pages_blocks_quick_links_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_5\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_155\" ADD CONSTRAINT \"pages_blocks_content_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_9\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_157\" ADD CONSTRAINT \"pages_blocks_cards_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_13\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_159\" ADD CONSTRAINT \"pages_blocks_stats_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_17\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_161\" ADD CONSTRAINT \"pages_blocks_stats_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_15\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_163\" ADD CONSTRAINT \"pages_blocks_quote_quotes_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_21\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_165\" ADD CONSTRAINT \"pages_blocks_quote_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_19\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_167\" ADD CONSTRAINT \"pages_blocks_gallery_photos_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_25\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_169\" ADD CONSTRAINT \"pages_blocks_gallery_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_23\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_171\" ADD CONSTRAINT \"pages_blocks_video_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_27\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_173\" ADD CONSTRAINT \"pages_blocks_embed_allow_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_29\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_175\" ADD CONSTRAINT \"pages_blocks_embed_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_29\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_177\" ADD CONSTRAINT \"pages_blocks_logos_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_31\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_179\" ADD CONSTRAINT \"pages_blocks_faq_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_37\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_181\" ADD CONSTRAINT \"pages_blocks_faq_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_35\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_183\" ADD CONSTRAINT \"pages_blocks_contact_details_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_39\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_185\" ADD CONSTRAINT \"pages_blocks_hotel_booking_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_41\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_187\" ADD CONSTRAINT \"pages_blocks_mtn_snow_report_sections_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_43\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_189\" ADD CONSTRAINT \"pages_blocks_mtn_snow_report_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_43\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_191\" ADD CONSTRAINT \"pages_blocks_mtn_trail_map_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_49\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_193\" ADD CONSTRAINT \"pages_blocks_mtn_webcam_cameras_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_53\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_195\" ADD CONSTRAINT \"pages_blocks_mtn_highlights_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_57\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_197\" ADD CONSTRAINT \"pages_blocks_mtn_highlights_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_55\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_199\" ADD CONSTRAINT \"pages_blocks_mtn_parking_status_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_59\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_201\" ADD CONSTRAINT \"pages_blocks_news_feed_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_61\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_203\" ADD CONSTRAINT \"pages_blocks_events_list_categories_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_63\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_205\" ADD CONSTRAINT \"pages_blocks_events_list_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_63\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_207\" ADD CONSTRAINT \"pages_blocks_amenities_directory_categories_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_65\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_209\" ADD CONSTRAINT \"pages_blocks_amenities_directory_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_65\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_211\" ADD CONSTRAINT \"pages_blocks_pricing_table_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_67\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_213\" ADD CONSTRAINT \"pages_blocks_programs_list_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_69\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_215\" ADD CONSTRAINT \"pages_blocks_jobs_list_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_71\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_217\" ADD CONSTRAINT \"pages_blocks_newsletter_signup_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_73\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_219\" ADD CONSTRAINT \"pages_blocks_mtn_powder_alerts_thresholds_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_75\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_221\" ADD CONSTRAINT \"pages_blocks_mtn_powder_alerts_countries_parent_fk\" FOREIGN KEY (\"parent_id\") REFERENCES \"public\".\"__payload_rows_75\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_223\" ADD CONSTRAINT \"pages_blocks_mtn_powder_alerts_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_75\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_225\" ADD CONSTRAINT \"amenities_blocks_cards_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_81\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_227\" ADD CONSTRAINT \"amenities_blocks_quote_quotes_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_85\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_229\" ADD CONSTRAINT \"amenities_blocks_quote_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_83\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_231\" ADD CONSTRAINT \"amenities_blocks_gallery_photos_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_89\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_233\" ADD CONSTRAINT \"amenities_blocks_gallery_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_87\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_235\" ADD CONSTRAINT \"amenities_blocks_video_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_91\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_237\" ADD CONSTRAINT \"amenities_blocks_faq_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_95\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_239\" ADD CONSTRAINT \"amenities_blocks_faq_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_93\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_241\" ADD CONSTRAINT \"amenities_blocks_programs_list_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_97\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_243\" ADD CONSTRAINT \"programs_prices_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_99\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_245\" ADD CONSTRAINT \"programs_blocks_cards_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_103\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_247\" ADD CONSTRAINT \"programs_blocks_quote_quotes_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_107\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_249\" ADD CONSTRAINT \"programs_blocks_quote_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_105\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_251\" ADD CONSTRAINT \"programs_blocks_gallery_photos_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_111\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_253\" ADD CONSTRAINT \"programs_blocks_gallery_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_109\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_255\" ADD CONSTRAINT \"programs_blocks_video_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_113\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_257\" ADD CONSTRAINT \"programs_blocks_faq_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_117\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_259\" ADD CONSTRAINT \"programs_blocks_faq_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_115\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_261\" ADD CONSTRAINT \"programs_blocks_programs_list_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_119\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_263\" ADD CONSTRAINT \"products_prices_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_121\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_265\" ADD CONSTRAINT \"products_features_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_123\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_267\" ADD CONSTRAINT \"header_nav_items_children_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_131\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_269\" ADD CONSTRAINT \"header_nav_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_129\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_271\" ADD CONSTRAINT \"footer_blocks_logos_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_133\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_273\" ADD CONSTRAINT \"footer_nav_items_children_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_139\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_275\" ADD CONSTRAINT \"footer_nav_items_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_137\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_277\" ADD CONSTRAINT \"footer_legal_links_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_141\"(\"id\") ON DELETE cascade ON UPDATE no action;"
    ],
    "dialect": "postgresql",
    "idType": "number",
    "indexStatements": [
      "CREATE INDEX \"pages_blocks_page_header_order_idx\" ON \"pages_blocks_page_header\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_page_header_parent_id_idx\" ON \"pages_blocks_page_header\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_page_header_path_idx\" ON \"pages_blocks_page_header\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_page_header_image_idx\" ON \"pages_blocks_page_header\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_page_header_locales_parent_id_locale_unique\" ON \"pages_blocks_page_header_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_hero_snow_metrics_order_idx\" ON \"pages_blocks_hero_snow_metrics\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_hero_snow_metrics_parent_idx\" ON \"pages_blocks_hero_snow_metrics\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_hero_open_metrics_order_idx\" ON \"pages_blocks_hero_open_metrics\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_hero_open_metrics_parent_idx\" ON \"pages_blocks_hero_open_metrics\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_hero_order_idx\" ON \"pages_blocks_hero\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_hero_parent_id_idx\" ON \"pages_blocks_hero\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_hero_path_idx\" ON \"pages_blocks_hero\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_hero_image_idx\" ON \"pages_blocks_hero\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_hero_locales_parent_id_locale_unique\" ON \"pages_blocks_hero_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_quick_links_items_order_idx\" ON \"pages_blocks_quick_links_items\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_quick_links_items_parent_id_idx\" ON \"pages_blocks_quick_links_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_quick_links_items_parent_uuid_idx\" ON \"pages_blocks_quick_links_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_quick_links_items_locales_parent_id_locale_uniq\" ON \"pages_blocks_quick_links_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_quick_links_order_idx\" ON \"pages_blocks_quick_links\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_quick_links_parent_id_idx\" ON \"pages_blocks_quick_links\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_quick_links_path_idx\" ON \"pages_blocks_quick_links\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_quick_links_locales_parent_id_locale_unique\" ON \"pages_blocks_quick_links_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_content_order_idx\" ON \"pages_blocks_content\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_content_parent_id_idx\" ON \"pages_blocks_content\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_content_path_idx\" ON \"pages_blocks_content\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_content_locales_parent_id_locale_unique\" ON \"pages_blocks_content_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_cards_items_order_idx\" ON \"pages_blocks_cards_items\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_cards_items_parent_id_idx\" ON \"pages_blocks_cards_items\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_cards_items_image_idx\" ON \"pages_blocks_cards_items\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_cards_items_parent_uuid_idx\" ON \"pages_blocks_cards_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_cards_items_locales_parent_id_locale_unique\" ON \"pages_blocks_cards_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_cards_order_idx\" ON \"pages_blocks_cards\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_cards_parent_id_idx\" ON \"pages_blocks_cards\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_cards_path_idx\" ON \"pages_blocks_cards\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_stats_items_order_idx\" ON \"pages_blocks_stats_items\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_stats_items_parent_id_idx\" ON \"pages_blocks_stats_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_stats_items_parent_uuid_idx\" ON \"pages_blocks_stats_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_stats_items_locales_parent_id_locale_unique\" ON \"pages_blocks_stats_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_stats_order_idx\" ON \"pages_blocks_stats\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_stats_parent_id_idx\" ON \"pages_blocks_stats\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_stats_path_idx\" ON \"pages_blocks_stats\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_stats_locales_parent_id_locale_unique\" ON \"pages_blocks_stats_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_quote_quotes_order_idx\" ON \"pages_blocks_quote_quotes\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_quote_quotes_parent_id_idx\" ON \"pages_blocks_quote_quotes\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_quote_quotes_icon_idx\" ON \"pages_blocks_quote_quotes\" USING btree (\"icon_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_quote_quotes_parent_uuid_idx\" ON \"pages_blocks_quote_quotes\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_quote_quotes_locales_parent_id_locale_unique\" ON \"pages_blocks_quote_quotes_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_quote_order_idx\" ON \"pages_blocks_quote\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_quote_parent_id_idx\" ON \"pages_blocks_quote\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_quote_path_idx\" ON \"pages_blocks_quote\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_quote_locales_parent_id_locale_unique\" ON \"pages_blocks_quote_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_gallery_photos_order_idx\" ON \"pages_blocks_gallery_photos\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_gallery_photos_parent_id_idx\" ON \"pages_blocks_gallery_photos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_gallery_photos_image_idx\" ON \"pages_blocks_gallery_photos\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_gallery_photos_parent_uuid_idx\" ON \"pages_blocks_gallery_photos\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_gallery_photos_locales_parent_id_locale_unique\" ON \"pages_blocks_gallery_photos_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_gallery_order_idx\" ON \"pages_blocks_gallery\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_gallery_parent_id_idx\" ON \"pages_blocks_gallery\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_gallery_path_idx\" ON \"pages_blocks_gallery\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_gallery_locales_parent_id_locale_unique\" ON \"pages_blocks_gallery_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_video_order_idx\" ON \"pages_blocks_video\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_video_parent_id_idx\" ON \"pages_blocks_video\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_video_path_idx\" ON \"pages_blocks_video\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_video_poster_idx\" ON \"pages_blocks_video\" USING btree (\"poster_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_video_locales_parent_id_locale_unique\" ON \"pages_blocks_video_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_embed_allow_order_idx\" ON \"pages_blocks_embed_allow\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_embed_allow_parent_idx\" ON \"pages_blocks_embed_allow\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_embed_order_idx\" ON \"pages_blocks_embed\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_embed_parent_id_idx\" ON \"pages_blocks_embed\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_embed_path_idx\" ON \"pages_blocks_embed\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_embed_locales_parent_id_locale_unique\" ON \"pages_blocks_embed_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_logos_logos_order_idx\" ON \"pages_blocks_logos_logos\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_logos_logos_parent_id_idx\" ON \"pages_blocks_logos_logos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_logos_logos_logo_idx\" ON \"pages_blocks_logos_logos\" USING btree (\"logo_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_logos_logos_parent_uuid_idx\" ON \"pages_blocks_logos_logos\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"pages_blocks_logos_order_idx\" ON \"pages_blocks_logos\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_logos_parent_id_idx\" ON \"pages_blocks_logos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_logos_path_idx\" ON \"pages_blocks_logos\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_logos_locales_parent_id_locale_unique\" ON \"pages_blocks_logos_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_faq_items_order_idx\" ON \"pages_blocks_faq_items\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_faq_items_parent_id_idx\" ON \"pages_blocks_faq_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_faq_items_parent_uuid_idx\" ON \"pages_blocks_faq_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_faq_items_locales_parent_id_locale_unique\" ON \"pages_blocks_faq_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_faq_order_idx\" ON \"pages_blocks_faq\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_faq_parent_id_idx\" ON \"pages_blocks_faq\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_faq_path_idx\" ON \"pages_blocks_faq\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_faq_locales_parent_id_locale_unique\" ON \"pages_blocks_faq_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_contact_details_order_idx\" ON \"pages_blocks_contact_details\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_contact_details_parent_id_idx\" ON \"pages_blocks_contact_details\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_contact_details_path_idx\" ON \"pages_blocks_contact_details\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_contact_details_locales_parent_id_locale_unique\" ON \"pages_blocks_contact_details_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_hotel_booking_order_idx\" ON \"pages_blocks_hotel_booking\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_hotel_booking_parent_id_idx\" ON \"pages_blocks_hotel_booking\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_hotel_booking_path_idx\" ON \"pages_blocks_hotel_booking\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_hotel_booking_image_idx\" ON \"pages_blocks_hotel_booking\" USING btree (\"image_id\");",
      "CREATE INDEX \"pages_blocks_hotel_booking_amenity_idx\" ON \"pages_blocks_hotel_booking\" USING btree (\"amenity_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_hotel_booking_locales_parent_id_locale_unique\" ON \"pages_blocks_hotel_booking_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_snow_report_sections_order_idx\" ON \"pages_blocks_mtn_snow_report_sections\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_mtn_snow_report_sections_parent_idx\" ON \"pages_blocks_mtn_snow_report_sections\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_snow_report_order_idx\" ON \"pages_blocks_mtn_snow_report\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_snow_report_parent_id_idx\" ON \"pages_blocks_mtn_snow_report\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_snow_report_path_idx\" ON \"pages_blocks_mtn_snow_report\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_snow_report_locales_parent_id_locale_unique\" ON \"pages_blocks_mtn_snow_report_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_hours_amenities_order_idx\" ON \"pages_blocks_mtn_hours_amenities\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_hours_amenities_parent_id_idx\" ON \"pages_blocks_mtn_hours_amenities\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_hours_amenities_parent_uuid_idx\" ON \"pages_blocks_mtn_hours_amenities\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"pages_blocks_mtn_hours_order_idx\" ON \"pages_blocks_mtn_hours\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_hours_parent_id_idx\" ON \"pages_blocks_mtn_hours\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_hours_path_idx\" ON \"pages_blocks_mtn_hours\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_mtn_trail_map_order_idx\" ON \"pages_blocks_mtn_trail_map\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_trail_map_parent_id_idx\" ON \"pages_blocks_mtn_trail_map\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_trail_map_path_idx\" ON \"pages_blocks_mtn_trail_map\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_mtn_trail_map_image_idx\" ON \"pages_blocks_mtn_trail_map\" USING btree (\"image_id\");",
      "CREATE INDEX \"pages_blocks_mtn_trail_map_download_idx\" ON \"pages_blocks_mtn_trail_map\" USING btree (\"download_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_trail_map_locales_parent_id_locale_unique\" ON \"pages_blocks_mtn_trail_map_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_webcam_cameras_order_idx\" ON \"pages_blocks_mtn_webcam_cameras\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_webcam_cameras_parent_id_idx\" ON \"pages_blocks_mtn_webcam_cameras\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_webcam_cameras_parent_uuid_idx\" ON \"pages_blocks_mtn_webcam_cameras\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_webcam_cameras_locales_parent_id_locale_uni\" ON \"pages_blocks_mtn_webcam_cameras_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_webcam_order_idx\" ON \"pages_blocks_mtn_webcam\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_webcam_parent_id_idx\" ON \"pages_blocks_mtn_webcam\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_webcam_path_idx\" ON \"pages_blocks_mtn_webcam\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_mtn_highlights_items_order_idx\" ON \"pages_blocks_mtn_highlights_items\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_highlights_items_parent_id_idx\" ON \"pages_blocks_mtn_highlights_items\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_highlights_items_image_idx\" ON \"pages_blocks_mtn_highlights_items\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_highlights_items_parent_uuid_idx\" ON \"pages_blocks_mtn_highlights_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_highlights_items_locales_parent_id_locale_u\" ON \"pages_blocks_mtn_highlights_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_highlights_order_idx\" ON \"pages_blocks_mtn_highlights\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_highlights_parent_id_idx\" ON \"pages_blocks_mtn_highlights\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_highlights_path_idx\" ON \"pages_blocks_mtn_highlights\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_highlights_locales_parent_id_locale_unique\" ON \"pages_blocks_mtn_highlights_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_parking_status_order_idx\" ON \"pages_blocks_mtn_parking_status\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_parking_status_parent_id_idx\" ON \"pages_blocks_mtn_parking_status\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_parking_status_path_idx\" ON \"pages_blocks_mtn_parking_status\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_parking_status_locales_parent_id_locale_uni\" ON \"pages_blocks_mtn_parking_status_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_news_feed_order_idx\" ON \"pages_blocks_news_feed\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_news_feed_parent_id_idx\" ON \"pages_blocks_news_feed\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_news_feed_path_idx\" ON \"pages_blocks_news_feed\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_news_feed_locales_parent_id_locale_unique\" ON \"pages_blocks_news_feed_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_events_list_categories_order_idx\" ON \"pages_blocks_events_list_categories\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_events_list_categories_parent_idx\" ON \"pages_blocks_events_list_categories\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_events_list_order_idx\" ON \"pages_blocks_events_list\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_events_list_parent_id_idx\" ON \"pages_blocks_events_list\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_events_list_path_idx\" ON \"pages_blocks_events_list\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_events_list_locales_parent_id_locale_unique\" ON \"pages_blocks_events_list_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_amenities_directory_categories_order_idx\" ON \"pages_blocks_amenities_directory_categories\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_amenities_directory_categories_parent_idx\" ON \"pages_blocks_amenities_directory_categories\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_amenities_directory_order_idx\" ON \"pages_blocks_amenities_directory\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_amenities_directory_parent_id_idx\" ON \"pages_blocks_amenities_directory\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_amenities_directory_path_idx\" ON \"pages_blocks_amenities_directory\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_amenities_directory_locales_parent_id_locale_un\" ON \"pages_blocks_amenities_directory_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_pricing_table_order_idx\" ON \"pages_blocks_pricing_table\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_pricing_table_parent_id_idx\" ON \"pages_blocks_pricing_table\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_pricing_table_path_idx\" ON \"pages_blocks_pricing_table\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_pricing_table_locales_parent_id_locale_unique\" ON \"pages_blocks_pricing_table_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_programs_list_order_idx\" ON \"pages_blocks_programs_list\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_programs_list_parent_id_idx\" ON \"pages_blocks_programs_list\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_programs_list_path_idx\" ON \"pages_blocks_programs_list\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_programs_list_locales_parent_id_locale_unique\" ON \"pages_blocks_programs_list_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_jobs_list_order_idx\" ON \"pages_blocks_jobs_list\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_jobs_list_parent_id_idx\" ON \"pages_blocks_jobs_list\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_jobs_list_path_idx\" ON \"pages_blocks_jobs_list\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"pages_blocks_jobs_list_locales_parent_id_locale_unique\" ON \"pages_blocks_jobs_list_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_newsletter_signup_order_idx\" ON \"pages_blocks_newsletter_signup\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_newsletter_signup_parent_id_idx\" ON \"pages_blocks_newsletter_signup\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_newsletter_signup_path_idx\" ON \"pages_blocks_newsletter_signup\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_newsletter_signup_image_idx\" ON \"pages_blocks_newsletter_signup\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_newsletter_signup_locales_parent_id_locale_uniq\" ON \"pages_blocks_newsletter_signup_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_thresholds_order_idx\" ON \"pages_blocks_mtn_powder_alerts_thresholds\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_thresholds_parent_idx\" ON \"pages_blocks_mtn_powder_alerts_thresholds\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_countries_order_idx\" ON \"pages_blocks_mtn_powder_alerts_countries\" USING btree (\"order\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_countries_parent_idx\" ON \"pages_blocks_mtn_powder_alerts_countries\" USING btree (\"parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_order_idx\" ON \"pages_blocks_mtn_powder_alerts\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_parent_id_idx\" ON \"pages_blocks_mtn_powder_alerts\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_path_idx\" ON \"pages_blocks_mtn_powder_alerts\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_mtn_powder_alerts_image_idx\" ON \"pages_blocks_mtn_powder_alerts\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_mtn_powder_alerts_locales_parent_id_locale_uniq\" ON \"pages_blocks_mtn_powder_alerts_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"events_repeat_skip_order_idx\" ON \"events_repeat_skip\" USING btree (\"_order\");",
      "CREATE INDEX \"events_repeat_skip_parent_id_idx\" ON \"events_repeat_skip\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"events_repeat_skip_parent_uuid_idx\" ON \"events_repeat_skip\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"amenities_blocks_cards_items_order_idx\" ON \"amenities_blocks_cards_items\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_cards_items_parent_id_idx\" ON \"amenities_blocks_cards_items\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_cards_items_image_idx\" ON \"amenities_blocks_cards_items\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_cards_items_parent_uuid_idx\" ON \"amenities_blocks_cards_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_cards_items_locales_parent_id_locale_unique\" ON \"amenities_blocks_cards_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_cards_order_idx\" ON \"amenities_blocks_cards\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_cards_parent_id_idx\" ON \"amenities_blocks_cards\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_cards_path_idx\" ON \"amenities_blocks_cards\" USING btree (\"_path\");",
      "CREATE INDEX \"amenities_blocks_quote_quotes_order_idx\" ON \"amenities_blocks_quote_quotes\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_quote_quotes_parent_id_idx\" ON \"amenities_blocks_quote_quotes\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_quote_quotes_icon_idx\" ON \"amenities_blocks_quote_quotes\" USING btree (\"icon_id\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_quote_quotes_parent_uuid_idx\" ON \"amenities_blocks_quote_quotes\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_quote_quotes_locales_parent_id_locale_uniqu\" ON \"amenities_blocks_quote_quotes_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_quote_order_idx\" ON \"amenities_blocks_quote\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_quote_parent_id_idx\" ON \"amenities_blocks_quote\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_quote_path_idx\" ON \"amenities_blocks_quote\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_quote_locales_parent_id_locale_unique\" ON \"amenities_blocks_quote_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_gallery_photos_order_idx\" ON \"amenities_blocks_gallery_photos\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_gallery_photos_parent_id_idx\" ON \"amenities_blocks_gallery_photos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_gallery_photos_image_idx\" ON \"amenities_blocks_gallery_photos\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_gallery_photos_parent_uuid_idx\" ON \"amenities_blocks_gallery_photos\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_gallery_photos_locales_parent_id_locale_uni\" ON \"amenities_blocks_gallery_photos_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_gallery_order_idx\" ON \"amenities_blocks_gallery\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_gallery_parent_id_idx\" ON \"amenities_blocks_gallery\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_gallery_path_idx\" ON \"amenities_blocks_gallery\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_gallery_locales_parent_id_locale_unique\" ON \"amenities_blocks_gallery_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_video_order_idx\" ON \"amenities_blocks_video\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_video_parent_id_idx\" ON \"amenities_blocks_video\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_video_path_idx\" ON \"amenities_blocks_video\" USING btree (\"_path\");",
      "CREATE INDEX \"amenities_blocks_video_poster_idx\" ON \"amenities_blocks_video\" USING btree (\"poster_id\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_video_locales_parent_id_locale_unique\" ON \"amenities_blocks_video_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_faq_items_order_idx\" ON \"amenities_blocks_faq_items\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_faq_items_parent_id_idx\" ON \"amenities_blocks_faq_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_faq_items_parent_uuid_idx\" ON \"amenities_blocks_faq_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_faq_items_locales_parent_id_locale_unique\" ON \"amenities_blocks_faq_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_faq_order_idx\" ON \"amenities_blocks_faq\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_faq_parent_id_idx\" ON \"amenities_blocks_faq\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_faq_path_idx\" ON \"amenities_blocks_faq\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_faq_locales_parent_id_locale_unique\" ON \"amenities_blocks_faq_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"amenities_blocks_programs_list_order_idx\" ON \"amenities_blocks_programs_list\" USING btree (\"_order\");",
      "CREATE INDEX \"amenities_blocks_programs_list_parent_id_idx\" ON \"amenities_blocks_programs_list\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"amenities_blocks_programs_list_path_idx\" ON \"amenities_blocks_programs_list\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"amenities_blocks_programs_list_locales_parent_id_locale_uniq\" ON \"amenities_blocks_programs_list_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_prices_order_idx\" ON \"programs_prices\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_prices_parent_id_idx\" ON \"programs_prices\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"programs_prices_parent_uuid_idx\" ON \"programs_prices\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"programs_prices_locales_parent_id_locale_unique\" ON \"programs_prices_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_cards_items_order_idx\" ON \"programs_blocks_cards_items\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_cards_items_parent_id_idx\" ON \"programs_blocks_cards_items\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_cards_items_image_idx\" ON \"programs_blocks_cards_items\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"programs_blocks_cards_items_parent_uuid_idx\" ON \"programs_blocks_cards_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"programs_blocks_cards_items_locales_parent_id_locale_unique\" ON \"programs_blocks_cards_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_cards_order_idx\" ON \"programs_blocks_cards\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_cards_parent_id_idx\" ON \"programs_blocks_cards\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_cards_path_idx\" ON \"programs_blocks_cards\" USING btree (\"_path\");",
      "CREATE INDEX \"programs_blocks_quote_quotes_order_idx\" ON \"programs_blocks_quote_quotes\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_quote_quotes_parent_id_idx\" ON \"programs_blocks_quote_quotes\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_quote_quotes_icon_idx\" ON \"programs_blocks_quote_quotes\" USING btree (\"icon_id\");",
      "CREATE UNIQUE INDEX \"programs_blocks_quote_quotes_parent_uuid_idx\" ON \"programs_blocks_quote_quotes\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"programs_blocks_quote_quotes_locales_parent_id_locale_unique\" ON \"programs_blocks_quote_quotes_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_quote_order_idx\" ON \"programs_blocks_quote\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_quote_parent_id_idx\" ON \"programs_blocks_quote\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_quote_path_idx\" ON \"programs_blocks_quote\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"programs_blocks_quote_locales_parent_id_locale_unique\" ON \"programs_blocks_quote_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_gallery_photos_order_idx\" ON \"programs_blocks_gallery_photos\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_gallery_photos_parent_id_idx\" ON \"programs_blocks_gallery_photos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_gallery_photos_image_idx\" ON \"programs_blocks_gallery_photos\" USING btree (\"image_id\");",
      "CREATE UNIQUE INDEX \"programs_blocks_gallery_photos_parent_uuid_idx\" ON \"programs_blocks_gallery_photos\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"programs_blocks_gallery_photos_locales_parent_id_locale_uniq\" ON \"programs_blocks_gallery_photos_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_gallery_order_idx\" ON \"programs_blocks_gallery\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_gallery_parent_id_idx\" ON \"programs_blocks_gallery\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_gallery_path_idx\" ON \"programs_blocks_gallery\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"programs_blocks_gallery_locales_parent_id_locale_unique\" ON \"programs_blocks_gallery_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_video_order_idx\" ON \"programs_blocks_video\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_video_parent_id_idx\" ON \"programs_blocks_video\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_video_path_idx\" ON \"programs_blocks_video\" USING btree (\"_path\");",
      "CREATE INDEX \"programs_blocks_video_poster_idx\" ON \"programs_blocks_video\" USING btree (\"poster_id\");",
      "CREATE UNIQUE INDEX \"programs_blocks_video_locales_parent_id_locale_unique\" ON \"programs_blocks_video_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_faq_items_order_idx\" ON \"programs_blocks_faq_items\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_faq_items_parent_id_idx\" ON \"programs_blocks_faq_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"programs_blocks_faq_items_parent_uuid_idx\" ON \"programs_blocks_faq_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"programs_blocks_faq_items_locales_parent_id_locale_unique\" ON \"programs_blocks_faq_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_faq_order_idx\" ON \"programs_blocks_faq\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_faq_parent_id_idx\" ON \"programs_blocks_faq\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_faq_path_idx\" ON \"programs_blocks_faq\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"programs_blocks_faq_locales_parent_id_locale_unique\" ON \"programs_blocks_faq_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"programs_blocks_programs_list_order_idx\" ON \"programs_blocks_programs_list\" USING btree (\"_order\");",
      "CREATE INDEX \"programs_blocks_programs_list_parent_id_idx\" ON \"programs_blocks_programs_list\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"programs_blocks_programs_list_path_idx\" ON \"programs_blocks_programs_list\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"programs_blocks_programs_list_locales_parent_id_locale_uniqu\" ON \"programs_blocks_programs_list_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"products_prices_order_idx\" ON \"products_prices\" USING btree (\"_order\");",
      "CREATE INDEX \"products_prices_parent_id_idx\" ON \"products_prices\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"products_prices_parent_uuid_idx\" ON \"products_prices\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"products_prices_locales_parent_id_locale_unique\" ON \"products_prices_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"products_features_order_idx\" ON \"products_features\" USING btree (\"_order\");",
      "CREATE INDEX \"products_features_parent_id_idx\" ON \"products_features\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"products_features_parent_uuid_idx\" ON \"products_features\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"products_features_locales_parent_id_locale_unique\" ON \"products_features_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"users_sessions_order_idx\" ON \"users_sessions\" USING btree (\"_order\");",
      "CREATE INDEX \"users_sessions_parent_id_idx\" ON \"users_sessions\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"users_sessions_parent_uuid_idx\" ON \"users_sessions\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"site_settings_social_order_idx\" ON \"site_settings_social\" USING btree (\"_order\");",
      "CREATE INDEX \"site_settings_social_parent_id_idx\" ON \"site_settings_social\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"site_settings_social_parent_uuid_idx\" ON \"site_settings_social\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"header_nav_items_children_order_idx\" ON \"header_nav_items_children\" USING btree (\"_order\");",
      "CREATE INDEX \"header_nav_items_children_parent_id_idx\" ON \"header_nav_items_children\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"header_nav_items_children_parent_uuid_idx\" ON \"header_nav_items_children\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"header_nav_items_children_locales_parent_id_locale_unique\" ON \"header_nav_items_children_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"header_nav_items_order_idx\" ON \"header_nav_items\" USING btree (\"_order\");",
      "CREATE INDEX \"header_nav_items_parent_id_idx\" ON \"header_nav_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"header_nav_items_parent_uuid_idx\" ON \"header_nav_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"header_nav_items_locales_parent_id_locale_unique\" ON \"header_nav_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"footer_blocks_logos_logos_order_idx\" ON \"footer_blocks_logos_logos\" USING btree (\"_order\");",
      "CREATE INDEX \"footer_blocks_logos_logos_parent_id_idx\" ON \"footer_blocks_logos_logos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"footer_blocks_logos_logos_logo_idx\" ON \"footer_blocks_logos_logos\" USING btree (\"logo_id\");",
      "CREATE UNIQUE INDEX \"footer_blocks_logos_logos_parent_uuid_idx\" ON \"footer_blocks_logos_logos\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"footer_blocks_logos_order_idx\" ON \"footer_blocks_logos\" USING btree (\"_order\");",
      "CREATE INDEX \"footer_blocks_logos_parent_id_idx\" ON \"footer_blocks_logos\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"footer_blocks_logos_path_idx\" ON \"footer_blocks_logos\" USING btree (\"_path\");",
      "CREATE UNIQUE INDEX \"footer_blocks_logos_locales_parent_id_locale_unique\" ON \"footer_blocks_logos_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"footer_nav_items_children_order_idx\" ON \"footer_nav_items_children\" USING btree (\"_order\");",
      "CREATE INDEX \"footer_nav_items_children_parent_id_idx\" ON \"footer_nav_items_children\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"footer_nav_items_children_parent_uuid_idx\" ON \"footer_nav_items_children\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"footer_nav_items_children_locales_parent_id_locale_unique\" ON \"footer_nav_items_children_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"footer_nav_items_order_idx\" ON \"footer_nav_items\" USING btree (\"_order\");",
      "CREATE INDEX \"footer_nav_items_parent_id_idx\" ON \"footer_nav_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"footer_nav_items_parent_uuid_idx\" ON \"footer_nav_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"footer_nav_items_locales_parent_id_locale_unique\" ON \"footer_nav_items_locales\" USING btree (\"_parent_id\",\"_locale\");",
      "CREATE INDEX \"footer_legal_links_order_idx\" ON \"footer_legal_links\" USING btree (\"_order\");",
      "CREATE INDEX \"footer_legal_links_parent_id_idx\" ON \"footer_legal_links\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"footer_legal_links_parent_uuid_idx\" ON \"footer_legal_links\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"footer_legal_links_locales_parent_id_locale_unique\" ON \"footer_legal_links_locales\" USING btree (\"_parent_id\",\"_locale\");"
    ],
    "tables": [
      {
        "name": "pages_blocks_page_header",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "image_id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_page_header",
        "knownIndexes": [
          "pages_blocks_page_header_order_idx",
          "pages_blocks_page_header_parent_id_idx",
          "pages_blocks_page_header_path_idx",
          "pages_blocks_page_header_image_idx"
        ],
        "mapping": "__payload_row_map_0",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_1"
      },
      {
        "name": "pages_blocks_hero",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "button_type",
          "button_url",
          "image_id",
          "show_conditions",
          "season",
          "card_tone",
          "conditions_link_type",
          "conditions_link_url",
          "webcams_link_type",
          "webcams_link_url",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_hero",
        "knownIndexes": [
          "pages_blocks_hero_order_idx",
          "pages_blocks_hero_parent_id_idx",
          "pages_blocks_hero_path_idx",
          "pages_blocks_hero_image_idx"
        ],
        "mapping": "__payload_row_map_2",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_3"
      },
      {
        "name": "pages_blocks_quick_links",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "colors",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_quick_links",
        "knownIndexes": [
          "pages_blocks_quick_links_order_idx",
          "pages_blocks_quick_links_parent_id_idx",
          "pages_blocks_quick_links_path_idx"
        ],
        "mapping": "__payload_row_map_4",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_5"
      },
      {
        "name": "pages_blocks_quick_links_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "icon",
          "color",
          "type",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_quick_links"
          }
        ],
        "key": "public.pages_blocks_quick_links_items",
        "knownIndexes": [
          "pages_blocks_quick_links_items_order_idx",
          "pages_blocks_quick_links_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_6",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_7"
      },
      {
        "name": "pages_blocks_content",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_content",
        "knownIndexes": [
          "pages_blocks_content_order_idx",
          "pages_blocks_content_parent_id_idx",
          "pages_blocks_content_path_idx"
        ],
        "mapping": "__payload_row_map_8",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_9"
      },
      {
        "name": "pages_blocks_cards",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_cards",
        "knownIndexes": [
          "pages_blocks_cards_order_idx",
          "pages_blocks_cards_parent_id_idx",
          "pages_blocks_cards_path_idx"
        ],
        "mapping": "__payload_row_map_10",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_11"
      },
      {
        "name": "pages_blocks_cards_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "link_type",
          "link_url",
          "card_tone",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_cards"
          }
        ],
        "key": "public.pages_blocks_cards_items",
        "knownIndexes": [
          "pages_blocks_cards_items_order_idx",
          "pages_blocks_cards_items_parent_id_idx",
          "pages_blocks_cards_items_image_idx"
        ],
        "mapping": "__payload_row_map_12",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_13"
      },
      {
        "name": "pages_blocks_stats",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "colors",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_stats",
        "knownIndexes": [
          "pages_blocks_stats_order_idx",
          "pages_blocks_stats_parent_id_idx",
          "pages_blocks_stats_path_idx"
        ],
        "mapping": "__payload_row_map_14",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_15"
      },
      {
        "name": "pages_blocks_stats_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "value",
          "color",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_stats"
          }
        ],
        "key": "public.pages_blocks_stats_items",
        "knownIndexes": [
          "pages_blocks_stats_items_order_idx",
          "pages_blocks_stats_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_16",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_17"
      },
      {
        "name": "pages_blocks_quote",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "colors",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_quote",
        "knownIndexes": [
          "pages_blocks_quote_order_idx",
          "pages_blocks_quote_parent_id_idx",
          "pages_blocks_quote_path_idx"
        ],
        "mapping": "__payload_row_map_18",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_19"
      },
      {
        "name": "pages_blocks_quote_quotes",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "icon_id",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_quote"
          }
        ],
        "key": "public.pages_blocks_quote_quotes",
        "knownIndexes": [
          "pages_blocks_quote_quotes_order_idx",
          "pages_blocks_quote_quotes_parent_id_idx",
          "pages_blocks_quote_quotes_icon_idx"
        ],
        "mapping": "__payload_row_map_20",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_21"
      },
      {
        "name": "pages_blocks_gallery",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "full_screen",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_gallery",
        "knownIndexes": [
          "pages_blocks_gallery_order_idx",
          "pages_blocks_gallery_parent_id_idx",
          "pages_blocks_gallery_path_idx"
        ],
        "mapping": "__payload_row_map_22",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_23"
      },
      {
        "name": "pages_blocks_gallery_photos",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "button_type",
          "button_url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_gallery"
          }
        ],
        "key": "public.pages_blocks_gallery_photos",
        "knownIndexes": [
          "pages_blocks_gallery_photos_order_idx",
          "pages_blocks_gallery_photos_parent_id_idx",
          "pages_blocks_gallery_photos_image_idx"
        ],
        "mapping": "__payload_row_map_24",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_25"
      },
      {
        "name": "pages_blocks_video",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "shape",
          "poster_id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_video",
        "knownIndexes": [
          "pages_blocks_video_order_idx",
          "pages_blocks_video_parent_id_idx",
          "pages_blocks_video_path_idx",
          "pages_blocks_video_poster_idx"
        ],
        "mapping": "__payload_row_map_26",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_27"
      },
      {
        "name": "pages_blocks_embed",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "shape",
          "height",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_embed",
        "knownIndexes": [
          "pages_blocks_embed_order_idx",
          "pages_blocks_embed_parent_id_idx",
          "pages_blocks_embed_path_idx"
        ],
        "mapping": "__payload_row_map_28",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_29"
      },
      {
        "name": "pages_blocks_logos",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "size",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_logos",
        "knownIndexes": [
          "pages_blocks_logos_order_idx",
          "pages_blocks_logos_parent_id_idx",
          "pages_blocks_logos_path_idx"
        ],
        "mapping": "__payload_row_map_30",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_31"
      },
      {
        "name": "pages_blocks_logos_logos",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "logo_id",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_logos"
          }
        ],
        "key": "public.pages_blocks_logos_logos",
        "knownIndexes": [
          "pages_blocks_logos_logos_order_idx",
          "pages_blocks_logos_logos_parent_id_idx",
          "pages_blocks_logos_logos_logo_idx"
        ],
        "mapping": "__payload_row_map_32",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_33"
      },
      {
        "name": "pages_blocks_faq",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_faq",
        "knownIndexes": [
          "pages_blocks_faq_order_idx",
          "pages_blocks_faq_parent_id_idx",
          "pages_blocks_faq_path_idx"
        ],
        "mapping": "__payload_row_map_34",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_35"
      },
      {
        "name": "pages_blocks_faq_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_faq"
          }
        ],
        "key": "public.pages_blocks_faq_items",
        "knownIndexes": [
          "pages_blocks_faq_items_order_idx",
          "pages_blocks_faq_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_36",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_37"
      },
      {
        "name": "pages_blocks_contact_details",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "show_directions",
          "show_map",
          "map_link",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_contact_details",
        "knownIndexes": [
          "pages_blocks_contact_details_order_idx",
          "pages_blocks_contact_details_parent_id_idx",
          "pages_blocks_contact_details_path_idx"
        ],
        "mapping": "__payload_row_map_38",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_39"
      },
      {
        "name": "pages_blocks_hotel_booking",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "image_id",
          "image_height",
          "amenity_id",
          "tone",
          "card_tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_hotel_booking",
        "knownIndexes": [
          "pages_blocks_hotel_booking_order_idx",
          "pages_blocks_hotel_booking_parent_id_idx",
          "pages_blocks_hotel_booking_path_idx",
          "pages_blocks_hotel_booking_image_idx",
          "pages_blocks_hotel_booking_amenity_idx"
        ],
        "mapping": "__payload_row_map_40",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_41"
      },
      {
        "name": "pages_blocks_mtn_snow_report",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "season",
          "snow_figures_snow_overnight",
          "snow_figures_snow24h",
          "snow_figures_snow48h",
          "snow_figures_snow7d",
          "snow_figures_snow_season",
          "snow_figures_base_depth",
          "show_timestamps",
          "show_gauges",
          "webcams_link_type",
          "webcams_link_url",
          "lifts_link_type",
          "lifts_link_url",
          "runs_link_type",
          "runs_link_url",
          "trails_link_type",
          "trails_link_url",
          "parks_link_type",
          "parks_link_url",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_snow_report",
        "knownIndexes": [
          "pages_blocks_mtn_snow_report_order_idx",
          "pages_blocks_mtn_snow_report_parent_id_idx",
          "pages_blocks_mtn_snow_report_path_idx"
        ],
        "mapping": "__payload_row_map_42",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_43"
      },
      {
        "name": "pages_blocks_mtn_hours",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "show_regular_hours",
          "show_calendar",
          "show_calendar_events",
          "show_amenity_hours",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_hours",
        "knownIndexes": [
          "pages_blocks_mtn_hours_order_idx",
          "pages_blocks_mtn_hours_parent_id_idx",
          "pages_blocks_mtn_hours_path_idx"
        ],
        "mapping": "__payload_row_map_44",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_45"
      },
      {
        "name": "pages_blocks_mtn_hours_amenities",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "amenity",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_hours"
          }
        ],
        "key": "public.pages_blocks_mtn_hours_amenities",
        "knownIndexes": [
          "pages_blocks_mtn_hours_amenities_order_idx",
          "pages_blocks_mtn_hours_amenities_parent_id_idx"
        ],
        "mapping": "__payload_row_map_46",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_47"
      },
      {
        "name": "pages_blocks_mtn_trail_map",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "kind",
          "trail_map",
          "image_id",
          "download_id",
          "height",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_trail_map",
        "knownIndexes": [
          "pages_blocks_mtn_trail_map_order_idx",
          "pages_blocks_mtn_trail_map_parent_id_idx",
          "pages_blocks_mtn_trail_map_path_idx",
          "pages_blocks_mtn_trail_map_image_idx",
          "pages_blocks_mtn_trail_map_download_idx"
        ],
        "mapping": "__payload_row_map_48",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_49"
      },
      {
        "name": "pages_blocks_mtn_webcam",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "all_webcams",
          "daylight",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_webcam",
        "knownIndexes": [
          "pages_blocks_mtn_webcam_order_idx",
          "pages_blocks_mtn_webcam_parent_id_idx",
          "pages_blocks_mtn_webcam_path_idx"
        ],
        "mapping": "__payload_row_map_50",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_51"
      },
      {
        "name": "pages_blocks_mtn_webcam_cameras",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "kind",
          "webcam",
          "image_url",
          "elevation",
          "elevation_unit",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_webcam"
          }
        ],
        "key": "public.pages_blocks_mtn_webcam_cameras",
        "knownIndexes": [
          "pages_blocks_mtn_webcam_cameras_order_idx",
          "pages_blocks_mtn_webcam_cameras_parent_id_idx"
        ],
        "mapping": "__payload_row_map_52",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_53"
      },
      {
        "name": "pages_blocks_mtn_highlights",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "kind",
          "show_area",
          "show_features",
          "card_layout",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_highlights",
        "knownIndexes": [
          "pages_blocks_mtn_highlights_order_idx",
          "pages_blocks_mtn_highlights_parent_id_idx",
          "pages_blocks_mtn_highlights_path_idx"
        ],
        "mapping": "__payload_row_map_54",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_55"
      },
      {
        "name": "pages_blocks_mtn_highlights_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "entity",
          "image_id",
          "card_tone",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_highlights"
          }
        ],
        "key": "public.pages_blocks_mtn_highlights_items",
        "knownIndexes": [
          "pages_blocks_mtn_highlights_items_order_idx",
          "pages_blocks_mtn_highlights_items_parent_id_idx",
          "pages_blocks_mtn_highlights_items_image_idx"
        ],
        "mapping": "__payload_row_map_56",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_57"
      },
      {
        "name": "pages_blocks_mtn_parking_status",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_parking_status",
        "knownIndexes": [
          "pages_blocks_mtn_parking_status_order_idx",
          "pages_blocks_mtn_parking_status_parent_id_idx",
          "pages_blocks_mtn_parking_status_path_idx"
        ],
        "mapping": "__payload_row_map_58",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_59"
      },
      {
        "name": "pages_blocks_news_feed",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "limit",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_news_feed",
        "knownIndexes": [
          "pages_blocks_news_feed_order_idx",
          "pages_blocks_news_feed_parent_id_idx",
          "pages_blocks_news_feed_path_idx"
        ],
        "mapping": "__payload_row_map_60",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_61"
      },
      {
        "name": "pages_blocks_events_list",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "limit",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_events_list",
        "knownIndexes": [
          "pages_blocks_events_list_order_idx",
          "pages_blocks_events_list_parent_id_idx",
          "pages_blocks_events_list_path_idx"
        ],
        "mapping": "__payload_row_map_62",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_63"
      },
      {
        "name": "pages_blocks_amenities_directory",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_amenities_directory",
        "knownIndexes": [
          "pages_blocks_amenities_directory_order_idx",
          "pages_blocks_amenities_directory_parent_id_idx",
          "pages_blocks_amenities_directory_path_idx"
        ],
        "mapping": "__payload_row_map_64",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_65"
      },
      {
        "name": "pages_blocks_pricing_table",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "category",
          "card_tone",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_pricing_table",
        "knownIndexes": [
          "pages_blocks_pricing_table_order_idx",
          "pages_blocks_pricing_table_parent_id_idx",
          "pages_blocks_pricing_table_path_idx"
        ],
        "mapping": "__payload_row_map_66",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_67"
      },
      {
        "name": "pages_blocks_programs_list",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "category",
          "audience",
          "sport",
          "season",
          "card_tone",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_programs_list",
        "knownIndexes": [
          "pages_blocks_programs_list_order_idx",
          "pages_blocks_programs_list_parent_id_idx",
          "pages_blocks_programs_list_path_idx"
        ],
        "mapping": "__payload_row_map_68",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_69"
      },
      {
        "name": "pages_blocks_jobs_list",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_jobs_list",
        "knownIndexes": [
          "pages_blocks_jobs_list_order_idx",
          "pages_blocks_jobs_list_parent_id_idx",
          "pages_blocks_jobs_list_path_idx"
        ],
        "mapping": "__payload_row_map_70",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_71"
      },
      {
        "name": "pages_blocks_newsletter_signup",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "image_id",
          "image_height",
          "action_url",
          "email_field_name",
          "tone",
          "card_tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_newsletter_signup",
        "knownIndexes": [
          "pages_blocks_newsletter_signup_order_idx",
          "pages_blocks_newsletter_signup_parent_id_idx",
          "pages_blocks_newsletter_signup_path_idx",
          "pages_blocks_newsletter_signup_image_idx"
        ],
        "mapping": "__payload_row_map_72",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_73"
      },
      {
        "name": "pages_blocks_mtn_powder_alerts",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "image_id",
          "image_height",
          "tone",
          "card_tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_mtn_powder_alerts",
        "knownIndexes": [
          "pages_blocks_mtn_powder_alerts_order_idx",
          "pages_blocks_mtn_powder_alerts_parent_id_idx",
          "pages_blocks_mtn_powder_alerts_path_idx",
          "pages_blocks_mtn_powder_alerts_image_idx"
        ],
        "mapping": "__payload_row_map_74",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_75"
      },
      {
        "name": "events_repeat_skip",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "date",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.events_repeat_skip",
        "knownIndexes": [
          "events_repeat_skip_order_idx",
          "events_repeat_skip_parent_id_idx"
        ],
        "mapping": "__payload_row_map_76",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_77"
      },
      {
        "name": "amenities_blocks_cards",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.amenities_blocks_cards",
        "knownIndexes": [
          "amenities_blocks_cards_order_idx",
          "amenities_blocks_cards_parent_id_idx",
          "amenities_blocks_cards_path_idx"
        ],
        "mapping": "__payload_row_map_78",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_79"
      },
      {
        "name": "amenities_blocks_cards_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "link_type",
          "link_url",
          "card_tone",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_cards"
          }
        ],
        "key": "public.amenities_blocks_cards_items",
        "knownIndexes": [
          "amenities_blocks_cards_items_order_idx",
          "amenities_blocks_cards_items_parent_id_idx",
          "amenities_blocks_cards_items_image_idx"
        ],
        "mapping": "__payload_row_map_80",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_81"
      },
      {
        "name": "amenities_blocks_quote",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "colors",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.amenities_blocks_quote",
        "knownIndexes": [
          "amenities_blocks_quote_order_idx",
          "amenities_blocks_quote_parent_id_idx",
          "amenities_blocks_quote_path_idx"
        ],
        "mapping": "__payload_row_map_82",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_83"
      },
      {
        "name": "amenities_blocks_quote_quotes",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "icon_id",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_quote"
          }
        ],
        "key": "public.amenities_blocks_quote_quotes",
        "knownIndexes": [
          "amenities_blocks_quote_quotes_order_idx",
          "amenities_blocks_quote_quotes_parent_id_idx",
          "amenities_blocks_quote_quotes_icon_idx"
        ],
        "mapping": "__payload_row_map_84",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_85"
      },
      {
        "name": "amenities_blocks_gallery",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "full_screen",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.amenities_blocks_gallery",
        "knownIndexes": [
          "amenities_blocks_gallery_order_idx",
          "amenities_blocks_gallery_parent_id_idx",
          "amenities_blocks_gallery_path_idx"
        ],
        "mapping": "__payload_row_map_86",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_87"
      },
      {
        "name": "amenities_blocks_gallery_photos",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "button_type",
          "button_url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_gallery"
          }
        ],
        "key": "public.amenities_blocks_gallery_photos",
        "knownIndexes": [
          "amenities_blocks_gallery_photos_order_idx",
          "amenities_blocks_gallery_photos_parent_id_idx",
          "amenities_blocks_gallery_photos_image_idx"
        ],
        "mapping": "__payload_row_map_88",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_89"
      },
      {
        "name": "amenities_blocks_video",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "shape",
          "poster_id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.amenities_blocks_video",
        "knownIndexes": [
          "amenities_blocks_video_order_idx",
          "amenities_blocks_video_parent_id_idx",
          "amenities_blocks_video_path_idx",
          "amenities_blocks_video_poster_idx"
        ],
        "mapping": "__payload_row_map_90",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_91"
      },
      {
        "name": "amenities_blocks_faq",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.amenities_blocks_faq",
        "knownIndexes": [
          "amenities_blocks_faq_order_idx",
          "amenities_blocks_faq_parent_id_idx",
          "amenities_blocks_faq_path_idx"
        ],
        "mapping": "__payload_row_map_92",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_93"
      },
      {
        "name": "amenities_blocks_faq_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_faq"
          }
        ],
        "key": "public.amenities_blocks_faq_items",
        "knownIndexes": [
          "amenities_blocks_faq_items_order_idx",
          "amenities_blocks_faq_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_94",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_95"
      },
      {
        "name": "amenities_blocks_programs_list",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "category",
          "audience",
          "sport",
          "season",
          "card_tone",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.amenities_blocks_programs_list",
        "knownIndexes": [
          "amenities_blocks_programs_list_order_idx",
          "amenities_blocks_programs_list_parent_id_idx",
          "amenities_blocks_programs_list_path_idx"
        ],
        "mapping": "__payload_row_map_96",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_97"
      },
      {
        "name": "programs_prices",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "amount",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_prices",
        "knownIndexes": [
          "programs_prices_order_idx",
          "programs_prices_parent_id_idx"
        ],
        "mapping": "__payload_row_map_98",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_99"
      },
      {
        "name": "programs_blocks_cards",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_blocks_cards",
        "knownIndexes": [
          "programs_blocks_cards_order_idx",
          "programs_blocks_cards_parent_id_idx",
          "programs_blocks_cards_path_idx"
        ],
        "mapping": "__payload_row_map_100",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_101"
      },
      {
        "name": "programs_blocks_cards_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "link_type",
          "link_url",
          "card_tone",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_cards"
          }
        ],
        "key": "public.programs_blocks_cards_items",
        "knownIndexes": [
          "programs_blocks_cards_items_order_idx",
          "programs_blocks_cards_items_parent_id_idx",
          "programs_blocks_cards_items_image_idx"
        ],
        "mapping": "__payload_row_map_102",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_103"
      },
      {
        "name": "programs_blocks_quote",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "colors",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_blocks_quote",
        "knownIndexes": [
          "programs_blocks_quote_order_idx",
          "programs_blocks_quote_parent_id_idx",
          "programs_blocks_quote_path_idx"
        ],
        "mapping": "__payload_row_map_104",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_105"
      },
      {
        "name": "programs_blocks_quote_quotes",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "icon_id",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_quote"
          }
        ],
        "key": "public.programs_blocks_quote_quotes",
        "knownIndexes": [
          "programs_blocks_quote_quotes_order_idx",
          "programs_blocks_quote_quotes_parent_id_idx",
          "programs_blocks_quote_quotes_icon_idx"
        ],
        "mapping": "__payload_row_map_106",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_107"
      },
      {
        "name": "programs_blocks_gallery",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "full_screen",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_blocks_gallery",
        "knownIndexes": [
          "programs_blocks_gallery_order_idx",
          "programs_blocks_gallery_parent_id_idx",
          "programs_blocks_gallery_path_idx"
        ],
        "mapping": "__payload_row_map_108",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_109"
      },
      {
        "name": "programs_blocks_gallery_photos",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "button_type",
          "button_url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_gallery"
          }
        ],
        "key": "public.programs_blocks_gallery_photos",
        "knownIndexes": [
          "programs_blocks_gallery_photos_order_idx",
          "programs_blocks_gallery_photos_parent_id_idx",
          "programs_blocks_gallery_photos_image_idx"
        ],
        "mapping": "__payload_row_map_110",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_111"
      },
      {
        "name": "programs_blocks_video",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "shape",
          "poster_id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_blocks_video",
        "knownIndexes": [
          "programs_blocks_video_order_idx",
          "programs_blocks_video_parent_id_idx",
          "programs_blocks_video_path_idx",
          "programs_blocks_video_poster_idx"
        ],
        "mapping": "__payload_row_map_112",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_113"
      },
      {
        "name": "programs_blocks_faq",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_blocks_faq",
        "knownIndexes": [
          "programs_blocks_faq_order_idx",
          "programs_blocks_faq_parent_id_idx",
          "programs_blocks_faq_path_idx"
        ],
        "mapping": "__payload_row_map_114",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_115"
      },
      {
        "name": "programs_blocks_faq_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_faq"
          }
        ],
        "key": "public.programs_blocks_faq_items",
        "knownIndexes": [
          "programs_blocks_faq_items_order_idx",
          "programs_blocks_faq_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_116",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_117"
      },
      {
        "name": "programs_blocks_programs_list",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "category",
          "audience",
          "sport",
          "season",
          "card_tone",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.programs_blocks_programs_list",
        "knownIndexes": [
          "programs_blocks_programs_list_order_idx",
          "programs_blocks_programs_list_parent_id_idx",
          "programs_blocks_programs_list_path_idx"
        ],
        "mapping": "__payload_row_map_118",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_119"
      },
      {
        "name": "products_prices",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "amount",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.products_prices",
        "knownIndexes": [
          "products_prices_order_idx",
          "products_prices_parent_id_idx"
        ],
        "mapping": "__payload_row_map_120",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_121"
      },
      {
        "name": "products_features",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.products_features",
        "knownIndexes": [
          "products_features_order_idx",
          "products_features_parent_id_idx"
        ],
        "mapping": "__payload_row_map_122",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_123"
      },
      {
        "name": "users_sessions",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "created_at",
          "expires_at",
          "refresh_count",
          "refreshed_at",
          "label",
          "type",
          "metadata",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.users_sessions",
        "knownIndexes": [
          "users_sessions_order_idx",
          "users_sessions_parent_id_idx"
        ],
        "mapping": "__payload_row_map_124",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_125"
      },
      {
        "name": "site_settings_social",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "platform",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.site_settings_social",
        "knownIndexes": [
          "site_settings_social_order_idx",
          "site_settings_social_parent_id_idx"
        ],
        "mapping": "__payload_row_map_126",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_127"
      },
      {
        "name": "header_nav_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "show_in",
          "type",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.header_nav_items",
        "knownIndexes": [
          "header_nav_items_order_idx",
          "header_nav_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_128",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_129"
      },
      {
        "name": "header_nav_items_children",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "show_in",
          "type",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.header_nav_items"
          }
        ],
        "key": "public.header_nav_items_children",
        "knownIndexes": [
          "header_nav_items_children_order_idx",
          "header_nav_items_children_parent_id_idx"
        ],
        "mapping": "__payload_row_map_130",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_131"
      },
      {
        "name": "footer_blocks_logos",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "size",
          "tone",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.footer_blocks_logos",
        "knownIndexes": [
          "footer_blocks_logos_order_idx",
          "footer_blocks_logos_parent_id_idx",
          "footer_blocks_logos_path_idx"
        ],
        "mapping": "__payload_row_map_132",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_133"
      },
      {
        "name": "footer_blocks_logos_logos",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "logo_id",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.footer_blocks_logos"
          }
        ],
        "key": "public.footer_blocks_logos_logos",
        "knownIndexes": [
          "footer_blocks_logos_logos_order_idx",
          "footer_blocks_logos_logos_parent_id_idx",
          "footer_blocks_logos_logos_logo_idx"
        ],
        "mapping": "__payload_row_map_134",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_135"
      },
      {
        "name": "footer_nav_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "type",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.footer_nav_items",
        "knownIndexes": [
          "footer_nav_items_order_idx",
          "footer_nav_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_136",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_137"
      },
      {
        "name": "footer_nav_items_children",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "type",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.footer_nav_items"
          }
        ],
        "key": "public.footer_nav_items_children",
        "knownIndexes": [
          "footer_nav_items_children_order_idx",
          "footer_nav_items_children_parent_id_idx"
        ],
        "mapping": "__payload_row_map_138",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_139"
      },
      {
        "name": "footer_legal_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "type",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.footer_legal_links",
        "knownIndexes": [
          "footer_legal_links_order_idx",
          "footer_legal_links_parent_id_idx"
        ],
        "mapping": "__payload_row_map_140",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_141"
      },
      {
        "name": "pages_blocks_page_header_locales",
        "columns": [
          "heading",
          "subheading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_page_header"
          }
        ],
        "key": "public.pages_blocks_page_header_locales",
        "knownIndexes": [
          "pages_blocks_page_header_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_142",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_143"
      },
      {
        "name": "pages_blocks_hero_snow_metrics",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_hero"
          }
        ],
        "key": "public.pages_blocks_hero_snow_metrics",
        "knownIndexes": [
          "pages_blocks_hero_snow_metrics_order_idx",
          "pages_blocks_hero_snow_metrics_parent_idx"
        ],
        "mapping": "__payload_row_map_144",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_145"
      },
      {
        "name": "pages_blocks_hero_open_metrics",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_hero"
          }
        ],
        "key": "public.pages_blocks_hero_open_metrics",
        "knownIndexes": [
          "pages_blocks_hero_open_metrics_order_idx",
          "pages_blocks_hero_open_metrics_parent_idx"
        ],
        "mapping": "__payload_row_map_146",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_147"
      },
      {
        "name": "pages_blocks_hero_locales",
        "columns": [
          "heading",
          "subheading",
          "button_label",
          "conditions_link_label",
          "webcams_link_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_hero"
          }
        ],
        "key": "public.pages_blocks_hero_locales",
        "knownIndexes": [
          "pages_blocks_hero_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_148",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_149"
      },
      {
        "name": "pages_blocks_quick_links_items_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_quick_links_items"
          }
        ],
        "key": "public.pages_blocks_quick_links_items_locales",
        "knownIndexes": [
          "pages_blocks_quick_links_items_locales_parent_id_locale_uniq"
        ],
        "mapping": "__payload_row_map_150",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_151"
      },
      {
        "name": "pages_blocks_quick_links_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_quick_links"
          }
        ],
        "key": "public.pages_blocks_quick_links_locales",
        "knownIndexes": [
          "pages_blocks_quick_links_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_152",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_153"
      },
      {
        "name": "pages_blocks_content_locales",
        "columns": [
          "rich_text",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_content"
          }
        ],
        "key": "public.pages_blocks_content_locales",
        "knownIndexes": [
          "pages_blocks_content_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_154",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_155"
      },
      {
        "name": "pages_blocks_cards_items_locales",
        "columns": [
          "badge",
          "title",
          "content",
          "link_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_cards_items"
          }
        ],
        "key": "public.pages_blocks_cards_items_locales",
        "knownIndexes": [
          "pages_blocks_cards_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_156",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_157"
      },
      {
        "name": "pages_blocks_stats_items_locales",
        "columns": [
          "unit",
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_stats_items"
          }
        ],
        "key": "public.pages_blocks_stats_items_locales",
        "knownIndexes": [
          "pages_blocks_stats_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_158",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_159"
      },
      {
        "name": "pages_blocks_stats_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_stats"
          }
        ],
        "key": "public.pages_blocks_stats_locales",
        "knownIndexes": [
          "pages_blocks_stats_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_160",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_161"
      },
      {
        "name": "pages_blocks_quote_quotes_locales",
        "columns": [
          "quote",
          "detail",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_quote_quotes"
          }
        ],
        "key": "public.pages_blocks_quote_quotes_locales",
        "knownIndexes": [
          "pages_blocks_quote_quotes_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_162",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_163"
      },
      {
        "name": "pages_blocks_quote_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_quote"
          }
        ],
        "key": "public.pages_blocks_quote_locales",
        "knownIndexes": [
          "pages_blocks_quote_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_164",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_165"
      },
      {
        "name": "pages_blocks_gallery_photos_locales",
        "columns": [
          "title",
          "description",
          "button_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_gallery_photos"
          }
        ],
        "key": "public.pages_blocks_gallery_photos_locales",
        "knownIndexes": [
          "pages_blocks_gallery_photos_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_166",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_167"
      },
      {
        "name": "pages_blocks_gallery_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_gallery"
          }
        ],
        "key": "public.pages_blocks_gallery_locales",
        "knownIndexes": [
          "pages_blocks_gallery_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_168",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_169"
      },
      {
        "name": "pages_blocks_video_locales",
        "columns": [
          "heading",
          "url",
          "caption",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_video"
          }
        ],
        "key": "public.pages_blocks_video_locales",
        "knownIndexes": [
          "pages_blocks_video_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_170",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_171"
      },
      {
        "name": "pages_blocks_embed_allow",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_embed"
          }
        ],
        "key": "public.pages_blocks_embed_allow",
        "knownIndexes": [
          "pages_blocks_embed_allow_order_idx",
          "pages_blocks_embed_allow_parent_idx"
        ],
        "mapping": "__payload_row_map_172",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_173"
      },
      {
        "name": "pages_blocks_embed_locales",
        "columns": [
          "heading",
          "url",
          "title",
          "caption",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_embed"
          }
        ],
        "key": "public.pages_blocks_embed_locales",
        "knownIndexes": [
          "pages_blocks_embed_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_174",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_175"
      },
      {
        "name": "pages_blocks_logos_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_logos"
          }
        ],
        "key": "public.pages_blocks_logos_locales",
        "knownIndexes": [
          "pages_blocks_logos_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_176",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_177"
      },
      {
        "name": "pages_blocks_faq_items_locales",
        "columns": [
          "question",
          "answer",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_faq_items"
          }
        ],
        "key": "public.pages_blocks_faq_items_locales",
        "knownIndexes": [
          "pages_blocks_faq_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_178",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_179"
      },
      {
        "name": "pages_blocks_faq_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_faq"
          }
        ],
        "key": "public.pages_blocks_faq_locales",
        "knownIndexes": [
          "pages_blocks_faq_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_180",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_181"
      },
      {
        "name": "pages_blocks_contact_details_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_contact_details"
          }
        ],
        "key": "public.pages_blocks_contact_details_locales",
        "knownIndexes": [
          "pages_blocks_contact_details_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_182",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_183"
      },
      {
        "name": "pages_blocks_hotel_booking_locales",
        "columns": [
          "heading",
          "body",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_hotel_booking"
          }
        ],
        "key": "public.pages_blocks_hotel_booking_locales",
        "knownIndexes": [
          "pages_blocks_hotel_booking_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_184",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_185"
      },
      {
        "name": "pages_blocks_mtn_snow_report_sections",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_mtn_snow_report"
          }
        ],
        "key": "public.pages_blocks_mtn_snow_report_sections",
        "knownIndexes": [
          "pages_blocks_mtn_snow_report_sections_order_idx",
          "pages_blocks_mtn_snow_report_sections_parent_idx"
        ],
        "mapping": "__payload_row_map_186",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_187"
      },
      {
        "name": "pages_blocks_mtn_snow_report_locales",
        "columns": [
          "webcams_link_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_snow_report"
          }
        ],
        "key": "public.pages_blocks_mtn_snow_report_locales",
        "knownIndexes": [
          "pages_blocks_mtn_snow_report_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_188",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_189"
      },
      {
        "name": "pages_blocks_mtn_trail_map_locales",
        "columns": [
          "name",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_trail_map"
          }
        ],
        "key": "public.pages_blocks_mtn_trail_map_locales",
        "knownIndexes": [
          "pages_blocks_mtn_trail_map_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_190",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_191"
      },
      {
        "name": "pages_blocks_mtn_webcam_cameras_locales",
        "columns": [
          "name",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_webcam_cameras"
          }
        ],
        "key": "public.pages_blocks_mtn_webcam_cameras_locales",
        "knownIndexes": [
          "pages_blocks_mtn_webcam_cameras_locales_parent_id_locale_uni"
        ],
        "mapping": "__payload_row_map_192",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_193"
      },
      {
        "name": "pages_blocks_mtn_highlights_items_locales",
        "columns": [
          "content",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_highlights_items"
          }
        ],
        "key": "public.pages_blocks_mtn_highlights_items_locales",
        "knownIndexes": [
          "pages_blocks_mtn_highlights_items_locales_parent_id_locale_u"
        ],
        "mapping": "__payload_row_map_194",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_195"
      },
      {
        "name": "pages_blocks_mtn_highlights_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_highlights"
          }
        ],
        "key": "public.pages_blocks_mtn_highlights_locales",
        "knownIndexes": [
          "pages_blocks_mtn_highlights_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_196",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_197"
      },
      {
        "name": "pages_blocks_mtn_parking_status_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_parking_status"
          }
        ],
        "key": "public.pages_blocks_mtn_parking_status_locales",
        "knownIndexes": [
          "pages_blocks_mtn_parking_status_locales_parent_id_locale_uni"
        ],
        "mapping": "__payload_row_map_198",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_199"
      },
      {
        "name": "pages_blocks_news_feed_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_news_feed"
          }
        ],
        "key": "public.pages_blocks_news_feed_locales",
        "knownIndexes": [
          "pages_blocks_news_feed_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_200",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_201"
      },
      {
        "name": "pages_blocks_events_list_categories",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_events_list"
          }
        ],
        "key": "public.pages_blocks_events_list_categories",
        "knownIndexes": [
          "pages_blocks_events_list_categories_order_idx",
          "pages_blocks_events_list_categories_parent_idx"
        ],
        "mapping": "__payload_row_map_202",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_203"
      },
      {
        "name": "pages_blocks_events_list_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_events_list"
          }
        ],
        "key": "public.pages_blocks_events_list_locales",
        "knownIndexes": [
          "pages_blocks_events_list_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_204",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_205"
      },
      {
        "name": "pages_blocks_amenities_directory_categories",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_amenities_directory"
          }
        ],
        "key": "public.pages_blocks_amenities_directory_categories",
        "knownIndexes": [
          "pages_blocks_amenities_directory_categories_order_idx",
          "pages_blocks_amenities_directory_categories_parent_idx"
        ],
        "mapping": "__payload_row_map_206",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_207"
      },
      {
        "name": "pages_blocks_amenities_directory_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_amenities_directory"
          }
        ],
        "key": "public.pages_blocks_amenities_directory_locales",
        "knownIndexes": [
          "pages_blocks_amenities_directory_locales_parent_id_locale_un"
        ],
        "mapping": "__payload_row_map_208",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_209"
      },
      {
        "name": "pages_blocks_pricing_table_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_pricing_table"
          }
        ],
        "key": "public.pages_blocks_pricing_table_locales",
        "knownIndexes": [
          "pages_blocks_pricing_table_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_210",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_211"
      },
      {
        "name": "pages_blocks_programs_list_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_programs_list"
          }
        ],
        "key": "public.pages_blocks_programs_list_locales",
        "knownIndexes": [
          "pages_blocks_programs_list_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_212",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_213"
      },
      {
        "name": "pages_blocks_jobs_list_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_jobs_list"
          }
        ],
        "key": "public.pages_blocks_jobs_list_locales",
        "knownIndexes": [
          "pages_blocks_jobs_list_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_214",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_215"
      },
      {
        "name": "pages_blocks_newsletter_signup_locales",
        "columns": [
          "heading",
          "body",
          "button_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_newsletter_signup"
          }
        ],
        "key": "public.pages_blocks_newsletter_signup_locales",
        "knownIndexes": [
          "pages_blocks_newsletter_signup_locales_parent_id_locale_uniq"
        ],
        "mapping": "__payload_row_map_216",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_217"
      },
      {
        "name": "pages_blocks_mtn_powder_alerts_thresholds",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_mtn_powder_alerts"
          }
        ],
        "key": "public.pages_blocks_mtn_powder_alerts_thresholds",
        "knownIndexes": [
          "pages_blocks_mtn_powder_alerts_thresholds_order_idx",
          "pages_blocks_mtn_powder_alerts_thresholds_parent_idx"
        ],
        "mapping": "__payload_row_map_218",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_219"
      },
      {
        "name": "pages_blocks_mtn_powder_alerts_countries",
        "columns": [
          "order",
          "parent_id",
          "value",
          "id"
        ],
        "foreignKeys": [
          {
            "column": "parent_id",
            "target": "public.pages_blocks_mtn_powder_alerts"
          }
        ],
        "key": "public.pages_blocks_mtn_powder_alerts_countries",
        "knownIndexes": [
          "pages_blocks_mtn_powder_alerts_countries_order_idx",
          "pages_blocks_mtn_powder_alerts_countries_parent_idx"
        ],
        "mapping": "__payload_row_map_220",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_221"
      },
      {
        "name": "pages_blocks_mtn_powder_alerts_locales",
        "columns": [
          "heading",
          "body",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_mtn_powder_alerts"
          }
        ],
        "key": "public.pages_blocks_mtn_powder_alerts_locales",
        "knownIndexes": [
          "pages_blocks_mtn_powder_alerts_locales_parent_id_locale_uniq"
        ],
        "mapping": "__payload_row_map_222",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_223"
      },
      {
        "name": "amenities_blocks_cards_items_locales",
        "columns": [
          "badge",
          "title",
          "content",
          "link_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_cards_items"
          }
        ],
        "key": "public.amenities_blocks_cards_items_locales",
        "knownIndexes": [
          "amenities_blocks_cards_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_224",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_225"
      },
      {
        "name": "amenities_blocks_quote_quotes_locales",
        "columns": [
          "quote",
          "detail",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_quote_quotes"
          }
        ],
        "key": "public.amenities_blocks_quote_quotes_locales",
        "knownIndexes": [
          "amenities_blocks_quote_quotes_locales_parent_id_locale_uniqu"
        ],
        "mapping": "__payload_row_map_226",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_227"
      },
      {
        "name": "amenities_blocks_quote_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_quote"
          }
        ],
        "key": "public.amenities_blocks_quote_locales",
        "knownIndexes": [
          "amenities_blocks_quote_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_228",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_229"
      },
      {
        "name": "amenities_blocks_gallery_photos_locales",
        "columns": [
          "title",
          "description",
          "button_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_gallery_photos"
          }
        ],
        "key": "public.amenities_blocks_gallery_photos_locales",
        "knownIndexes": [
          "amenities_blocks_gallery_photos_locales_parent_id_locale_uni"
        ],
        "mapping": "__payload_row_map_230",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_231"
      },
      {
        "name": "amenities_blocks_gallery_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_gallery"
          }
        ],
        "key": "public.amenities_blocks_gallery_locales",
        "knownIndexes": [
          "amenities_blocks_gallery_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_232",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_233"
      },
      {
        "name": "amenities_blocks_video_locales",
        "columns": [
          "heading",
          "url",
          "caption",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_video"
          }
        ],
        "key": "public.amenities_blocks_video_locales",
        "knownIndexes": [
          "amenities_blocks_video_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_234",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_235"
      },
      {
        "name": "amenities_blocks_faq_items_locales",
        "columns": [
          "question",
          "answer",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_faq_items"
          }
        ],
        "key": "public.amenities_blocks_faq_items_locales",
        "knownIndexes": [
          "amenities_blocks_faq_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_236",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_237"
      },
      {
        "name": "amenities_blocks_faq_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_faq"
          }
        ],
        "key": "public.amenities_blocks_faq_locales",
        "knownIndexes": [
          "amenities_blocks_faq_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_238",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_239"
      },
      {
        "name": "amenities_blocks_programs_list_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.amenities_blocks_programs_list"
          }
        ],
        "key": "public.amenities_blocks_programs_list_locales",
        "knownIndexes": [
          "amenities_blocks_programs_list_locales_parent_id_locale_uniq"
        ],
        "mapping": "__payload_row_map_240",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_241"
      },
      {
        "name": "programs_prices_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_prices"
          }
        ],
        "key": "public.programs_prices_locales",
        "knownIndexes": [
          "programs_prices_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_242",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_243"
      },
      {
        "name": "programs_blocks_cards_items_locales",
        "columns": [
          "badge",
          "title",
          "content",
          "link_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_cards_items"
          }
        ],
        "key": "public.programs_blocks_cards_items_locales",
        "knownIndexes": [
          "programs_blocks_cards_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_244",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_245"
      },
      {
        "name": "programs_blocks_quote_quotes_locales",
        "columns": [
          "quote",
          "detail",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_quote_quotes"
          }
        ],
        "key": "public.programs_blocks_quote_quotes_locales",
        "knownIndexes": [
          "programs_blocks_quote_quotes_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_246",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_247"
      },
      {
        "name": "programs_blocks_quote_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_quote"
          }
        ],
        "key": "public.programs_blocks_quote_locales",
        "knownIndexes": [
          "programs_blocks_quote_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_248",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_249"
      },
      {
        "name": "programs_blocks_gallery_photos_locales",
        "columns": [
          "title",
          "description",
          "button_label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_gallery_photos"
          }
        ],
        "key": "public.programs_blocks_gallery_photos_locales",
        "knownIndexes": [
          "programs_blocks_gallery_photos_locales_parent_id_locale_uniq"
        ],
        "mapping": "__payload_row_map_250",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_251"
      },
      {
        "name": "programs_blocks_gallery_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_gallery"
          }
        ],
        "key": "public.programs_blocks_gallery_locales",
        "knownIndexes": [
          "programs_blocks_gallery_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_252",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_253"
      },
      {
        "name": "programs_blocks_video_locales",
        "columns": [
          "heading",
          "url",
          "caption",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_video"
          }
        ],
        "key": "public.programs_blocks_video_locales",
        "knownIndexes": [
          "programs_blocks_video_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_254",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_255"
      },
      {
        "name": "programs_blocks_faq_items_locales",
        "columns": [
          "question",
          "answer",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_faq_items"
          }
        ],
        "key": "public.programs_blocks_faq_items_locales",
        "knownIndexes": [
          "programs_blocks_faq_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_256",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_257"
      },
      {
        "name": "programs_blocks_faq_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_faq"
          }
        ],
        "key": "public.programs_blocks_faq_locales",
        "knownIndexes": [
          "programs_blocks_faq_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_258",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_259"
      },
      {
        "name": "programs_blocks_programs_list_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.programs_blocks_programs_list"
          }
        ],
        "key": "public.programs_blocks_programs_list_locales",
        "knownIndexes": [
          "programs_blocks_programs_list_locales_parent_id_locale_uniqu"
        ],
        "mapping": "__payload_row_map_260",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_261"
      },
      {
        "name": "products_prices_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.products_prices"
          }
        ],
        "key": "public.products_prices_locales",
        "knownIndexes": [
          "products_prices_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_262",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_263"
      },
      {
        "name": "products_features_locales",
        "columns": [
          "text",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.products_features"
          }
        ],
        "key": "public.products_features_locales",
        "knownIndexes": [
          "products_features_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_264",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_265"
      },
      {
        "name": "header_nav_items_children_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.header_nav_items_children"
          }
        ],
        "key": "public.header_nav_items_children_locales",
        "knownIndexes": [
          "header_nav_items_children_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_266",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_267"
      },
      {
        "name": "header_nav_items_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.header_nav_items"
          }
        ],
        "key": "public.header_nav_items_locales",
        "knownIndexes": [
          "header_nav_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_268",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_269"
      },
      {
        "name": "footer_blocks_logos_locales",
        "columns": [
          "heading",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.footer_blocks_logos"
          }
        ],
        "key": "public.footer_blocks_logos_locales",
        "knownIndexes": [
          "footer_blocks_logos_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_270",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_271"
      },
      {
        "name": "footer_nav_items_children_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.footer_nav_items_children"
          }
        ],
        "key": "public.footer_nav_items_children_locales",
        "knownIndexes": [
          "footer_nav_items_children_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_272",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_273"
      },
      {
        "name": "footer_nav_items_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.footer_nav_items"
          }
        ],
        "key": "public.footer_nav_items_locales",
        "knownIndexes": [
          "footer_nav_items_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_274",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_275"
      },
      {
        "name": "footer_legal_links_locales",
        "columns": [
          "label",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.footer_legal_links"
          }
        ],
        "key": "public.footer_legal_links_locales",
        "knownIndexes": [
          "footer_legal_links_locales_parent_id_locale_unique"
        ],
        "mapping": "__payload_row_map_276",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_277"
      }
    ]
  } })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}
