export const redirige = (url, req) => Response.redirect(new URL(url, req.url), 303);
export const nomOk = (n) => /^[A-Za-z0-9_-]{3,24}$/.test(n);
export const emailOk = (e) => /^[^@\s]{1,64}@[^@\s]{1,255}\.[^@\s]{2,}$/.test(e);
