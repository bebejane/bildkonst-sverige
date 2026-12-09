import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { i18n, locales } from '@better-auth/i18n';
import { db, schema } from '../db';
import { sendResetPasswordEmail } from '@/lib/controllers/email';

const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL ?? process.env.BETTER_AUTH_URL ?? 'http://localhost:3000';

/**
 * better-auth's reset callback bounces with `?error=INVALID_TOKEN` when the
 * `callbackURL` query param is missing or empty, so make sure it's always set.
 */
function withResetCallback(url: string): string {
	try {
		const parsed = new URL(url);
		if (!parsed.searchParams.get('callbackURL')) {
			parsed.searchParams.set('callbackURL', `${siteUrl}/nytt-losenord`);
		}
		return parsed.href;
	} catch {
		return url;
	}
}

function isWelcomeLink(url: string): boolean {
	try {
		const callbackUrl = new URL(url).searchParams.get('callbackURL') ?? '';
		return decodeURIComponent(callbackUrl).includes('welcome=1');
	} catch {
		return false;
	}
}

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'sqlite',
		schema,
	}),
	// Needed for absolute URLs in emails when the API is called server-side.
	baseURL: process.env.BETTER_AUTH_URL ?? siteUrl,
	trustedOrigins: [
		siteUrl,
		process.env.BETTER_AUTH_URL,
		process.env.NEXT_PUBLIC_DATOCMS_BASE_EDITING_URL,
	].filter((origin): origin is string => Boolean(origin)),
	plugins: [
		i18n({
			translations: {
				sv: locales.sv,
			},
			defaultLocale: 'sv',
		}),
	],
	session: {
		expiresIn: 60 * 60 * 24 * 30,
		updateAge: 60 * 60 * 24,
	},
	emailAndPassword: {
		enabled: true,
		// Members never sign up themselves. Accounts are created for approved
		// members by `lib/auth/member-account.ts` on the first password reset.
		disableSignUp: true,
		minPasswordLength: 8,
		maxPasswordLength: 128,
		sendResetPassword: async ({ user, url }) => {
			const link = withResetCallback(url);
			await sendResetPasswordEmail({
				to: user.email,
				url: link,
				welcome: isWelcomeLink(link),
			});
		},
	},
});
