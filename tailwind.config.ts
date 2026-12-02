import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
    content: ['./index.html', './src/**/*.{vue,ts}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
            },
            keyframes: {
                'dialog-in': {
                    from: { opacity: '0', transform: 'translateY(0.5rem) scale(0.98)' },
                    to: { opacity: '1', transform: 'translateY(0) scale(1)' },
                },
                'drawer-in': {
                    from: { opacity: '0', transform: 'translateX(1.5rem)' },
                    to: { opacity: '1', transform: 'translateX(0)' },
                },
                'q-pulse': {
                    '0%, 100%': { boxShadow: '0 0 0 0 rgb(51 153 137 / 0.55)' },
                    '70%': { boxShadow: '0 0 0 8px rgb(51 153 137 / 0)' },
                },
                'q-flow': {
                    from: { backgroundPosition: '0 0' },
                    to: { backgroundPosition: '40px 0' },
                },
                'q-blink': {
                    '0%, 92%, 100%': { transform: 'scaleY(1)' },
                    '96%': { transform: 'scaleY(0.15)' },
                },
                'q-bob': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-3px)' },
                },
                'q-spin': {
                    to: { transform: 'rotate(360deg)' },
                },
                'q-float': {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '33%': { transform: 'translate(2rem, -1.5rem) scale(1.08)' },
                    '66%': { transform: 'translate(-1.5rem, 1rem) scale(0.95)' },
                },
                'q-gradient': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
                'q-shake': {
                    '0%, 100%': { transform: 'translateX(0)' },
                    '25%': { transform: 'translateX(-2px)' },
                    '75%': { transform: 'translateX(2px)' },
                },
            },
            animation: {
                'dialog-in': 'dialog-in 200ms ease-out',
                'drawer-in': 'drawer-in 220ms ease-out',
                'q-pulse': 'q-pulse 1.8s infinite',
                'q-flow': 'q-flow 1s linear infinite',
                'q-blink': 'q-blink 4s infinite',
                'q-bob': 'q-bob 2.4s ease-in-out infinite',
                'q-spin': 'q-spin 1.2s linear infinite',
                'q-shake': 'q-shake 0.5s ease-in-out 3',
                'q-float': 'q-float 14s ease-in-out infinite',
                'q-float-slow': 'q-float 20s ease-in-out infinite reverse',
                'q-gradient': 'q-gradient 8s ease infinite',
            },
            backgroundImage: {
                'q-flow': 'repeating-linear-gradient(90deg, #339989 0 10px, #7DE2D1 10px 20px)',
            },
            backgroundSize: {
                'q-flow': '40px 100%',
            },
            boxShadow: {
                card: '0 1px 2px rgb(19 21 21 / 0.04), 0 32px 64px -32px rgb(19 21 21 / 0.25)',
                soft: '0 1px 2px rgb(19 21 21 / 0.04), 0 8px 24px -12px rgb(19 21 21 / 0.18)',
            },
            colors: {
                background: token('background'),
                foreground: token('foreground'),
                surface: {
                    DEFAULT: token('surface'),
                    foreground: token('surface-foreground'),
                },
                muted: {
                    DEFAULT: token('muted'),
                    foreground: token('muted-foreground'),
                },
                border: token('border'),
                input: token('input'),
                ring: token('ring'),

                // Escala de marca: Pearl Aqua (300) e Verdigris (500) compartilham o mesmo matiz.
                primary: {
                    DEFAULT: token('primary'),
                    foreground: token('primary-foreground'),
                    50: '#E9FCF7',
                    100: '#CDF7EE',
                    200: '#A6EFE1',
                    300: '#7DE2D1',
                    400: '#4FBFAD',
                    500: '#339989',
                    600: '#1B7C6F',
                    700: '#136358',
                    800: '#0F4D44',
                    900: '#0D3B34',
                    950: '#05221E',
                },
                secondary: {
                    DEFAULT: token('secondary'),
                    foreground: token('secondary-foreground'),
                },
                accent: {
                    DEFAULT: token('accent'),
                    foreground: token('accent-foreground'),
                },

                // Escala neutra: Snow (50), Graphite (900) e Onyx (950).
                neutral: {
                    50: '#FFFAFB',
                    100: '#F0F0ED',
                    200: '#E1E1DE',
                    300: '#CECECA',
                    400: '#A5A5A1',
                    500: '#80807C',
                    600: '#636460',
                    700: '#4D4D49',
                    800: '#3B3B37',
                    900: '#2B2C28',
                    950: '#131515',
                },

                success: {
                    DEFAULT: token('success'),
                    foreground: token('success-foreground'),
                    50: '#F0FDF4',
                    700: '#15803D',
                },
                warning: {
                    DEFAULT: token('warning'),
                    foreground: token('warning-foreground'),
                    50: '#FFFBEB',
                    700: '#B45309',
                },
                danger: {
                    DEFAULT: token('danger'),
                    foreground: token('danger-foreground'),
                    50: '#FEF2F2',
                    700: '#B91C1C',
                },
                info: {
                    DEFAULT: token('info'),
                    foreground: token('info-foreground'),
                },
            },
        },
    },
    plugins: [],
} satisfies Config;
