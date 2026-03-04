import { createServerFn } from "@tanstack/react-start";
import { db } from "#/core/db";
import { profile, projects, experience } from "#/core/db/schema";
import { eq } from "drizzle-orm";
import { ensureAdmin } from "#/core/auth/session";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { put, del } from "@vercel/blob";
import { env } from "#/env";

export const profileSchema = z.object({
    name: z.string(),
    taglineText: z.string(),
    taglineHighlight: z.string(),
    description: z.string(),
});

export const updateProfile = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(profileSchema))
    .handler(async ({ data }) => {
        await ensureAdmin();
        const [existing] = await db.select().from(profile).limit(1);
        if (existing) {
            await db.update(profile).set(data).where(eq(profile.id, existing.id));
        } else {
            await db.insert(profile).values(data);
        }
        return { success: true };
    });

export const projectSchema = z.object({
    id: z.number().optional(),
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string()),
    link: z.string(),
    imageUrl: z.string().optional().nullable(),
});

export const uploadImage = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(z.instanceof(FormData)))
    .handler(async ({ data }) => {
        await ensureAdmin();
        const file = data.get("file") as File;
        if (!file) throw new Error("No file uploaded");

        const blob = await put(file.name, file, {
            access: "public",
            token: env.IMG_UPLOAD_TOKEN,
        });

        return blob;
    });

export const deleteImage = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(z.string()))
    .handler(async ({ data: url }) => {
        await ensureAdmin();
        await del(url, { token: env.IMG_UPLOAD_TOKEN });
        return { success: true };
    });

export const upsertProject = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(projectSchema))
    .handler(async ({ data }) => {
        await ensureAdmin();
        const { id, ...rest } = data;
        if (id) {
            await db.update(projects).set(rest).where(eq(projects.id, id));
        } else {
            await db.insert(projects).values(rest);
        }
        return { success: true };
    });

export const deleteProject = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(z.number()))
    .handler(async ({ data: id }) => {
        await ensureAdmin();

        // Get project to check for image
        const [project] = await db.select().from(projects).where(eq(projects.id, id));
        if (project?.imageUrl) {
            try {
                await del(project.imageUrl, { token: env.IMG_UPLOAD_TOKEN });
            } catch (error) {
                console.error("Failed to delete image from blob storage:", error);
            }
        }

        await db.delete(projects).where(eq(projects.id, id));
        return { success: true };
    });

export const experienceSchema = z.object({
    id: z.number().optional(),
    role: z.string(),
    company: z.string(),
    period: z.string(),
    description: z.string(),
});

export const upsertExperience = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(experienceSchema))
    .handler(async ({ data }) => {
        await ensureAdmin();
        const { id, ...rest } = data;
        if (id) {
            await db.update(experience).set(rest).where(eq(experience.id, id));
        } else {
            await db.insert(experience).values(rest);
        }
        return { success: true };
    });

export const deleteExperience = createServerFn({ method: "POST" })
    .inputValidator(zodValidator(z.number()))
    .handler(async ({ data: id }) => {
        await ensureAdmin();
        await db.delete(experience).where(eq(experience.id, id));
        return { success: true };
    });
