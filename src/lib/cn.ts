/** Join class names, skipping falsy values. Enough for conditional utilities without a dependency. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}