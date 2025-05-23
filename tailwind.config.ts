import type { Config } from 'tailwindcss'

const toRem = (px: number, base = 16): string => `${px / base}rem`;

const colors = {
	blue: '#6495ED',
	'dark-50': '#989FA1',
	'dark-40': '#ADB2B4',
	'dark-30': '#C1C5C7',
	'dark-20': '#D6D8D9',
	'dark-10': '#EAECEC',
	'dark-05': '#F5F5F6',
	error: '#FF5B37',
	white: '#FFFFFF',
	inherit: 'inherit',
	current: 'currentColor',
	transparent: 'transparent',
	gray: '#F8F8F8',
	blackBlue: '#33444A',
	dark: '#0F0F0F',
	accent: '#E50914',
	'accent-18': '#E509142D',
	light: '#F5F5F5',
	'light-18': '#F5F5F5CC',
};

export default <Partial<Config>>{
	theme: {
		screens: {
			xs: '320px',
			mob: '360px',
			desk: '431px',
			wide: '1921px',
		},
		colors,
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
	}
}
