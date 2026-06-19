export type PackageId = "starter" | "business" | "premium";

export const packageIds: PackageId[] = ["starter", "business", "premium"];

export function isPackageId(value: unknown): value is PackageId {
  return typeof value === "string" && packageIds.includes(value as PackageId);
}
