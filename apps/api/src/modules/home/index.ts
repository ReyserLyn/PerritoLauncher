import { Elysia, type Static } from "elysia";
import { AppInfoSchema } from "./model";

export const homeRoute = new Elysia({ name: "home" })
	// ── Root ──────────────────────────────────────
	.get(
		"/",
		() => {
			const payload: Static<typeof AppInfoSchema> = {
				app_name: "PerritoLauncher",
				app_env: process.env.NODE_ENV ?? "development",
				date: new Date().toISOString(),
			};

			return payload;
		},
		{
			response: {
				200: AppInfoSchema,
			},
			detail: {
				summary: "Raíz de la API",
				description: "Devuelve información básica sobre la API",
			},
		},
	);
