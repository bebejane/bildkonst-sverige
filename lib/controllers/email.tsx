import { render } from '@react-email/components';
import BildkonstEmail, { BildkonstEmailProps } from '@/emails/BildkonstEmail';
import { sendEmail } from '@/lib/postmark';
import { siteUrl } from '@/emails/components/theme';

type TemplateEmail = BildkonstEmailProps & {
	to: string;
	subject: string;
};

export async function sendTemplateEmail({ to, subject, ...props }: TemplateEmail) {
	const element = <BildkonstEmail {...props} />;

	return sendEmail({
		to,
		subject,
		html: await render(element),
		text: await render(element, { plainText: true }),
	});
}

/**
 * Runs an email send without letting failures bubble up. Use it after a write
 * has already been committed, so a mail outage can never turn a successful
 * operation into a 500.
 */
export async function safeSendEmail(send: () => Promise<void>): Promise<void> {
	try {
		await send();
	} catch (e) {
		console.error('[email] send failed', e);
	}
}

export async function sendMemberConfirmationEmail({
	to,
	name,
	text,
}: {
	to: string;
	name?: string;
	text?: string;
}): Promise<void> {
	await sendTemplateEmail({
		to,
		subject: 'Tack för din ansökan till Bildkonst Sverige',
		title: 'Tack för din ansökan',
		name,
		text:
			text ??
			'Vi har tagit emot din ansökan och återkommer så snart den har behandlats.',
		preview: 'Tack för din ansökan till Bildkonst Sverige',
	});
}

export async function sendNewMemberNotificationEmail({
	to,
	content,
	url,
}: {
	to: string;
	content: string;
	url: string;
}): Promise<void> {
	await sendTemplateEmail({
		to,
		subject: 'Ny medlemsansökan',
		title: 'Ny medlemsansökan',
		text: 'Det har inkommit en ny medlemsansökan.',
		content,
		url,
		button: 'Öppna i DatoCMS',
		preview: 'Ny medlemsansökan',
	});
}

export async function sendMemberApprovedEmail({
	to,
	name,
	text,
}: {
	to: string;
	name?: string;
	text?: string;
}): Promise<void> {
	await sendTemplateEmail({
		to,
		subject: 'Välkommen som medlem i Bildkonst Sverige',
		title: 'Välkommen som medlem',
		name,
		text: text ?? 'Ditt medlemskap i Bildkonst Sverige är nu aktiverat.',
		content:
			'Klicka på knappen och ange din e-postadress för att få en länk där du väljer ditt lösenord.',
		url: `${siteUrl}/aterstall-losenord`,
		button: 'Välj lösenord',
		preview: 'Välkommen som medlem i Bildkonst Sverige',
	});
}

export async function sendResetPasswordEmail({
	to,
	url,
	welcome,
}: {
	to: string;
	url: string;
	welcome?: boolean;
}): Promise<void> {
	await sendTemplateEmail({
		to,
		subject: welcome ? 'Välkommen till Bildkonst Sverige' : 'Återställ ditt lösenord',
		title: welcome ? 'Välkommen till Bildkonst Sverige' : 'Återställ ditt lösenord',
		text: welcome
			? 'Ditt medlemskonto är klart. Klicka på knappen nedan för att välja ditt lösenord. Länken gäller i en timme.'
			: 'Klicka på knappen nedan för att välja ett nytt lösenord. Länken gäller i en timme.',
		url,
		button: 'Välj lösenord',
		preview: welcome
			? 'Välj ett lösenord till ditt medlemskonto'
			: 'Återställ ditt lösenord',
	});
}
