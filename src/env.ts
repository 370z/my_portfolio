import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
    server: {
        DATABASE_URL: z.string().url(),
        AUTH_SECRET: z.string().min(1),
        IMG_UPLOAD_TOKEN: z.string().min(1),
        NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    },

    /**
     * By default, this library will feed the environment variables directly to
     * the Zod validator.
     */
    runtimeEnv: process.env,

    /**
     * In order to solve these issues, we recommend that all new projects
     * explicitly specify this option as true.
     */
    emptyStringAsUndefined: true,
});