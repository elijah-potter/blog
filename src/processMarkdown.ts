import fs from "fs/promises";
import bash from "highlight.js/lib/languages/bash";
import javascript from "highlight.js/lib/languages/javascript";
import markdown from "highlight.js/lib/languages/markdown";
import rust from "highlight.js/lib/languages/rust";
import { LRUCache } from "lru-cache";
import rehypeHighlight from "rehype-highlight";
import remarkKatex from "rehype-katex";
import remarkFrontmatter from "remark-frontmatter";
import rehypeStringify from "rehype-stringify";
import rehypeTitleFigure from "rehype-title-figure";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
// @ts-expect-error there are no typing for this package.
import typeset from "typeset";
import { unified } from "unified";

const mdCache = new LRUCache<string, string>({ max: 20000 });

function stripFrontmatter() {
	return (tree: {
		children?: Array<{
			type?: string;
		}>;
	}) => {
		tree.children = tree.children?.filter((node) => node.type !== "yaml") ?? [];
	};
}

const processor = unified()
	.use(remarkParse)
	.use(remarkFrontmatter, ["yaml"])
	.use(stripFrontmatter)
	.use(remarkMath)
	.use(remarkGfm)
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(rehypeHighlight, { languages: { rust, bash, javascript, markdown } })
	.use(remarkKatex)
	.use(rehypeTitleFigure)
	.use(rehypeStringify, { allowDangerousHtml: true });

export async function processMarkdown(markdown: string): Promise<string> {
	const cached = mdCache.get(markdown);
	if (cached) return cached;

	const vfile = await processor.process(markdown);
	const html = typeset(vfile.toString());

	mdCache.set(markdown, html);

	return html;
}

export async function processMarkdownFile(filePath: string): Promise<string> {
	const file = await fs.readFile(filePath, "utf8");
	return processMarkdown(file);
}
