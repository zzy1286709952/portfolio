import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "portfolio-admin-secret-change-me"
);
const COOKIE_NAME = "admin_session";

export interface SessionPayload {
  userId: number;
  exp: number;
}

export async function createSession(userId: number): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60; // 7 days
  return new SignJWT({ userId, exp })
    .setProtectedHeader({ alg: "HS256" })
    .sign(SECRET);
}

export async function verifySession(cookieValue?: string): Promise<SessionPayload | null> {
  if (!cookieValue) return null;
  try {
    const { payload } = await jwtVerify(cookieValue, SECRET, {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export function setSessionCookie(response: Response, token: string): void {
  // Set cookie via Set-Cookie header
  const cookieValue = `${COOKIE_NAME}=${token}; HttpOnly; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax`;
  if (process.env.NODE_ENV === "production") {
    response.headers.set("Set-Cookie", `${cookieValue}; Secure`);
  } else {
    response.headers.set("Set-Cookie", cookieValue);
  }
}

export function clearSessionCookie(response: Response): void {
  response.headers.set(
    "Set-Cookie",
    `${COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`
  );
}

export async function getSessionFromRequest(request: Request): Promise<SessionPayload | null> {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = Object.fromEntries(
    cookieHeader.split(";").map((c) => c.trim().split("="))
  );
  const sessionToken = cookies[COOKIE_NAME];
  return verifySession(sessionToken);
}
