import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface.js';

// Las webs que pueden leer la API desde el navegador: la publicada y la de desarrollo.
export const corsOptions: CorsOptions = {
  origin: ['https://sergiogl91.github.io', 'http://localhost:4200'],
};
