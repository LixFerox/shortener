import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { routes } from "@/api/routes.js";

const app = new Hono();
const PORT = Number(process.env.BACKEND_PORT) || 3000;

app.use("*", cors());
app.use("*");

app.route("/", routes);

serve({
    fetch: app.fetch,
    port: PORT,
});
