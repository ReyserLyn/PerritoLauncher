import { Button } from "@perritolauncher/ui/components/ui/button";
import type { AppRPC } from "@shared/rpc";
import { Electroview } from "electrobun/view";
import { useEffect, useState } from "react";

// --- RPC setup ---
const rpc = Electroview.defineRPC<AppRPC>({
	handlers: {
		requests: {
			getPageTitle: () => document.title,
		},
		messages: {
			notify: ({ text }) => console.log("[main]:", text),
		},
	},
});

const electroview = new Electroview({ rpc });
const rpcClient = electroview.rpc!;

// --- App ---
function App() {
	const [count, setCount] = useState(0);

	// Sync count from main process on mount
	useEffect(() => {
		rpcClient.request.getCount({}).then(setCount);
	}, []);

	const handleIncrement = async () => {
		const next = await rpcClient.request.incrementCount({});
		setCount(next);
		rpcClient.send.log({ msg: `incremented to ${next}` });
	};

	const handleReset = async () => {
		const next = await rpcClient.request.resetCount({});
		setCount(next);
		rpcClient.send.log({ msg: "reset" });
	};

	return (
		<div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background p-8">
			<div className="mx-auto flex max-w-md flex-col items-center gap-6 text-center">
				<div className="space-y-2">
					<h1 className="text-4xl font-bold tracking-tight text-foreground">PerritoLauncher</h1>
					<p className="text-muted-foreground">
						Electrobun + React 19 + Tailwind 4 +{" "}
						<span className="font-semibold text-primary">@perritolauncher/ui</span>
					</p>
				</div>

				<div className="flex items-center gap-3">
					<Button onClick={handleIncrement}>Count: {count}</Button>
					<Button variant="outline" onClick={handleReset}>
						Reset
					</Button>
				</div>

				<p className="text-sm text-muted-foreground">
					{count === 0 ? "Click the button to test RPC" : `RPC call: count = ${count}`}
				</p>

				<div className="flex flex-wrap items-center justify-center gap-2">
					<Button variant="default" size="sm">
						default
					</Button>
					<Button variant="secondary" size="sm">
						secondary
					</Button>
					<Button variant="outline" size="sm">
						outline
					</Button>
					<Button variant="ghost" size="sm">
						ghost
					</Button>
					<Button variant="link" size="sm">
						link
					</Button>
					<Button variant="destructive" size="sm">
						destructive
					</Button>
					<Button variant="mono" size="sm">
						mono
					</Button>
				</div>
			</div>
		</div>
	);
}

export default App;
