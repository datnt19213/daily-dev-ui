"use client";
import React from 'react';

import { SmartLayout } from '@/components/customs/SmartLayout';
import Header from '@/features/common/header';
import HeaderMobile from '@/features/common/header-mobile';
import TheSidebar from '@/features/common/sidebar';
import TheSidebarMobile from '@/features/common/sidebar-mobile';
import TheSidebarPhone from '@/features/common/sidebar-phone';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';

interface Props {
	children: React.ReactNode;
	className?: string;
}

export const Wrapper: React.FC<Props> = ({children, className}) => {
	const isMobile = useIsMobile(1260);
	const isSwap = useIsMobile(1020);
	const isPhone = useIsMobile(656);
	return (
		<div className={cn("w-full", isMobile ? "h-[calc(100vh)]" : "h-[calc(100vh-64px)]", className)}>
			{!isSwap && <Header />}
			<SmartLayout direction="horizontal" className={cn("w-full h-16")}>
				{!isPhone && (
					<SmartLayout.Header
						maxSize="240px"
						minSize="44px"
						className={cn(
							"border-r bg-white dark:bg-foreground border-gray-300",
							isMobile ? "pt-0 flex justify-center" : "pt-16",
							isSwap ? "z-[10]" : "z-[0]"
						)}
					>
						{isSwap && <TheSidebarMobile />}
						{!isSwap && <TheSidebar isCollapsed={isMobile} />}
					</SmartLayout.Header>
				)}
				<SmartLayout.Body scroll className={cn("w-full")}>
					{isPhone && <TheSidebarPhone />}
					{isSwap && <HeaderMobile />}
					{children}
				</SmartLayout.Body>
			</SmartLayout>
		</div>
	);
};
