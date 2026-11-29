import jwt, { type JwtPayload } from "jsonwebtoken";

const ISSUER = "workflowx-ai";
const AUDIENCE = "workflowx-web";

function getAccessSecret(): string {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT_ACCESS_SECRET must contain at least 32 characters");
  }
  return secret;
}

function getRefreshSecret(): string {
  const secret = process.env.JWT_REFRESH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT_REFRESH_SECRET must contain at least 32 characters");
  }

  return secret;
}

export function createAccessToken(userId: string): string {
  return jwt.sign(
    {
      type: "access",
    },
    getAccessSecret(),
    { subject: userId, issuer: ISSUER, expiresIn: "15m", algorithm: "HS256" },
  );
}

export function createRefreshToken(userId: string): string {
  return jwt.sign({ type: "refresh" }, getRefreshSecret(), {
    subject: userId,
    issuer: ISSUER,
    audience: AUDIENCE,
    expiresIn: "7d",
    algorithm: "HS256",
  });
}

function verifyToken(
  token: string,
  secret: string,
  expectedType: "access" | "refresh",
): string {
  const decoded = jwt.verify(token, secret, {
    issuer: ISSUER,
    audience: AUDIENCE,
    algorithms: ["HS256"],
  });

  if (
    typeof decoded === "string" ||
    !decoded.sub ||
    decoded.type !== expectedType
  ) {
    throw new Error("Invalid token");
  }
  return decoded.sub;
}

export function verifyAccessToken(token: string): string {
  return verifyToken(token, getAccessSecret(), "access");
}

export function verifyRefreshToken(token: string): string {
  return verifyToken(token, getRefreshSecret(), "refresh");
}
