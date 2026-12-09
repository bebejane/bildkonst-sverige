'use client';

import { useState } from 'react';
import { requestPasswordReset } from '@/lib/actions/requestPasswordReset';

export default function RequestResetForm() {
	const [sent, setSent] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitting(true);

		const formData = new FormData(e.currentTarget);
		const email = String(formData.get('email') ?? '');

		try {
			await requestPasswordReset(email);
		} finally {
			setSubmitting(false);
			setSent(true);
		}
	};

	if (sent) {
		return (
			<p>
				Om adressen tillhör en medlem har vi skickat ett mail med instruktioner
				för att återställa lösenordet.
			</p>
		);
	}

	return (
		<form method='POST' onSubmit={handleSubmit}>
			<input
				id='email'
				name='email'
				type='email'
				placeholder='E-post'
				autoComplete='username'
				required
			/>
			<button type='submit' disabled={submitting}>
				Skicka
			</button>
		</form>
	);
}
