import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			duckets: {
  				purple: '#8B5CF6',
  				'purple-dark': '#7C3AED',
  				'purple-light': '#A78BFA',
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))',
  				hover: 'hsl(var(--primary-hover))',
  				muted: 'hsl(var(--primary-muted))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))',
  				muted: 'hsl(var(--destructive-muted))'
  			},
  			success: {
  				DEFAULT: 'hsl(var(--success))',
  				foreground: 'hsl(var(--success-foreground))',
  				muted: 'hsl(var(--success-muted))'
  			},
  			warning: {
  				DEFAULT: 'hsl(var(--warning))',
  				foreground: 'hsl(var(--warning-foreground))',
  				muted: 'hsl(var(--warning-muted))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))',
  				hover: 'hsl(var(--card-hover))'
  			},
  			status: {
  				building: 'hsl(var(--status-building))',
  				running: 'hsl(var(--status-running))',
  				success: 'hsl(var(--status-success))',
  				failed: 'hsl(var(--status-failed))',
  				idle: 'hsl(var(--status-idle))'
  			},
  			text: {
  				primary: 'hsl(var(--text-primary))',
  				secondary: 'hsl(var(--text-secondary))',
  				tertiary: 'hsl(var(--text-tertiary))',
  				disabled: 'hsl(var(--text-disabled))'
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)',
  			xl: 'var(--radius-xl)',
  			'2xl': 'var(--radius-2xl)'
  		},
  		fontFamily: {
  			sans: [
  				'Commissioner',
  				'system-ui',
  				'-apple-system',
  				'BlinkMacSystemFont',
  				'Segoe UI',
  				'Roboto',
  				'sans-serif'
  			],
  			mono: [
  				'JetBrains Mono',
  				'SF Mono',
  				'Monaco',
  				'Consolas',
  				'monospace'
  			],
  			display: [
  				'Commissioner',
  				'system-ui',
  				'-apple-system',
  				'sans-serif'
  			],
  			commissioner: [
  				'Commissioner',
  				'system-ui',
  				'sans-serif'
  			]
  		},
  		fontSize: {
  			'2xs': [
  				'0.625rem',
  				{
  					lineHeight: '0.875rem'
  				}
  			],
  			xs: [
  				'0.75rem',
  				{
  					lineHeight: '1rem'
  				}
  			],
  			sm: [
  				'0.875rem',
  				{
  					lineHeight: '1.25rem'
  				}
  			],
  			base: [
  				'1rem',
  				{
  					lineHeight: '1.5rem'
  				}
  			],
  			lg: [
  				'1.125rem',
  				{
  					lineHeight: '1.75rem'
  				}
  			],
  			xl: [
  				'1.25rem',
  				{
  					lineHeight: '1.875rem'
  				}
  			],
  			'2xl': [
  				'1.5rem',
  				{
  					lineHeight: '2rem'
  				}
  			],
  			'3xl': [
  				'1.875rem',
  				{
  					lineHeight: '2.25rem'
  				}
  			],
  			'4xl': [
  				'2.25rem',
  				{
  					lineHeight: '2.75rem'
  				}
  			],
  			'5xl': [
  				'3rem',
  				{
  					lineHeight: '3.5rem'
  				}
  			],
  			'6xl': [
  				'3.75rem',
  				{
  					lineHeight: '4.25rem'
  				}
  			]
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'pulse-glow': {
  				'0%, 100%': {
  					opacity: '1',
  					boxShadow: '0 0 24px -5px hsla(271, 81%, 56%, 0.6)'
  				},
  				'50%': {
  					opacity: '0.9',
  					boxShadow: '0 0 35px -5px hsla(271, 81%, 56%, 0.8)'
  				}
  			},
  			'slide-up': {
  				from: {
  					opacity: '0',
  					transform: 'translateY(10px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			'fade-in': {
  				from: {
  					opacity: '0'
  				},
  				to: {
  					opacity: '1'
  				}
  			},
  			'status-building': {
  				'0%': {
  					opacity: '0.5'
  				},
  				'50%': {
  					opacity: '1'
  				},
  				'100%': {
  					opacity: '0.5'
  				}
  			},
  			'progress-bar': {
  				from: {
  					transform: 'translateX(-100%)'
  				},
  				to: {
  					transform: 'translateX(400%)'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
  			'slide-up': 'slide-up 0.3s ease-out',
  			'fade-in': 'fade-in 0.5s ease-out',
  			'status-building': 'status-building 2s ease-in-out infinite',
  			'progress-bar': 'progress-bar 2s ease-in-out infinite'
  		},
  		backgroundImage: {
  			'gradient-primary': 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)',
  			'gradient-purple': 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(280 85% 65%) 100%)',
  			'gradient-success': 'linear-gradient(135deg, hsl(var(--success)) 0%, hsl(142 71% 55%) 100%)',
  			'gradient-mesh': '`radial-gradient(at 40% 20%, hsla(271, 81%, 56%, 0.15) 0px, transparent 50%),\n                         radial-gradient(at 80% 0%, hsla(217, 91%, 60%, 0.1) 0px, transparent 50%),\n                         radial-gradient(at 0% 50%, hsla(271, 81%, 56%, 0.05) 0px, transparent 50%)`'
  		},
  		boxShadow: {
  			'glow-primary': '0 0 24px -5px hsla(271, 81%, 56%, 0.6)',
  			'glow-secondary': '0 0 20px -5px hsla(217, 91%, 60%, 0.5)',
  			'glow-success': '0 0 20px -5px hsla(142, 71%, 45%, 0.5)',
  			'glow-warning': '0 0 20px -5px hsla(38, 92%, 50%, 0.5)',
  			'glow-destructive': '0 0 20px -5px hsla(0, 72%, 51%, 0.5)',
  			'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.5)',
  			'md': '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.4)',
  			'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.4)',
  			'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config