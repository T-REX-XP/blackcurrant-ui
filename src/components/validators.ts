export type Validator = (value: string) => string | undefined;

export function validate(value: string, rules: readonly Validator[]): string | undefined {
  for (const rule of rules) {
    const message = rule(value);
    if (message) return message;
  }
}

export const required = (message: string): Validator => value => value.trim() ? undefined : message;

export const minLength = (length: number, message: string): Validator =>
  value => value.trim() && value.trim().length < length ? message : undefined;

export const httpsUrl = (message: string): Validator => value => {
  if (!value.trim()) return undefined;
  try {
    return new URL(value).protocol === 'https:' ? undefined : message;
  } catch {
    return message;
  }
};
