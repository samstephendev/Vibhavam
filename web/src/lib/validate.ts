/** Simple, linear-time email check: one "@", text on both sides, a dot in the domain. */
export function isEmail(value: string): boolean {
  const v = value.trim();
  if (v.length > 254 || /\s/.test(v)) return false;
  const at = v.indexOf('@');
  if (at < 1 || at !== v.lastIndexOf('@')) return false;
  const domain = v.slice(at + 1);
  const dot = domain.lastIndexOf('.');
  return dot > 0 && dot < domain.length - 1;
}
