'use client';

import Link from 'next/link';
import { useState } from 'react';
import { authClient } from '@/auth/auth-client';

export default function ResetPasswordForm({ token }: { token: string }) {
	const [error, setError] = useState<string | null>(null);
	const [done, setDone] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);

		const formData = new FormData(e.currentTarget);
		const password = String(formData.get('password') ?? '');
		const confirmation = String(formData.get('password_confirmation') ?? '');

		if (password.length < 8) {
			setError('Lösenordet måste vara minst 8 tecken.');
			return;
		}

		if (password !== confirmation) {
			setError('Lösenorden matchar inte.');
			return;
		}

		setSubmitting(true);

		try {
			const { error } = await authClient.resetPassword({ newPassword: password, token });
			if (error) setError(error.message ?? 'Det gick inte att uppdatera lösenordet.');
			else setDone(true);
		} catch (e) {
			setError((e as Error).message ?? 'Det gick inte att uppdatera lösenordet.');
		} finally {
			setSubmitting(false);
		}
	};

	if (done) {
		return (
			<p>
				Ditt lösenord är uppdaterat. <Link href='/logga-in'>Logga in</Link>.
			</p>
		);
	}

	return (
		<>
			<form method='POST' onSubmit={handleSubmit}>
				<input
					id='password'
					name='password'
					type='password'
					placeholder='Nytt lösenord'
					autoComplete='new-password'
					minLength={8}
					required
				/>
				<input
					id='password_confirmation'
					name='password_confirmation'
					type='password'
					placeholder='Bekräfta lösenord'
					autoComplete='new-password'
					minLength={8}
					required
				/>
				<button type='submit' disabled={submitting}>
					Uppdatera lösenord
				</button>
			</form>
			{error && <p style={{ color: 'var(--red)' }}>{error}</p>}
		</>
	);
}
