import * as postmark from 'postmark';

const client = new postmark.ServerClient(process.env.POSTMARK_API_TOKEN as string);

const fromEmail = process.env.POSTMARK_FROM_EMAIL as string;
const fromName = process.env.POSTMARK_FROM_NAME;

const defaultOptions = {
	From: fromName ? `${fromName} <${fromEmail}>` : fromEmail,
};

export async function sendEmail({
	to,
	subject,
	html,
	text,
	replyTo,
}: {
	to: string;
	subject: string;
	html: string;
	text: string;
	replyTo?: string;
}) {
	const res = await client.sendEmail({
		...defaultOptions,
		To: to,
		Subject: subject,
		HtmlBody: html,
		TextBody: text,
		ReplyTo: replyTo,
	});

	if (res.ErrorCode)
		throw new Error(`Det uppstod ett fel när mailet skickades. (${res.ErrorCode}) ${res.Message}`);

	return res;
}
