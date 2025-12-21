export const validateEmail = (email: string) => /[^@\s]+@[^@\s]+\.[^@\s]+/.test(email);

export const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
