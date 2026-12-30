/** Foundation values; review against the approved v2.5 visual specification before feature screens. */
export const colors = {
  background: '#F6F5FC', surface: '#FFFFFF', primary: '#5145CD', primaryDeep: '#382F9B',
  ink: '#211B38', muted: '#625C76', border: '#E6E1F1', accent: '#EEEAFE',
  success: '#166534', warning: '#92400E', danger: '#B91C1C',
} as const;
export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 8, md: 12, lg: 20, pill: 999 } as const;
export const typography = { body: 16, small: 14, heading: 28, display: 38 } as const;
