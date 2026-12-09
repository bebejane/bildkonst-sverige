'use server';

import s from './page.module.scss';
import Article from '@/components/Article';
import LoginForm from '@/components/LoginForm';
import { Metadata } from 'next';

export default async function Login() {
	return (
		<Article id={'login'}>
			<div className={s.form}>
				<LoginForm />
			</div>
		</Article>
	);
}

export async function generateMetadata(): Promise<Metadata> {
	return {
		title: 'Logga in',
	} as Metadata;
}
