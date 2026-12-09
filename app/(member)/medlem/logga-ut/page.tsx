'use client';

import s from './page.module.scss';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/auth/auth-client';

export default function Logout() {
	const router = useRouter();

	useEffect(() => {
		authClient
			.signOut({})
			.catch((error) => console.error('Sign out error', error))
			.finally(() => router.replace('/'));
	}, [router]);

	return (
		<article className={s.article}>
			<p>Loggar ut...</p>
		</article>
	);
}
