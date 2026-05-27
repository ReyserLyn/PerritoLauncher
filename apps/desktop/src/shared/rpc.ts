import type { RPCSchema } from "electrobun/bun";

export type AppRPC = {
	bun: RPCSchema<{
		requests: {
			getCount: { params: {}; response: number };
			incrementCount: { params: {}; response: number };
			resetCount: { params: {}; response: number };
		};
		messages: {
			log: { msg: string };
		};
	}>;
	webview: RPCSchema<{
		requests: {
			getPageTitle: { params: {}; response: string };
		};
		messages: {
			notify: { text: string };
		};
	}>;
};
