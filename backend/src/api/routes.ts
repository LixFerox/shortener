import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import {
    countCategories,
    countLinkd,
    createCategory,
    createLink,
    deleteCategory,
    deleteLink,
    getAllCategories,
    getAllLinks,
    getLinkBySlug,
    updateLink,
} from "@/db/client.js";

const routes = new Hono();

const token = process.env.VITE_BACKEND_TOKEN;

routes.get("/", bearerAuth({ token }), async (c) => {
    return c.json(
        {
            info: {
                totalLinks: await countLinkd(),
            },
            data: {
                links: await getAllLinks(),
            },
        },
        200,
    );
});

routes.get("/categories", bearerAuth({ token }), async (c) => {
    return c.json(
        {
            info: {
                totalCategories: await countCategories(),
            },
            data: {
                categories: await getAllCategories(),
            },
        },
        200,
    );
});

routes.get("/:slug", async (c) => {
    const { slug } = c.req.param();

    const link = await getLinkBySlug(slug);

    if (!link) return c.notFound();

    return c.redirect(link.url);
});

routes.post("/", bearerAuth({ token }), async (c) => {
    const { url, slug, categoryId } = await c.req.json();
    try {
        await createLink({ url, slug, categoryId });
        return c.json({ success: true }, 201);
    } catch (error) {
        return c.json({ message: "Error creating link", error }, 500);
    }
});

routes.post("/categories", bearerAuth({ token }), async (c) => {
    const { name } = await c.req.json();
    try {
        await createCategory({ name });
        return c.json({ success: true }, 201);
    } catch (error) {
        return c.json({ message: "Error creating category", error }, 500);
    }
});

routes.put("/:slug", bearerAuth({ token }), async (c) => {
    const linkData = await c.req.json();
    try {
        const id = linkData.id;
        await updateLink(id, linkData);
        return c.json({ success: true }, 200);
    } catch (error) {
        return c.json({ message: "Error updating link", error }, 500);
    }
});

routes.delete("/:slug", bearerAuth({ token }), async (c) => {
    const { slug } = c.req.param();
    try {
        await deleteLink(slug);
        return c.json({ success: true }, 200);
    } catch (error) {
        return c.json({ message: "Error deleting link", error }, 500);
    }
});

routes.delete("/categories/:name", bearerAuth({ token }), async (c) => {
    const { name } = c.req.param();
    try {
        await deleteCategory(name);
        return c.json({ success: true }, 200);
    } catch (error) {
        return c.json({ message: "Error deleting category", error }, 500);
    }
});

export { routes };
