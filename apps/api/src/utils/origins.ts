export const appOrigins: string[] = [
	process.env.API_URL,
	process.env.DESKTOP_URL,
	process.env.LANDING_URL,
].filter((x): x is string => !!x);
