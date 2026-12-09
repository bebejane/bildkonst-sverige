import { randomBytes, randomUUID } from 'node:crypto';
import { auth } from '@/auth/auth';

type MemberAccountInput = {
	email: string;
	name?: string | null;
};

/**
 * Creates a better-auth user for an approved member so they can set a password
 * through better-auth's reset flow. Members never sign up themselves, so this
 * is the only place accounts are created.
 *
 * Returns true when the account was just created (used to choose the "welcome"
 * email copy instead of the regular reset copy).
 */
export async function ensureMemberAccount(member: MemberAccountInput): Promise<boolean> {
	const email = member.email.trim().toLowerCase();
	if (!email) throw new Error('Member has no email address');

	const ctx = await auth.$context;
	const existing = await ctx.internalAdapter.findUserByEmail(email);

	if (existing?.user) return false;

	const password = randomBytes(32).toString('base64url');
	const hashedPassword = await ctx.password.hash(password);

	try {
		const user = await ctx.internalAdapter.createUser(
			{
				id: randomUUID(),
				email,
				name: member.name?.trim() || email,
				emailVerified: true,
			},
			{ method: 'email-password' },
		);

		if (!user) throw new Error(`Could not create auth user for ${email}`);

		await ctx.internalAdapter.createAccount({
			id: randomUUID(),
			userId: user.id,
			accountId: user.id,
			providerId: 'credential',
			password: hashedPassword,
		});

		return true;
	} catch (e) {
		// A concurrent request may have created the user first.
		const user = await ctx.internalAdapter.findUserByEmail(email);
		if (user?.user) return false;
		throw e;
	}
}
