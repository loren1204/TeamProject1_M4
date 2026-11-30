export function accountRole(
  appMetadata: Record<string, unknown> | undefined,
): "student" | "instructor" {
  return appMetadata?.role === "instructor" ? "instructor" : "student";
}
export function accountStorageKey(userId: string | null) {
  return userId ? `kaizen-account:${userId}` : "kaizen-demo-v3";
}
export function canAccessInstructorWorkspace(
  appMetadata: Record<string, unknown> | undefined,
  signedIn: boolean,
  projectDemo: boolean,
) {
  return signedIn && (projectDemo || accountRole(appMetadata) === "instructor");
}
export function demoRoleFromSearch(search: string, enabled: boolean): "student" | "instructor" | null {
  if (!enabled) return null;
  const role = new URLSearchParams(search).get("demo");
  return role === "student" || role === "instructor" ? role : null;
}
export function validateNewPassword(password: string, confirmation?: string) {
  if (password.length < 8) return "Use a password with at least 8 characters.";
  if (password.length > 128)
    return "Use a password with no more than 128 characters.";
  if (confirmation !== undefined && password !== confirmation)
    return "The passwords do not match.";
  return "";
}

