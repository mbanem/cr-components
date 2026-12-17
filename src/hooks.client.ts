import { handleTryCatch } from './lib/utils/helpers.ts';
import type { ClientInit } from '@sveltejs/kit';

//  Client-side global handleTryCatch definition
export const init: ClientInit = () => {
	globalThis.handleTryCatch = handleTryCatch;
};
