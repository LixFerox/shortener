import "dotenv/config";
import { eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";
import { categoriesTable, linksTable } from "@/db/schema";

// biome-ignore lint/style/noNonNullAssertion: This is ensured to be set in the environment
const db = drizzle(process.env.DB_FILE_NAME!);

type Category = typeof categoriesTable.$inferInsert;
type Link = typeof linksTable.$inferInsert

export async function getAllLinks() {
    const links = await db
        .select({
            id: linksTable.id,
            url: linksTable.url,
            slug: linksTable.slug,
            categoryId: linksTable.categoryId,
            clicks: linksTable.clicks,
            device: linksTable.device,
            createdAt: linksTable.createdAt,
            updatedAt: linksTable.updatedAt,
            category: categoriesTable.name,
        })
        .from(linksTable)
        .leftJoin(categoriesTable, eq(linksTable.categoryId, categoriesTable.id));

    return links;
}

export async function getAllCategories() {
    const categories = await db
        .select()
        .from(categoriesTable);

    return categories;
}

export async function getLinkBySlug(slug: string) {
    const link = await db
        .select()
        .from(linksTable)
        .where(eq(linksTable.slug, slug))
        .limit(1)
        .get();

    if (link) {
        await db
            .update(linksTable)
            .set({
                clicks: sql`${linksTable.clicks} + 1`,
            })
            .where(eq(linksTable.slug, slug));
    }

    return link;
}

export async function createLink(linkData: Link) {
    await db
        .insert(linksTable)
        .values(linkData);

    if (linkData.categoryId) {
        await db
            .update(categoriesTable)
            .set({
                numberOfLinks: sql`${categoriesTable.numberOfLinks} + 1`,
            })
            .where(eq(categoriesTable.id, linkData.categoryId));
    }
}

export async function createCategory(categoryData: Category) {
    await db
        .insert(categoriesTable)
        .values(categoryData);
}

export async function updateLink(id: number, linkData?: Link) {
    await db
        .update(linksTable)
        .set(linkData)
        .where(eq(linksTable.id, id));
}

export async function deleteLink(slug: string) {
    const [link] = await db
        .delete(linksTable)
        .where(eq(linksTable.slug, slug))
        .returning({ categoryId: linksTable.categoryId });

    await db
        .update(categoriesTable)
        .set({
            numberOfLinks: sql`${categoriesTable.numberOfLinks} - 1`,
        })
        .where(eq(categoriesTable.id, link.categoryId));
}

export async function deleteCategory(name: string) {
    const category = await db
        .select({ id: categoriesTable.id })
        .from(categoriesTable)
        .where(eq(categoriesTable.name, name))
        .limit(1)
        .get();

    if (!category) {
        throw new Error("Category not found");
    }

    await db
        .update(linksTable)
        .set({
            categoryId: null,
        })
        .where(eq(linksTable.categoryId, category.id));

    await db
        .delete(categoriesTable)
        .where(eq(categoriesTable.name, name));
}

export async function countLinkd() {
    const links = await db
        .$count(linksTable);

    return links;
}

export async function countCategories() {
    const categories = await db
        .$count(categoriesTable);

    return categories;
}