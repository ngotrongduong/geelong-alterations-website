// Internal link that works both at the site root and under the temporary sub-folder address.
export const url = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

// True while the site is on the temporary address, which search engines should not index.
export const isTemporaryAddress = import.meta.env.BASE_URL !== '/';
