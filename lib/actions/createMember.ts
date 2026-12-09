'use server';

import { z } from 'zod';
import {
	safeSendEmail,
	sendMemberConfirmationEmail,
	sendNewMemberNotificationEmail,
} from '@/lib/controllers/email';
import { Mail, Member, MemberLevel } from '@/types/datocms';
import client from '@/lib/client';

const MemberForm = z.object({
	organization: z.string().min(2, { message: 'Organisationsnamn måste vara minst 2 tecken' }),
	organization_no: z.string().min(2, { message: 'Organisationsnamn måste vara minst 2 tecken' }),
	contact: z.string().min(2, { message: 'Kontakt person är ogiltigt' }),
	email: z.string().email({ message: 'Ogiltig e-post adress' }),
	invoice_address: z.string().min(2, { message: 'Fakturaadress är ogiltig' }),
	level: z
		.string()
		.min(2, { message: 'Medlemsnivå ID är ogiltig' })
		.refine((s) => s !== 'false', 'Medlemsnivå är obligatorisk'),
});

type MemberForm = z.infer<typeof MemberForm>;

export default async function createMember(
	prevState: any,
	formData: FormData,
): Promise<{ data?: any; error?: string; invalid?: any[] }> {
	try {
		const itemTypes = await client.itemTypes.list();
		const memberItemTypeId = itemTypes.find((itemType: any) => itemType.api_key === 'member')?.id;

		if (!memberItemTypeId) throw new Error('Member item type not found');

		const data: Record<string, FormDataEntryValue> = {};

		Object.keys(MemberForm.strict().shape).forEach((key) => (data[key] = formData.get(key)));

		try {
			MemberForm.parse(data);
		} catch (e) {
			const invalid = JSON.parse(e.message) as any[];
			console.log('error', data);
			return { ...data, invalid };
		}

		const mail = (await client.items.list<Mail>({ filter: { type: 'mail' } }))?.[0];

		if (!mail) throw new Error('No mail template texts found');

		const record = await client.items.create<Member>({
			item_type: {
				type: 'item_type',
				id: memberItemTypeId as Member['itemTypeId'],
			},
			...data,
		});

		let levelLabel = String(data.level);

		try {
			const level = await client.items.find<MemberLevel>(String(data.level));
			levelLabel = level.level ?? levelLabel;
		} catch {
			// Keep the id if the level item cannot be read.
		}

		await safeSendEmail(() =>
			sendMemberConfirmationEmail({
				to: record.email as string,
				name: record.contact as string,
				text: mail.confirmation,
			}),
		);

		await safeSendEmail(() =>
			sendNewMemberNotificationEmail({
				to: process.env.POSTMARK_FROM_EMAIL as string,
				content: [
					`Organisation: ${record.organization ?? '–'}`,
					`Organisationsnummer: ${record.organization_no ?? '–'}`,
					`Kontaktperson: ${record.contact ?? '–'}`,
					`E-post: ${record.email ?? '–'}`,
					`Faktureringsadress: ${record.invoice_address ?? '–'}`,
					`Medlemsnivå: ${levelLabel}`,
				].join('\n'),
				url: `${process.env.NEXT_PUBLIC_DATOCMS_BASE_EDITING_URL}/editor/item_types/${memberItemTypeId}/items/${record.id}`,
			}),
		);

		return { data: record };
	} catch (e) {
		console.error(e);
		return { error: e.message };
	}
}
