import { createServerFn } from "@tanstack/react-start";
import { db } from "#/core/db";
import { profile, projects, experience } from "#/core/db/schema";
import { asc } from "drizzle-orm";

export const getProfile = createServerFn({ method: "GET" }).handler(async () => {
    const [data] = await db.select().from(profile).limit(1);
    return data || null;
});

export const getProjects = createServerFn({ method: "GET" }).handler(async () => {
    return await db.select().from(projects).orderBy(asc(projects.order));
});

export const getExperience = createServerFn({ method: "GET" }).handler(async () => {
    return await db.select().from(experience).orderBy(asc(experience.order));
});
