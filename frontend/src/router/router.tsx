import {
    createRootRoute,
    createRoute,
    createRouter,
    RouterProvider,
} from "@tanstack/react-router";
import { AnalyticsPage } from "@/pages/analytics-page";
import { LinksPage } from "@/pages/links-page";
import { LoginPage } from "@/pages/login-page";
import { QrCodesPage } from "@/pages/qrcodes-page";
import { SettingsPage } from "@/pages/settings-page";

const rootRoute = createRootRoute();

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: () => <LoginPage />,
});

const linksRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <LinksPage />,
});

const analyticsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/analytics",
    component: () => <AnalyticsPage />,
});

const qrcodeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/qr-codes",
    component: () => <QrCodesPage />,
});

const settingsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/settings",
    component: () => <SettingsPage />,
});

const routeTree = rootRoute.addChildren([
    loginRoute,
    linksRoute,
    analyticsRoute,
    qrcodeRoute,
    settingsRoute,
]);
const router = createRouter({ routeTree });

export default function App() {
    return <RouterProvider router={router} />;
}
