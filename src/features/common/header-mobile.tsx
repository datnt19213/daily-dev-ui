"use client";
import React from 'react';

import {
  LucideFlame,
  Plus,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import Image from '@/components/customs/Image';
import { SearchBar } from '@/components/customs/SearchBar';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';

import Avartar from './components/avartar';

const listTabs = [
	{
		name: "For you",
		path: "/",
	},
	{
		name: "Following",
		path: "/following",
	},
	{
		name: "Discussions",
		path: "/discussions",
	},
	{
		name: "Tags",
		path: "/tags",
	},
	{
		name: "Sources",
		path: "/sources",
	},
	{
		name: "Leaderboard",
		path: "/leaderboard",
	},
	{
		name: "Bookmarks",
		path: "/bookmarks",
	},
	{
		name: "History",
		path: "/history",
	},
];

const sampleLogo = "https://avatars.githubusercontent.com/u/10708982?v=4";

const HeaderMobile = () => {
	const isPhone = useIsMobile(656);
	const pathName = usePathname();

	if (pathName === "/")
		return (
			<FlexLayout
				justify="between"
				align="center"
				className="border-b bg-white dark:bg-background absolute top-0 left-0 border-gray-300 dark:border-gray-700 w-full px-4 pr-2 h-12"
			>
				{isPhone && (
					<Link
						href="/"
						className="flex items-center justify-start min-w-[105px] w-fit lg:w-[400px]"
					>
						<Image
							src={sampleLogo}
							alt="logo"
							className="h-[38px]  w-fit object-contain overflow-hidden"
						/>
					</Link>
				)}
				<FlexLayout
					direction="row"
					align="center"
					className="w-full gap-3 overflow-x-auto h-12 scrollbar-none hidden sm:!flex md:hidden "
				>
					<DailyButton
						variant="secondary"
						size="icon"
						className="!min-w-6 !w-6 !h-6 !p-0 border-none rounded-sm"
					>
						<Plus className="min-w-5 h-5 text-gray-500" strokeWidth={1.5} />
					</DailyButton>
					{listTabs.map((item, index) => (
						<Link key={index} href={item.path} className='relative'>
							<DailyButton
								variant={pathName === item.path ? "secondary" : "primary"}
								className={cn(
									"border-transparent !font-bold text-[15px] !shadow-none text-nowrap",
									pathName !== item.path && "!bg-transparent hover:!bg-transparent",
									pathName === item.path ? "!text-black dark:!text-white" : "!text-muted-foreground"
								)}
							>
								{item.name}
							</DailyButton>
							{pathName === item.path && (
								<div 
									className="absolute z-10 h-[2px] bg-black dark:bg-white transition-all duration-300 w-6 left-1/2 -translate-x-1/2 -bottom-1.5"
								/>
							)}
						</Link>
					))}
				</FlexLayout>
				{
					<FlexLayout direction="row" align="center" className="max-w-fit sm:hidden gap-3 w-full">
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

							<Avartar src={sampleLogo} type="mobile" />
						</FlexLayout>
					</FlexLayout>
				}
			</FlexLayout>
		);
	if (pathName.startsWith("/explore"))
		return (
			<FlexLayout direction="row" align="center" className="relative h-[60px] bg w-full mt-4">
				<SearchBar
					placeholder="Search Daily.dev"
					onSearch={() => Promise.resolve([])}
					className="max-w-[calc(100%-24px)] left-1/2 -translate-x-1/2 border-none shadow-none bg-transparent"
					inputClassName="border border-gray-300 dark:border-gray-700 rounded-[12px]"
					panelClassName="bg-white dark:bg-background border border-gray-300 dark:border-gray-700 rounded-[12px] mt-1"
				>
					{({hide}) => (
						<DailyButton
							onClick={() => hide()}
							className="!bg-transparent hover:!bg-transparent font-semibold !rounded-l-none border-l border-gray-300 dark:border-gray-700 !shadow-none h-12 text-[15px] !text-black dark:!text-muted-foreground"
						>
							Cancel
						</DailyButton>
					)}
				</SearchBar>
			</FlexLayout>
		);
};

export default HeaderMobile;

// 