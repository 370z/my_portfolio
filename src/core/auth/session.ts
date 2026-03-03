import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import { SignJWT, jwtVerify } from "jose";
import { env } from "#/env";

const getSecret = () => new TextEncoder().encode(env.AUTH_SECRET);

export const getSession = createServerFn({ method: "GET" }).handler(async () => {
    const token = getCookie("auth_token");
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, getSecret());
        return payload as { userId: number; username: string };
    } catch {
        return null;
    }
});

/**
 * Middleware to ensure request is from an authenticated admin.
 * Throws an error if not authorized.
 */
export const ensureAdmin = async () => {
    const session = await getSession();
    if (!session) {
        throw new Error("Unauthorized: Admin access required");
    }
    return session;
};

export const setSession = async (user: { id: number; username: string }) => {
    const token = await new SignJWT({ userId: user.id, username: user.username })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("2h")
        .sign(getSecret());

    setCookie("auth_token", token, {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });
};

export const clearSession = async () => {
    deleteCookie("auth_token");
};
