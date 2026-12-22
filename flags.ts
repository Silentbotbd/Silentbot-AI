// Local, fail-closed flag shim. No analytics or remote feature evaluation.
export const identify = async () => ({});
export const createFeatureFlag = (_key: string) => async () => false;
