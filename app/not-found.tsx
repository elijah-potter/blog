import Link from "next/link";

export const metadata = { title: "404 — Elijah Potter" };

export default function NotFound() {
	return (
		<main className="mt-12 space-y-4 text-center">
			<h1 className="text-3xl font-bold">404</h1>
			<p className="text-xl">Page not found</p>
			<p>This page may have moved, or it may never have existed.</p>
			<p>
				<Link href="/">Browse all articles</Link> ·{" "}
				<a href="https://github.com/elijah-potter/blog/issues/new">
					Report a broken link
				</a>
			</p>
		</main>
	);
}
