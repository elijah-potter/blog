import Head from "next/head";
import NotFound, { metadata } from "../app/not-found";

export default function NotFoundPage() {
	return (
		<>
			<Head>
				<title>{metadata.title}</title>
			</Head>
			<NotFound />
		</>
	);
}
