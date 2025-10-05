/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from 'tailwindcss-animate';

export default {
    darkMode: ["class"],
    content: [
        './pages/**/*.{js,jsx}',
        './components/**/*.{js,jsx}',
        './app/**/*.{js,jsx}',
        './src/**/*.{js,jsx}',
    ],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                border: "var(--color-border)", /* baby-pink-20 */
                input: "var(--color-input)", /* elevated-surface */
                ring: "var(--color-ring)", /* baby-pink */
                background: "var(--color-background)", /* warm-white */
                foreground: "var(--color-foreground)", /* charcoal */
                primary: {
                    DEFAULT: "var(--color-primary)", /* baby-pink */
                    foreground: "var(--color-primary-foreground)", /* charcoal */
                },
                secondary: {
                    DEFAULT: "var(--color-secondary)", /* deeper-pink */
                    foreground: "var(--color-secondary-foreground)", /* charcoal */
                },
                destructive: {
                    DEFAULT: "var(--color-destructive)", /* muted-coral */
                    foreground: "var(--color-destructive-foreground)", /* white */
                },
                muted: {
                    DEFAULT: "var(--color-muted)", /* elevated-surface */
                    foreground: "var(--color-muted-foreground)", /* mid-tone-gray */
                },
                accent: {
                    DEFAULT: "var(--color-accent)", /* soft-mint-green */
                    foreground: "var(--color-accent-foreground)", /* charcoal */
                },
                popover: {
                    DEFAULT: "var(--color-popover)", /* elevated-surface */
                    foreground: "var(--color-popover-foreground)", /* charcoal */
                },
                card: {
                    DEFAULT: "var(--color-card)", /* elevated-surface */
                    foreground: "var(--color-card-foreground)", /* charcoal */
                },
                success: {
                    DEFAULT: "var(--color-success)", /* soft-green */
                    foreground: "var(--color-success-foreground)", /* white */
                },
                warning: {
                    DEFAULT: "var(--color-warning)", /* peachy-orange */
                    foreground: "var(--color-warning-foreground)", /* charcoal */
                },
                error: {
                    DEFAULT: "var(--color-error)", /* muted-coral */
                    foreground: "var(--color-error-foreground)", /* white */
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                body: ['Inter', 'sans-serif'],
                caption: ['Source Sans Pro', 'sans-serif'],
                data: ['JetBrains Mono', 'monospace'],
            },
            fontSize: {
                'xs': ['0.75rem', { lineHeight: '1rem' }],
                'sm': ['0.875rem', { lineHeight: '1.25rem' }],
                'base': ['1rem', { lineHeight: '1.5rem' }],
                'lg': ['1.125rem', { lineHeight: '1.75rem' }],
                'xl': ['1.25rem', { lineHeight: '1.75rem' }],
                '2xl': ['1.5rem', { lineHeight: '2rem' }],
                '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
                '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
                '5xl': ['3rem', { lineHeight: '1' }],
                '6xl': ['3.75rem', { lineHeight: '1' }],
            },
            boxShadow: {
                'soft': '0 2px 4px var(--shadow-primary), 0 1px 2px var(--shadow-neutral)',
                'elevated': '0 4px 8px var(--shadow-primary), 0 2px 4px var(--shadow-neutral)',
                'modal': '0 12px 24px var(--shadow-primary), 0 4px 8px var(--shadow-neutral)',
            },
            animation: {
                'gentle-bounce': 'gentle-bounce 0.3s ease-out',
                'soft-pulse': 'soft-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                'gentle-bounce': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-2px)' },
                },
                'soft-pulse': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.8' },
                },
            },
            transitionDuration: {
                '300': '300ms',
                '150': '150ms',
            },
            transitionTimingFunction: {
                'smooth': 'ease-out',
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
            },
            zIndex: {
                '100': '100',
                '200': '200',
                '300': '300',
            },
        },
    },
    plugins: [
        tailwindcssAnimate,
    ],
}