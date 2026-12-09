'use client';

import Link from 'next/link';
import cn from 'classnames';
import { useState } from 'react';
import { authClient } from '@/auth/auth-client';
import s from './LoginForm.module.scss';

function safeCallbackUrl() {
	if (typeof window === 'undefined') return '/medlem/aktuellt';
	const callbackUrl = new URLSearchParams(window.location.search).get('callbackUrl');

	if (callbackUrl?.startsWith('/') && !callbackUrl.startsWith('//')) return callbackUrl;
	return '/medlem/aktuellt';
}

function errorMessage(error: { code?: string; message?: string } | null) {
	switch (error?.code) {
		case 'INVALID_EMAIL_OR_PASSWORD':
			return 'Felaktigt e-post eller lösenord';
		case 'EMAIL_NOT_VERIFIED':
			return 'Du behöver verifiera din e-postadress.';
		case 'TOO_MANY_REQUESTS':
			return 'För många försök. Försök igen senare.';
		default:
			return error?.message ?? 'Något gick fel, försök igen.';
	}
}

export default function LoginForm() {
	const [error, setError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);

	const handleSignin = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);
		setSubmitting(true);

		const formData = new FormData(e.currentTarget);

		try {
			const { error } = await authClient.signIn.email({
				email: String(formData.get('email') ?? ''),
				password: String(formData.get('password') ?? ''),
				callbackURL: safeCallbackUrl(),
			});

			if (error) setError(errorMessage(error));
		} catch (error) {
			setError(errorMessage(error as { message?: string }));
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<>
			<form
				method='POST'
				onSubmit={handleSignin}
				className={cn(s.loginForm, submitting && s.submitting)}
				onClick={(e) => e.stopPropagation()}
			>
				<input
					id='email'
					name='email'
					type='email'
					placeholder='E-post'
					autoComplete='username'
					required
				/>
				<input
					id='password'
					name='password'
					type='password'
					placeholder='Lösenord'
					autoComplete='current-password'
					required
				/>

				<button onClick={(e) => e.stopPropagation()} disabled={submitting}>
					Logga in
				</button>
				<Link href='/aterstall-losenord' className={s.forgot} onClick={(e) => e.stopPropagation()}>
					Glömt lösenord?
				</Link>
			</form>
			{error && (
				<div className={s.loginError}>
					<span>{error}</span>
				</div>
			)}
		</>
	);
}
