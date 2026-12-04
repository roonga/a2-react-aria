import react from "@astrojs/react"
import starlight from "@astrojs/starlight"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

export default defineConfig({
	integrations: [
		starlight({
			title: "a2ra: A2UI JSON to React Aria",
			favicon: "/favicon.svg",
			logo: {
				dark: "./src/assets/logo-dark.svg",
				light: "./src/assets/logo-light.svg",
				replacesTitle: true,
			},
			description: "Accessible React Aria components for AI-generated UIs",
			customCss: ["./src/styles/custom.css"],
			social: [{ icon: "github", label: "GitHub", href: "https://github.com/roonga/a2-react-aria" }],
			components: {
				ThemeSelect: "./src/components/ThemeToggle.astro",
			},
			expressiveCode: {
				themes: ["one-dark-pro", "one-dark-pro"],
				styleOverrides: {
					borderRadius: "0.4rem",
					codeFontFamily: "'Cascadia Code', 'JetBrains Mono', 'Fira Code', ui-monospace, 'Consolas', monospace",
					codeFontSize: "0.85rem",
					codeLineHeight: "1.65",
					frames: {
						frameBoxShadowCssValue: "0 4px 24px rgba(0,0,0,0.35)",
					},
				},
			},
			editLink: {
				baseUrl: "https://github.com/roonga/a2-react-aria/edit/main/docs/",
			},
			sidebar: [
				{ label: "Guides", items: [{ autogenerate: { directory: "guides" } }] },
				{ label: "Components", items: [{ autogenerate: { directory: "components" } }] },
				{
					label: "Component Explorer ↗",
					link: "https://roonga.github.io/a2-react-aria/storybook/",
					attrs: { target: "_blank", rel: "noopener noreferrer" },
				},
			],
		}),
		react(),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	site: "https://roonga.github.io",
	base: "/a2-react-aria",
})
