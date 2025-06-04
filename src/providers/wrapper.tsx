"use client"
import React from 'react';

import { SmartLayout } from '@/components/customs/SmartLayout';
import Header from '@/features/common/header';
import TheSidebar from '@/features/common/sidebar';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';

interface Props {
	children: React.ReactNode;
	className?: string;
}

export const Wrapper: React.FC<Props> = ({children, className}) => {
	const isMobile = useIsMobile(1020);
	return (
		<div className={cn("w-full",isMobile ? "h-[calc(100vh-56px)]" : "h-[calc(100vh-64px)]", className)}>
			<Header />
			<SmartLayout direction="horizontal" className={cn("w-full", isMobile ? "h-14" : "h-16", )}>
				<SmartLayout.Header maxSize="240px" minSize="44px" className="border-r border-gray-300">
					<TheSidebar />
				</SmartLayout.Header>
				<SmartLayout.Body scroll>{children}</SmartLayout.Body>
			</SmartLayout>
		</div>
	);
};
