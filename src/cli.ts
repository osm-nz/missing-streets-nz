import { type Config, getNameCode, run } from '@osm-conflation-engine/cli';
import type { LineString, MultiLineString } from 'geojson';
import { linzFile, outFolder } from './const.js';
import type { RoadProperties } from './preprocessLinzData.js';

export const NAME_KEYS = [
  'name',
  'alt_name',
  'old_name',
  'official_name',
  'not:name',
];

const config: Config = {
  $schema:
    'https://unpkg.com/@osm-conflation-engine/cli/dist/config.schema.json',
  metadata: {
    project_id: 'NZ-streets',
    name: 'NZ Missing Streets',
    description:
      'Finds streets which are in the LINZ dataset, but missing in OpenStreetMap',
    region: 'NZ',
    wiki_page: 'https://osm.wiki/New_Zealand/Missing_Streets',
    license_waiver_url: 'https://osm.wiki/File:LINZ_OSM-CC-4.0_waiver.pdf',
    image_url:
      'https://upload.wikimedia.org/wikipedia/commons/d/d3/Hicks_Bay%2C_East_Coast%2C_New_Zealand%2C_13th._Dec._2010_-_Flickr_-_PhillipC.jpg',
    default_imagery: 'LINZ_NZ_Aerial_Imagery',
    default_imagery_overlays: [
      'linz-50772-parcels-overlay-transparent',
      'linz-123110-roads-overlay',
    ],
  },
  source_data: {
    type: 'file',
    file: linzFile,
  },
  osm_data: {
    source: {
      type: 'pbf',
      pbf_url:
        'https://osm-internal.download.geofabrik.de/australia-oceania/new-zealand-latest-internal.osm.pbf',
      pbf_filter: [
        'highway+name',
        'highway+alt_name',
        'highway+old_name',
        'highway+not:name',
      ],
    },
    tags_to_keep: ['check_date', ...NAME_KEYS],
  },
  merge: {
    osm_key: null, // because we're not matching based on a ref:* tag
    dataset_column: 'road_id',
  },
  output: {
    folder: outFolder,
  },
};

await run<LineString | MultiLineString, RoadProperties>(
  config,
  {
    getLocalKeyForOsm(osmFeature) {
      if (osmFeature.id.startsWith('n')) return []; // skip nodes

      return NAME_KEYS.flatMap(
        (key) => osmFeature.tags[key]?.split(';') || [],
      ).map(getNameCode);
    },
    getLocalKeyForSource(road) {
      return getNameCode(road.properties.name);
    },
    mergeOneToOne: () => undefined,
    create({ source, osmCandidates }) {
      return {
        selection: osmCandidates[0]?.id,
        diff: {
          tags: { name: source.properties.name },
          geometry: source.geometry,
        },
      };
    },
  },
  {
    use_cache: true,
  },
);
