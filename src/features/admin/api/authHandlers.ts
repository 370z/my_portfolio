import { createServerFn } from "@tanstack/react-start";
import { db } from "#/core/db";
import { users, loginAttempts } from "#/core/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { setSession, clearSession, getSession } from "#/core/auth/session";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { getRequestHeader } from "@tanstack/react-start/server";

export const loginSchema = z.object({
    username: z.string(),
    password: z.string(),
    honeypot: z.string().optional(), // Honeypot field
});

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function getClientIP() {
    const forwarded = getRequestHeader("x-forwarded-for");
    const realIp = getRequestHeader("x-real-ip"); // fallback

    if (forwarded) {
        return forwarded.split(",")[0].trim();
    }

    if (realIp) {
        return realIp.trim();
    }

    // Fallback for local development
    return "127.0.0.1";
}

async function getAttempts(identifier: string) {
    const [record] = await db.select().from(loginAttempts).where(eq(loginAttempts.identifier, identifier)).limit(1);
    return record;
}

async function incrementAttempts(identifier: string) {
    const record = await getAttempts(identifier);
    const now = new Date();

    if (record) {
        const newAttempts = record.attempts + 1;
        const lockoutUntil = newAttempts >= MAX_ATTEMPTS ? new Date(now.getTime() + LOCKOUT_DURATION_MS) : null;

        await db.update(loginAttempts)
            .set({
                attempts: newAttempts,
                lastAttempt: now,
                lockoutUntil: lockoutUntil
            })
            .where(eq(loginAttempts.id, record.id));
    } else {
        await db.insert(loginAttempts).values({
            identifier,
            attempts: 1,
            lastAttempt: now,
        });
    }
}

async function resetAttempts(identifier: string) {
    await db.delete(loginAttempts).where(eq(loginAttempts.identifier, identifier));
}

export const login = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(loginSchema))
    .handler(async ({ data }) => {
        // 1. Honeypot check
        if (data.honeypot) {
            console.warn(`Honeypot triggered by ${data.username}`);
            throw new Error("Invalid request");
        }

        // 2. Brute force check (IP Based)
        const ip = getClientIP();
        const attemptRecord = await getAttempts(ip);
        if (attemptRecord?.lockoutUntil && attemptRecord.lockoutUntil > new Date()) {
            const minutesLeft = Math.ceil((attemptRecord.lockoutUntil.getTime() - Date.now()) / 60000);
            throw new Error(`Too many failed attempts from your IP. Please try again in ${minutesLeft} minutes.`);
        }

        const [user] = await db.select().from(users).where(eq(users.username, data.username)).limit(1);

        if (!user) {
            await incrementAttempts(ip);
            throw new Error("Invalid username or password");
        }

        const isValid = await bcrypt.compare(data.password, user.password);
        if (!isValid) {
            await incrementAttempts(ip);
            throw new Error("Invalid username or password");
        }

        // Success - Reset attempts for this IP
        await resetAttempts(ip);
        await setSession({ id: user.id, username: user.username });
        return { success: true };
    });

export const logout = createServerFn({ method: "POST" }).handler(async () => {
    await clearSession();
    return { success: true };
});

export const getAuthUser = createServerFn({ method: "GET" }).handler(async () => {
    return await getSession();
});
