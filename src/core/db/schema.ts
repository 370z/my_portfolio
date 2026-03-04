import { pgTable, serial, text, varchar, timestamp, jsonb } from 'drizzle-orm/pg-core';

export const profile = pgTable('profile', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    taglineText: text('tagline_text').notNull(),
    taglineHighlight: varchar('tagline_highlight', { length: 255 }).notNull(),
    description: text('description').notNull(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const projects = pgTable('projects', {
    id: serial('id').primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description').notNull(),
    tech: jsonb('tech').$type<string[]>().notNull(),
    link: text('link').notNull(),
    imageUrl: text('image_url'),
    order: serial('order'),
    createdAt: timestamp('created_at').defaultNow(),
});

export const experience = pgTable('experience', {
    id: serial('id').primaryKey(),
    role: varchar('role', { length: 255 }).notNull(),
    company: varchar('company', { length: 255 }).notNull(),
    period: varchar('period', { length: 100 }).notNull(),
    description: text('description').notNull(),
    order: serial('order'),
    createdAt: timestamp('created_at').defaultNow(),
});

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    username: varchar('username', { length: 255 }).unique().notNull(),
    password: text('password').notNull(), // Hashed
    createdAt: timestamp('created_at').defaultNow(),
});

export const loginAttempts = pgTable('login_attempts', {
    id: serial('id').primaryKey(),
    identifier: varchar('identifier', { length: 255 }).notNull(), // IP or Username
    attempts: serial('attempts').notNull(),
    lastAttempt: timestamp('last_attempt').defaultNow().notNull(),
    lockoutUntil: timestamp('lockout_until'),
});
