export const validateTitle = t => t.length > 0;
export const validateAuthor = a => a.length > 0;
export const validatePages = p => !isNaN(p) && Number(p) > 0;
export const validateTag = t => /^[a-zA-Z]+$/.test(t);
export const validateDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d);