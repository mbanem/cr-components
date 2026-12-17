export type THandleTryCatch = (err: unknown, info?: string) => void;
declare global {
	var handleTryCatch: THandleTryCatch;
}
