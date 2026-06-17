/* Tailwind colour tokens shown in the design-system swatch grid. */
export interface PaletteToken {
	name: string;
	hex: string;
	cls: string;
}

export const PALETTE_TOKENS: PaletteToken[] = [
	{ name: 'brand', hex: '#2D4A35', cls: 'bg-brand' },
	{ name: 'brand-deep', hex: '#243B2A', cls: 'bg-brand-deep' },
	{ name: 'brand-soft', hex: '#8FA882', cls: 'bg-brand-soft' },
	{ name: 'brand-tint', hex: '#DCE5D4', cls: 'bg-brand-tint' },
	{ name: 'surface-2', hex: '#EDE8DF', cls: 'bg-surface-2' },
	{ name: 'surface', hex: '#F5F2EB', cls: 'bg-surface' },
	{ name: 'accent', hex: '#C9A96E', cls: 'bg-accent' },
	{ name: 'true', hex: '#5B7E54', cls: 'bg-true' },
	{ name: 'false', hex: '#B06A55', cls: 'bg-false' }
];
