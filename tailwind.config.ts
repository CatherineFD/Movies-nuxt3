import type { Config } from 'tailwindcss'

const toRem = (px: number, base = 16): string => `${px / base}rem`;

export default <Partial<Config>>{
	theme: {
		screens: {
			xs: '320px',
			mob: '360px',
			desk: '431px',
			wide: '1921px',
		},
		fontFamily: {
			base: ['Geologica', 'Arial', 'arial', 'helvetica', 'sans-serif'],
		},
		fontSize: {
			'2xs': [toRem(12), { lineHeight: toRem(18), fontWeight: 300 }],
			xs: [toRem(15), { lineHeight: toRem(24), fontWeight: 300 }],
			sm: [toRem(16), { lineHeight: toRem(21), fontWeight: 300 }],
			base: [toRem(18), { lineHeight: toRem(27), fontWeight: 300 }],
			lg: [toRem(24), { lineHeight: toRem(36), fontWeight: 300 }],
			xl: [toRem(30), { lineHeight: toRem(42), fontWeight: 300 }],
			'2xl': [toRem(42), { lineHeight: toRem(48), fontWeight: 400 }],
			'3xl': [toRem(48), { lineHeight: toRem(52), fontWeight: 400 }],
			'4xl': [toRem(54), { lineHeight: toRem(54), fontWeight: 400 }],
			'5xl': [toRem(56), { lineHeight: toRem(69), fontWeight: 400 }],
			'6xl': [toRem(64), { lineHeight: toRem(78), fontWeight: 400 }],
			'7xl': [toRem(100), { lineHeight: toRem(100), fontWeight: 400 }],
			'8xl': [toRem(120), { lineHeight: toRem(126), fontWeight: 400 }],
			'9xl': [toRem(180), { lineHeight: toRem(180), fontWeight: 400 }],
			standard: [toRem(24), { lineHeight: toRem(24), fontWeight: 300 }],
		},
		colors: {
			'bg-main': '#0F0F0F',
			'bg-accent': '#E50914',
			'bg-accent-18': '#E509142D',
			'text-main': '#F5F5F5',
		},
	}
}
