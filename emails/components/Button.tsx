import { Button as EmailButton, ButtonProps } from '@react-email/components';
import { colors, fontFamily, fontSize, lineHeight, spacing } from './theme';

export default function Button(props: ButtonProps) {
	return (
		<EmailButton
			{...props}
			style={{
				backgroundColor: colors.orange,
				color: colors.black,
				fontFamily: fontFamily.button,
				fontSize: fontSize.sm,
				fontWeight: 700,
				letterSpacing: '0.1em',
				textTransform: 'uppercase',
				textDecoration: 'none',
				lineHeight: lineHeight.tight,
				padding: `${spacing.s4}px ${spacing.s7}px`,
				borderRadius: 0,
				marginTop: spacing.s6,
				marginBottom: spacing.s4,
			}}
		/>
	);
}
