"use client";
import React from 'react';

import { useTheme } from 'next-themes';

import { SmartLayout } from '@/components/customs/SmartLayout';
import { Button } from '@/components/ui/button';
import Header from '@/features/common/header';
import HeaderMobile from '@/features/common/header-mobile';
import TheSidebar from '@/features/common/sidebar';
import TheSidebarMobile from '@/features/common/sidebar-mobile';
import TheSidebarPhone from '@/features/common/sidebar-phone';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';
import { useWrapperRefStore } from '@/store/state/wrapper';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useSideNavStore } from '@/store/state/sidenav';
import SideNavigation from '@/features/common/sidenavigation';

interface Props {
	children: React.ReactNode
	className?: string;
}

export const Wrapper: React.FC<Props> = ({ children, className }) => {
	const isMobile = useIsMobile(1260);
	const isSwap = useIsMobile(1020);
	const isPhone = useIsMobile(656);
	const { setTheme, theme } = useTheme();
	const ref = React.useRef<HTMLDivElement | any>(null);
	const { setContainerRef } = useWrapperRefStore();
	const { close, open, status } = useSideNavStore();

	React.useEffect(() => {
		if (ref.current) {
			setContainerRef(ref);
		}
	}, [ref.current]);
	return (
		<div className={cn("w-full h-dvh", className)}>
			{!isSwap && <Header />}
			<Button className='fixed bottom-4 right-4 z-10' onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Toggle Theme</Button>
			<SmartLayout direction="horizontal" className={cn("w-full h-16")}>
				{!isPhone && (
					<SmartLayout.Header
						maxSize="240px"
						minSize="44px"
						className={cn(
							"border-r bg-white dark:bg-background border-gray-300 dark:border-gray-700",
							isMobile ? "pt-0 flex justify-center" : "pt-16",
							isSwap ? "z-[10]" : "z-[0]"
						)}
					>
						{isSwap && <TheSidebarMobile />}
						{!isSwap && <TheSidebar isCollapsed={isMobile} />}
					</SmartLayout.Header>
				)}
				<SmartLayout.Body ref={ref} scroll={{
					y: true
				}} className={cn("w-full")}>
					{isPhone && <TheSidebarPhone />}
					{isSwap && <HeaderMobile />}
					{children}
				</SmartLayout.Body>
			</SmartLayout>
			{isPhone && <Sheet open={status} onOpenChange={() => close()}>
				<SheetContent side='left' className='w-full !min-w-full'>
					<SheetHeader>
						<SheetTitle>Are you absolutely sure?</SheetTitle>
					</SheetHeader>
				</SheetContent>
			</Sheet>}
			{/* <SideNavigation /> */}
		</div>
	);
};
