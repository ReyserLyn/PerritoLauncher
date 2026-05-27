import openapi from "@elysiajs/openapi";
import { Elysia } from "elysia";

export const DocsPlugin = new Elysia({ name: "docs" }).use(
	openapi({
		path: "/docs",
		enabled: process.env.NODE_ENV !== "production",
		documentation: {
			info: {
				title: "PerritoLauncher",
				version: "1.0.0",
				description: `Documentation for PerritoLauncher`,
				contact: {
					name: "PerritoLauncher",
					url: "https://perritolauncher.com",
					email: "contacto@perritolauncher.com",
				},
			},
		},
	}),
);
