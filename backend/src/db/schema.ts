import { sql } from "drizzle-orm";
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const categoriesTable = sqliteTable("categories", {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull().unique(),
    numberOfLinks: int().default(0),
});

export const linksTable = sqliteTable("links", {
    id: int().primaryKey({ autoIncrement: true }),
    url: text().notNull(),
    slug: text().notNull().unique(),
    categoryId: int().references(() => categoriesTable.id),
    clicks: int().default(0),
    device: text(),
    createdAt: text().notNull().default(sql`(CURRENT_TIMESTAMP)`),
    updatedAt: text()
});