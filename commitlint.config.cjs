module.exports = {
	extends: ["@commitlint/config-conventional"],
	rules: {
		"scope-enum": [
			2,
			"always",
			[`launcher`, `landing`, `api`, `admin`, `ui`, `biome`, `ts`, `deps`, `ci`, `repo`],
		],
	},
};
