import { LINZ_LAYER_ID } from '../const.js';
import { api } from './api.js';

const response = await api.generateExport(LINZ_LAYER_ID);
console.info(`Requested export #${response.id}`);
