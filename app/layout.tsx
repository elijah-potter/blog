import Link from "next/link";
import Navbar from "../components/Navbar";
import "../global.css";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="mx-auto max-w-[800px] p-4">
				<Navbar>
					<Link href="/" className="text-2xl">
						Elijah Potter
					</Link>
				</Navbar>
				{children}
				<footer className="mt-12 border-t border-gray-200 pt-6 text-center text-sm text-gray-600">
					<a href="https://github.com/elijah-potter/blog">
						View source on GitHub
					</a>
				</footer>
			</body>
		</html>
	);
}
