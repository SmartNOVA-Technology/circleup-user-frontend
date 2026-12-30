import type { Metadata } from 'next';
import type { ReactNode, CSSProperties } from 'react';
import { colors, radius, space } from '@circleup/design-tokens';
import './globals.css';
export const metadata: Metadata = { title: 'CircleUp — Bring it all together', description: 'Bring your people, plans, tasks and progress together in one clear space for personal, group and business coordination.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  const theme = { '--background': colors.background, '--surface': colors.surface, '--ink': colors.ink, '--muted': colors.muted, '--primary': colors.primary, '--primary-deep': colors.primaryDeep, '--accent': colors.accent, '--border': colors.border, '--radius': `${radius.lg}px`, '--gap': `${space.lg}px` } as CSSProperties;
  return <html lang="en"><body style={theme}>{children}</body></html>;
}
