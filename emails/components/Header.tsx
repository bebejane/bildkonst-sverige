import { Column, Img, Row, Section } from '@react-email/components';
import { siteUrl, spacing } from './theme';

export default function Header() {
	return (
		<Section style={{ paddingTop: spacing.s8, paddingBottom: spacing.s6 }}>
			<Row>
				<Column align='center'>
					<Img
						src={`${siteUrl}/images/logo.png`}
						alt='Bildkonst Sverige'
						width='180'
						style={{ display: 'block', margin: '0 auto', width: '180px', height: 'auto' }}
					/>
				</Column>
			</Row>
		</Section>
	);
}
