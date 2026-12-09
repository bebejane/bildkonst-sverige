import { Metadata } from 'next';
import Link from 'next/link';
import Article from '@/components/Article';
import ResetPasswordForm from './ResetPasswordForm';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<{ token?: string | string[] }>;

export default async function NewPasswordPage({ searchParams }: { searchParams: SearchParams }) {
	const params = await searchParams;
	const token = Array.isArray(params.token) ? params.token[0] : params.token;

	if (!token) {
		return (
			<Article id='nytt-losenord' title='Nytt lösenord'>
				<div className='structured grid'>
					<p>
						Länken är ogiltig eller har gått ut. <Link href='/aterstall-losenord'>Begär en ny länk</Link>.
					</p>
				</div>
			</Article>
		);
	}

	return (
		<Article id='nytt-losenord' title='Nytt lösenord'>
			<div className='structured grid'>
				<p>Välj ett nytt lösenord för ditt konto.</p>
				<ResetPasswordForm token={token} />
			</div>
		</Article>
	);
}

export async function generateMetadata(): Promise<Metadata> {
	return {
		title: 'Nytt lösenord',
	} as Metadata;
}
