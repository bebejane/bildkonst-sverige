'use server';

import { apiQuery } from 'next-dato-utils/api';
import { AllApprovedMembersDocument } from '@/graphql';
import { auth } from '@/auth/auth';
import { ensureMemberAccount } from '@/lib/auth/member-account';

const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL ?? process.env.BETTER_AUTH_URL ?? 'http://localhost:3000';

/**
 * Starts the password flow for an approved member. If the member has not set a
 * password yet, the better-auth account is created first. Unknown emails get
 * the same response, so the form never reveals who is a member.
 */
export async function requestPasswordReset(email: string): Promise<{ success: true }> {
	const normalized = email?.trim().toLowerCase();

	if (!normalized) return { success: true };

	try {
		const { allMembers } = await apiQuery(AllApprovedMembersDocument, { all: true });
		const member = allMembers.find(({ email }) => email?.trim().toLowerCase() === normalized);

		if (member?.email) {
			const created = await ensureMemberAccount({
				email: member.email,
				name: member.contact,
			});

			await auth.api.requestPasswordReset({
				body: {
					email: normalized,
					redirectTo: `${siteUrl}/nytt-losenord${created ? '?welcome=1' : ''}`,
				},
			});
		}
	} catch (e) {
		// Log, but always show the same message to the visitor.
		console.error('[requestPasswordReset]', e);
	}

	return { success: true };
}
