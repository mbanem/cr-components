import { handleTryCatch } from './lib/utils/helpers.ts';
import type { ServerInit } from '@sveltejs/kit';

//  Server-side global handleTryCatch definition
export const init: ServerInit = () => {
  globalThis.handleTryCatch = handleTryCatch;
};
