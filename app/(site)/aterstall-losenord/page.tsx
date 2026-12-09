import { Metadata } from 'next';
import Article from '@/components/Article';
import RequestResetForm from './RequestResetForm';

export default async function RequestResetPasswordPage() {
	return (
		<Article id='aterstall-losenord' title='Återställ lösenord'>
			<div className='structured grid'>
				<p>
					Skriv in e-postadressen som är kopplad till ditt medlemskap. Vi skickar
					dig en länk där du kan välja ett nytt lösenord.
				</p>
				<RequestResetForm />
			</div>
		</Article>
	);
}

export async function generateMetadata(): Promise<Metadata> {
	return {
		title: 'Återställ lösenord',
	} as Metadata;
}
