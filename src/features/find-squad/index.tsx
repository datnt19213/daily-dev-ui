"use client";
import React from 'react';

import {
  Atom,
  Plus,
} from 'lucide-react';

import {
  DailyButton,
  FlexLayout,
} from '@/components/customs';
import { useIsMobile } from '@/hooks/common/useMobile';
import PageContainer from '@/providers/page-container';

import { BoxScroller } from './components/box-scroller';
import { ListCategory } from './components/list-category';

const list = [
	{title: "Discover", url: "/find-squads"},
	{title: "Featured", url: "/find-squads/featured"},
	{title: "Languages", url: "/find-squads/languages"},
	{title: "Web", url: "/find-squads/web"},
	{title: "Mobile", url: "/find-squads/mobile"},
	{title: "DevOps & Cloud", url: "/find-squads/devops-cloud"},
	{title: "AI", url: "/find-squads/ai"},
	{title: "Games", url: "/find-squads/games"},
	{title: "DevTools", url: "/find-squads/devtools"},
	{title: "Career", url: "/find-squads/career"},
	{title: "Open Source", url: "/find-squads/open-source"},
	{title: "DevRel", url: "/find-squads/devrel"},
	{title: "Fun", url: "/find-squads/fun"},
];

export const FindTheSquads = () => {
  const isMobile = useIsMobile(1020);
	return (
		<PageContainer className="w-full !pt-0 md:!pt-16 ">
			<FlexLayout direction="col" className="relative h-full w-full px-1 sm:px-4 py-4 md:px-20 md:py-5">
				<BgGradient />
				{isMobile && <FlexLayout
					direction="row"
					justify="between"
					align="center"
					className="relative z-[2] w-full h-14"
				>
					<h1 className="text-2xl font-bold text-black dark:text-white">Squads</h1>
					<DailyButton className="bg-black dark:bg-white text-white w-fit dark:text-black hover:bg-black/90 !text-base h-10 !font-bold dark:hover:bg-white/90 transition-all duration-300">
						<Plus strokeWidth={1.5} className="text-white dark:text-black" /> New Squad
					</DailyButton>
				</FlexLayout>}
				<FlexLayout direction="col" className="relative z-[2] w-full h-14">
					<ListCategory items={list} />
				</FlexLayout>
				<FlexLayout direction="col" className="relative z-[2] w-full h-full mt-4 gap-8 bg-gradient-to-b sm:bg-none from-white dark:from-background to-[#1C1428]">
					<BoxScroller
						boxLabel={
							<FlexLayout direction="row" align="center" className="gap-2">
								<Atom size={32} className="text-black dark:text-white" />
								<h2 className="text-2xl font-bold text-black dark:text-white">Featured</h2>
							</FlexLayout>
						}
						type={"complex"}
					/>
				</FlexLayout>
				<FlexLayout direction="col" className="relative z-[2] w-full h-full mt-8 gap-8">
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Languages</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Web</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
					<BoxScroller
						boxLabel={<h2 className="text-2xl font-bold text-black dark:text-white">Mobile</h2>}
						type={"simple"}
					/>
				</FlexLayout>
			</FlexLayout>
		</PageContainer>
	);
};

const BgGradient = () => {
	return (
		<div className="absolute inset-0 hidden sm:block bg-gradient-to-b from-white dark:from-[#0e1217] to-[#ce3df3] max-h-[400px] h-full"></div>
	);
};
