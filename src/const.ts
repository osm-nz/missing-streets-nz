import { join } from 'node:path';

export const LINZ_LAYER_ID = 123_110;
export const LINZ_EXPORT_NAME = 'addresses-roads';

const dataFolder = join(import.meta.dirname, '../data');
export const linzCsvFile = join(dataFolder, 'linz-roads.csv');
export const linzFile = join(dataFolder, 'linz-roads.geo.jsonl');
export const outFolder = join(import.meta.dirname, '../out');
