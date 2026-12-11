const { hostname } = require("node:os");

module.exports = {
	transpilePackages: ["next-auth"],
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "elijahpotter.dev",
				port: "",
				search: "",
			},
			{
				protocol: "https",
				hostname: "avatars.githubusercontent.com",
			},
		],
	},
	async redirects() {
		return [
			{
				source: "/blog",
				destination: "/articles",
				permanent: true,
			},
			{
				source: "/articles/on_iteration_and_lean_thinking",
				destination: "/articles/a_case_for_procrastination",
				permanent: true,
			},
			{
				source: "/renderer",
				destination: "/articles/building_a_software_render_engine_from_scratch",
				permanent: true,
			},
			{
				source: "/markov",
				destination: "/articles/markov_chains_are_the_original_language_models",
				permanent: true,
			},
			{
				source: "/articles/the_books_i_read_since_april_2025",
				destination: "/articles/the_books_i_have_read_since_april_2025",
				permanent: true,
			},
			{
				source: "/articles/of_course_it_is_that_easy",
				destination:
					"/articles/prompting_large_language_models_in_bash_scripts",
				permanent: true,
			},
			{
				source: "/articles/speeding_up_my_LLM_workflow",
				destination: "/articles/using_codex_is_a_lot_like_baking",
				permanent: true,
			},
			{
				source: "/articles/wordpress%3F_yes",
				destination: "/articles/using_headless_wordpress",
				permanent: true,
			},
			{
				source: "/articles/building_a_software_renderer_from_scratch",
				destination: "/articles/building_a_software_render_engine_from_scratch",
				permanent: true,
			},
			{
				source: "/articles",
				destination: "/",
				permanent: true,
			},
		];
	},
	webpack: (config, options) => {
		config.experiments.asyncWebAssembly = true;

		// TODO: Remove this workaround for Next.js WebAssembly bug
		if (options.isServer) {
			config.output.webassemblyModuleFilename =
				"./../static/wasm/[modulehash].wasm";
		} else {
			config.output.webassemblyModuleFilename = "static/wasm/[modulehash].wasm";
		}

		return config;
	},
};
