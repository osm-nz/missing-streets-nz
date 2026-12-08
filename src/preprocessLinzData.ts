import { createReadStream } from 'node:fs';
import csv from 'csv-parser';
import { wktToGeoJson, writeJsonL } from '@osm-conflation-engine/cli';
import type { Feature, LineString, MultiLineString } from 'geojson';
import { linzCsvFile, linzFile } from './const.js';

export type LinzRoad = Feature<LineString | MultiLineString, RoadProperties>;

/** a row from the LINZ csv file */
export interface RawCsvRoad {
  WKT: string;
  road_id: string;
  full_road_name?: string;
  /** if this field is missing, it's probably a water address */
  road_name_type?: string;
}

export interface RoadProperties {
  road_id: string;
  name: string;
}

const SKIP = new Set(['Accessway', 'Service Lane', 'Roadway']);

/**
 * converts a row from the LINZ csv file into a geojson feature,
 * or returns undefined if the row should be skipped.
 */
export function csvRowToFeature(row: RawCsvRoad): LinzRoad | undefined {
  const name = row.full_road_name;
  if (!name || !row.road_name_type) return undefined;

  if (name.includes('State Highway') || name.includes('Motorway')) {
    return undefined;
  }
  if (SKIP.has(name)) return undefined;

  // we have to do this because of a special character at position 0,0 in every linz CSV file
  const wktField = <'WKT'>Object.keys(row)[0];

  let geometry;
  try {
    // LINZ's data uses longitude values >180 for the Chatham Islands, e.g. 183 instead of -177
    geometry = wktToGeoJson(row[wktField], { shouldFixAntiMeridian: true });
  } catch (ex) {
    console.warn('Invalid geometry', name, ex);
    return undefined;
  }
  if (geometry.type !== 'LineString' && geometry.type !== 'MultiLineString') {
    console.warn('Unexpected geometry type', geometry.type);
    return undefined; // there's no reason why we can't allow other geometry types
  }

  return {
    type: 'Feature',
    id: row.road_id,
    geometry,
    properties: { road_id: row.road_id, name },
  };
}

console.info('Reading LINZ csv...');

const features: LinzRoad[] = [];
for await (const row of createReadStream(linzCsvFile).pipe(csv())) {
  const feature = csvRowToFeature(<RawCsvRoad>row);
  if (feature) features.push(feature);
}

console.info(`Saving ${features.length} roads...`);
await writeJsonL(linzFile, features);
