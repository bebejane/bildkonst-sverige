import { NextResponse } from 'next/server';

// Exposes the requested URL to server components (the member layout uses it
// for the login callback URL and the DatoCMS preview bypass).
export function proxy(request: Request) {
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set('x-url', request.url);

	return NextResponse.next({
		request: {
			headers: requestHeaders,
		},
	});
}

export const config = {
	matcher: ['/medlem', '/medlem/:path*'],
};
