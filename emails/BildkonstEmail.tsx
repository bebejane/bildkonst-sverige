import {
	Body,
	Column,
	Container,
	Head,
	Heading,
	Html,
	Preview,
	Row,
	Section,
	Text,
} from '@react-email/components';
import Button from './components/Button';
import Footer from './components/Footer';
import Header from './components/Header';
import { colors, fontFamily, fontSize, lineHeight, siteUrl, spacing } from './components/theme';

export type BildkonstEmailProps = {
	title?: string;
	name?: string;
	text?: string;
	content?: string;
	url?: string;
	button?: string;
	preview?: string;
};

const fonts = `
	@font-face {
		font-family: 'Immortel';
		src: url('${siteUrl}/fonts/ImmortelColeraTrial-Roman.otf') format('opentype');
		font-weight: normal;
		font-style: normal;
	}
	@font-face {
		font-family: 'RomWide';
		src: url('${siteUrl}/fonts/ABCROMWide-Heavy.otf') format('opentype');
		font-weight: bold;
		font-style: normal;
	}
`;

export default function BildkonstEmail({
	title,
	name,
	text,
	content,
	url,
	button,
	preview,
}: BildkonstEmailProps) {
	const heading = title ?? (name ? `Hej ${name}` : undefined);

	return (
		<Html lang='sv'>
			<Head>
				{preview && <Preview>{preview}</Preview>}
				<meta name='color-scheme' content='light' />
				<meta name='supported-color-schemes' content='light' />
				<style>{fonts}</style>
			</Head>
			<Body
				style={{
					backgroundColor: colors.white,
					color: colors.black,
					fontFamily: fontFamily.body,
					fontSize: fontSize.base,
					lineHeight: lineHeight.relaxed,
					margin: 0,
					padding: 0,
				}}
			>
				<Container
					style={{
						maxWidth: 560,
						width: '100%',
						margin: '0 auto',
						paddingLeft: spacing.s6,
						paddingRight: spacing.s6,
					}}
				>
					<Header />
					<Section>
						<Row>
							<Column>
								{heading && (
									<Heading
										style={{
											fontFamily: fontFamily.heading,
											fontSize: fontSize.lg,
											fontWeight: 700,
											lineHeight: lineHeight.tight,
											color: colors.black,
											margin: `0 0 ${spacing.s5}px`,
										}}
									>
										{heading}
									</Heading>
								)}
								{text && (
									<Text
										style={{
											fontFamily: fontFamily.body,
											fontSize: fontSize.base,
											lineHeight: lineHeight.relaxed,
											color: colors.black,
											whiteSpace: 'pre-wrap',
											margin: 0,
										}}
									>
										{text}
									</Text>
								)}
								{content && (
									<Text
										style={{
											fontFamily: fontFamily.body,
											fontSize: fontSize.base,
											lineHeight: lineHeight.relaxed,
											color: colors.black,
											whiteSpace: 'pre-wrap',
											margin: text ? `${spacing.s5}px 0 0` : 0,
										}}
									>
										{content}
									</Text>
								)}
							</Column>
						</Row>
						{url && (
							<Row>
								<Column align='center' style={{ paddingTop: spacing.s6, paddingBottom: spacing.s7 }}>
									<Button href={url}>{button ?? 'Klicka här'}</Button>
								</Column>
							</Row>
						)}
					</Section>
					<Footer />
				</Container>
			</Body>
		</Html>
	);
}

BildkonstEmail.PreviewProps = {
	name: 'Namn',
	title: 'Rubrik',
	text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
	button: 'Klicka här',
	url: siteUrl,
} satisfies BildkonstEmailProps;
