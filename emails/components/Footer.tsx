import { Column, Hr, Link, Row, Section, Text } from '@react-email/components';
import { colors, fontFamily, fontSize, siteUrl, spacing } from './theme';

export default function Footer() {
	return (
		<Section style={{ paddingTop: spacing.s5 }}>
			<Hr style={{ borderColor: colors.border, margin: 0 }} />
			<Row>
				<Column align='center' style={{ paddingTop: spacing.s5 }}>
					<Text
						style={{
							fontFamily: fontFamily.body,
							fontSize: fontSize.sm,
							lineHeight: 1.5,
							color: colors.muted,
							textAlign: 'center',
							margin: 0,
						}}
					>
						Bildkonst Sverige ·{' '}
						<Link href={siteUrl} style={{ color: colors.muted }}>
							{siteUrl.replace(/^https?:\/\//, '')}
						</Link>{' '}
						·{' '}
						<Link href='mailto:info@bildkonstsverige.se' style={{ color: colors.muted }}>
							info@bildkonstsverige.se
						</Link>
					</Text>
				</Column>
			</Row>
		</Section>
	);
}
