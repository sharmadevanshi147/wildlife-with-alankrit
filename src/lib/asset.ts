/** The folder the site lives in, e.g. "/wildlife-with-alankrit" on GitHub Pages. Empty on its own domain. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Address of a file in /public. */
export const asset = (path: string) => basePath + path;
