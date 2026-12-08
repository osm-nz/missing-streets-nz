import { promises as fs } from 'node:fs';
import { dirname } from 'node:path';
import { LINZ_EXPORT_NAME, linzCsvFile } from '../const.js';
import { api } from './api.js';

await fs.mkdir(dirname(linzCsvFile), { recursive: true });

await api.downloadAndExtractCSV({
  layerNameSubstr: LINZ_EXPORT_NAME,
  outputFile: linzCsvFile,
});
