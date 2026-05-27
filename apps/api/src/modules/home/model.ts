import { t } from "elysia";

export const AppInfoSchema = t.Object({
	app_name: t.String({ description: "Nombre de la aplicación" }),
	app_env: t.String({ description: "Environment actual" }),
	date: t.String({ description: "Fecha actual del servidor" }),
});
