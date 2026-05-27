import type { AppRPC } from "@shared/rpc";
import { BrowserView, BrowserWindow, Updater } from "electrobun/bun";

const DEV_SERVER_PORT = 5173;
const DEV_SERVER_URL = `http://localhost:${DEV_SERVER_PORT}`;

// --- State managed by main process ---
let count = 0;

// --- RPC handlers ---
const rpc = BrowserView.defineRPC<AppRPC>({
	handlers: {
		requests: {
			getCount: () => count,
			incrementCount: () => ++count,
			resetCount: () => {
				count = 0;
				return count;
			},
		},
		messages: {
			log: ({ msg }) => console.log("[FE]:", msg),
		},
	},
});

// --- Window ---
async function getMainViewUrl(): Promise<string> {
	const channel = await Updater.localInfo.channel();
	if (channel === "dev") {
		try {
			await fetch(DEV_SERVER_URL, { method: "HEAD" });
			console.log(`HMR enabled: Using Vite dev server at ${DEV_SERVER_URL}`);
			return DEV_SERVER_URL;
		} catch {
			console.log("Vite dev server not running. Run 'bun run dev:hmr' for HMR support.");
		}
	}
	return "views://mainview/index.html";
}

const url = await getMainViewUrl();

const mainWindow = new BrowserWindow({
	title: "PerritoLauncher",
	url,
	frame: {
		width: 900,
		height: 700,
		x: 200,
		y: 200,
	},
	rpc,
});

// --- Events ---
mainWindow.webview.on("dom-ready", () => {
	console.log("Main window ready");
});

console.log("PerritoLauncher desktop app started!");
