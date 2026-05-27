import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [tailwindcss(), react()],

	root: "src/mainview",

	build: {
		outDir: "../../dist",
		emptyOutDir: true,
		minify: true,
	},

	server: {
		port: 5173,
		strictPort: true,
	},
});
