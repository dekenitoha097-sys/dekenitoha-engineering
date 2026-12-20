import { timingSafeEqual } from "node:crypto";

export function isSpecialPasswordConfigured() {
  return Boolean(process.env.SPECIAL_ADMIN_PASSWORD?.trim());
}

export function isSpecialPasswordValid(candidate: string | null | undefined) {
  const configured = process.env.SPECIAL_ADMIN_PASSWORD;
  if (!configured || !candidate) return false;

  const candidateBytes = Buffer.from(candidate);
  const configuredBytes = Buffer.from(configured);
  if (candidateBytes.length !== configuredBytes.length) return false;

  return timingSafeEqual(candidateBytes, configuredBytes);
}

export function isAuthorizedSpecialRequest(request: Request) {
  const authorization = request.headers.get("authorization") || "";
  const candidate = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  return isSpecialPasswordValid(candidate);
}
