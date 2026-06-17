// src/lib/brand.ts
// Single source of truth for branding — the only file a new deployer edits
// (alongside the @theme block in src/routes/layout.css and the logo asset).
export const brand = {
	appName: 'Live Quiz', // generic product name
	title: 'Live Quiz', // shown in <title> and headers
	subtitle: '', // optional tagline
	monogram: 'LQ', // 2-letter mark (or use a logo image, see Bucket 3)
	logoMask: '/logo-mask.png', // CSS-mask logo path in /static
	sessionCodeExample: 'QUIZ2025' // placeholder text in code inputs
} as const;
