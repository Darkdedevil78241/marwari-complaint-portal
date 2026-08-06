import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "campus_admin_session";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin2025";
const USER_COOKIE_NAME = "campus_user_session";

export async function isAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME);
  if (!session) return false;

  try {
    const data = JSON.parse(Buffer.from(session.value, "base64").toString());
    if (data.isAdmin && data.expires > Date.now()) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function createAdminSession() {
  const cookieStore = await cookies();
  const session = {
    isAdmin: true,
    expires: Date.now() + 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(session)).toString("base64");

  cookieStore.set(ADMIN_COOKIE_NAME, encoded, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60,
    path: "/",
  });
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

interface UserSessionData {
  userId: number;
  email: string;
  name: string;
  role: string;
}

export async function createUserSession(user: UserSessionData) {
  const cookieStore = await cookies();
  const session = {
    userId: user.userId,
    email: user.email,
    name: user.name,
    role: user.role,
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(session)).toString("base64");

  cookieStore.set(USER_COOKIE_NAME, encoded, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
    path: "/",
  });
}

export async function getUserSession(): Promise<UserSessionData | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get(USER_COOKIE_NAME);
  if (!session) return null;

  try {
    const data = JSON.parse(Buffer.from(session.value, "base64").toString());
    if (data.userId && data.expires > Date.now()) {
      return { userId: data.userId, email: data.email, name: data.name, role: data.role };
    }
    return null;
  } catch {
    return null;
  }
}

export async function destroyUserSession() {
  const cookieStore = await cookies();
  cookieStore.delete(USER_COOKIE_NAME);
}

export { ADMIN_PASSWORD };