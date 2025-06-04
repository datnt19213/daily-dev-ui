"use client";

import * as React from 'react';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

import { useThemeStore } from '@/store/state';

export function ThemeProvider({
	children,
	...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const {theme} = useThemeStore();
	return (
		<NextThemesProvider
			attribute="class"
			defaultTheme={theme}
			enableSystem
			disableTransitionOnChange
		>
			{children}
		</NextThemesProvider>
	);
}
