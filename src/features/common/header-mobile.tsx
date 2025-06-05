"use client";
import React from 'react';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import { SearchBar } from '@/components/customs/SearchBar';
import { useIsMobile } from '@/hooks/common/useMobile';
import { usePathname } from 'next/navigation';
import Image from "@/components/customs/Image";
import Link from 'next/link';
import { LucideFlame, Settings } from 'lucide-react';

const sampleLogo = "https://avatars.githubusercontent.com/u/10708982?v=4";

const HeaderMobile = () => {
	const isMobile = useIsMobile(1020);
	const pathName = usePathname();

	if(pathName === "/") return (
		<FlexLayout
			justify="between"
			align="center"
			className="border-b bg-white dark:bg-background absolute top-0 left-0 border-gray-300 dark:border-gray-700 w-full px-4 pr-2 h-12"
		>
				<Link href="/" className="flex items-center justify-start min-w-[105px] w-fit lg:w-[400px]">
					<Image src={sampleLogo} alt="logo" className="h-[38px]  w-fit object-contain overflow-hidden" />
				</Link>
			<FlexLayout direction="row" align="center" className="max-w-fit gap-3 w-full">
				<FlexLayout
					direction="row"
					align="center"
					className="gap-0 h-10 bg-gray-100 dark:bg-transparent rounded-[12px] min-w-fit px-1"
				>
					<DailyButton
						variant="ghost"
						className="!h-8 !w-fit !rounded-[8px] flex items-center justify-center !px-2 hover:!bg-gray-200"
					>
						<span className="text-destructive font-bold pt-1.5 text-[15px]">5</span>
						<LucideFlame className="!size-5 !text-destructive" />
					</DailyButton>
					<div className="h-8 my-auto w-[1px] bg-gray-300 dark:bg-gray-700"></div>
					<DailyButton
						variant="ghost"
						className="!h-8 !w-fit !rounded-[8px] flex items-center justify-center !px-2 hover:!bg-gray-200"
					>
						<Settings className="!size-5 !text-chart-4" />
					</DailyButton>

						<Image
							src={sampleLogo}
							alt="logo"
							className="!size-8 w-fit object-contain rounded-[8px] border border-gray-200"
						/>
				</FlexLayout>
			</FlexLayout>
		</FlexLayout>
	)
	if(pathName.startsWith("/explore")) return (
		<FlexLayout
			direction="row"
			align="center"
			className="relative h-[60px] bg w-full mt-4"
		>
			<SearchBar placeholder="Search Daily.dev" onSearch={() => Promise.resolve([])} className='max-w-[calc(100%-24px)] left-1/2 -translate-x-1/2 border-none shadow-none bg-transparent' inputClassName='border border-gray-300 dark:border-gray-700 rounded-[12px]'
				panelClassName='bg-white dark:bg-background border border-gray-300 dark:border-gray-700 rounded-[12px] mt-1'
				>
				{
					({hide}) => (
						<DailyButton onClick={() => hide()} className='!bg-transparent hover:!bg-transparent font-semibold !rounded-l-none border-l border-gray-300 dark:border-gray-700 !shadow-none h-12 text-[15px] !text-black dark:!text-muted-foreground'>Cancel</DailyButton>
					)
				}
			</SearchBar>
		</FlexLayout>
	);
};

export default HeaderMobile;
