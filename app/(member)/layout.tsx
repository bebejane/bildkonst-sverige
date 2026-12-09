import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSession } from '@/auth/utils';
import {
	default as RootLayout,
	LayoutProps,
	generateMetadata as gMetaData,
} from '../root-layout';

function currentUrl(requestHeaders: Headers) {
	const url = requestHeaders.get('x-url');
	if (!url) return null;

	try {
		return new URL(url);
	} catch {
		return null;
	}
}

export default async function Layout({ children }: LayoutProps) {
	const requestHeaders = await headers();
	const url = currentUrl(requestHeaders);

	// Keep the DatoCMS preview bypass that used to live in the auth middleware.
	const isPreview =
		Boolean(process.env.DATOCMS_PREVIEW_SECRET) &&
		url?.searchParams.get('secret') === process.env.DATOCMS_PREVIEW_SECRET;

	if (!isPreview) {
		const session = await getSession();

		if (!session) {
			const callbackUrl = url ? `${url.pathname}${url.search}` : '/medlem/aktuellt';
			redirect(`/logga-in?callbackUrl=${encodeURIComponent(callbackUrl)}`);
		}
	}

	return <RootLayout backgroundColor={'var(--member-color)'}>{children}</RootLayout>;
}

export async function generateMetadata() {
	return gMetaData();
}
