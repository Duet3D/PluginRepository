import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "vuetify/styles";

import { ViteSSG } from "vite-ssg";
import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import type { RouteRecordRaw } from "vue-router";

import App from "./App.vue";

const routes: RouteRecordRaw[] = [
	{ path: "/", component: () => import("./pages/HomePage.vue") },
	{ path: "/plugins/:id", component: () => import("./pages/PluginPage.vue"), props: true },
	{ path: "/authors/:author", component: () => import("./pages/AuthorPage.vue"), props: true },
	{ path: "/guide/submit", component: () => import("./pages/guide/SubmitGuide.vue") },
	{ path: "/guide/update", component: () => import("./pages/guide/UpdateGuide.vue") },
	{ path: "/guide/remove", component: () => import("./pages/guide/RemoveGuide.vue") },
	{ path: "/:path(.*)*", component: () => import("./pages/NotFoundPage.vue") }
];

export const createApp = ViteSSG(App, { routes, base: import.meta.env.BASE_URL, scrollBehavior: () => ({ top: 0 }) }, ({ app }) => {
	app.use(createVuetify({
		ssr: true,
		icons: { defaultSet: "mdi", aliases, sets: { mdi } },
		theme: { defaultTheme: "system" }
	}));
});
