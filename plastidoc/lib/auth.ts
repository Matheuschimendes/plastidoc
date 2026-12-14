import "server-only";

import { scrypt, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const SESSION_COOKIE = "plastidoc-session";
const SESSION_DURATION = 60 * 60 * 8;

function sessionKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

export function isDemoAccountConfigured() {
  return Boolean(
    process.env.DEMO_AUTH_EMAIL &&
      process.env.DEMO_AUTH_PASSWORD_HASH &&
      sessionKey(),
  );
}

export async function verifyCredentials(email: string, password: string) {
  const configuredEmail = process.env.DEMO_AUTH_EMAIL?.trim().toLowerCase();
  const [salt, hash] = (process.env.DEMO_AUTH_PASSWORD_HASH ?? "").split(":");

  if (
    !configuredEmail ||
    !/^[a-f0-9]{32}$/.test(salt ?? "") ||
    !/^[a-f0-9]{128}$/.test(hash ?? "") ||
    !password ||
    password.length > 1024
  ) {
    return false;
  }

  const derivedKey = await new Promise<Buffer>((resolve, reject) => {
    scrypt(
      password,
      salt,
      64,
      { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 },
      (error, key) => (error ? reject(error) : resolve(key)),
    );
  });

  const passwordMatches = timingSafeEqual(derivedKey, Buffer.from(hash, "hex"));
  return email.trim().toLowerCase() === configuredEmail && passwordMatches;
}

export async function createSession() {
  const key = sessionKey();
  if (!key) throw new Error("AUTH_SECRET não configurado.");

  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("demo-admin")
    .setIssuer("plastidoc")
    .setAudience("plastidoc")
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION}s`)
    .sign(key);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const key = sessionKey();
  if (!token || !key) return null;

  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: "plastidoc",
      audience: "plastidoc",
    });
    if (payload.sub !== "demo-admin" || payload.role !== "admin") return null;
    return { id: "demo-admin", email: process.env.DEMO_AUTH_EMAIL };
  } catch {
    return null;
  }
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
