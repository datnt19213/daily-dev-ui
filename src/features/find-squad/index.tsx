"use client";
import React from 'react';

import {
  Atom,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { FlexLayout } from '@/components/customs';
import { Button } from '@/components/ui/button';
import { useHorizontalScroll } from '@/hooks/common/useScrollHorizonal';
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
	const {containerRef, scroll} = useHorizontalScroll();
	return (
		<PageContainer className="w-full h-full pt-0">
			<FlexLayout direction="col" className="relative h-full w-full p-1 md:px-20 md:py-5">
				<BgGradient />
				<FlexLayout direction="col" className="relative z-[2] w-full h-14">
					<ListCategory items={list} />
				</FlexLayout>
				<FlexLayout direction="col" className="relative z-[2] w-full h-full mt-4">
					<BoxScroller ref={containerRef} boxLabel={
            <RowLabel title={"Featured"} onClick={(key) => scroll(key)} navigate={() => {}}/>
          } type={"complex"} />
					<BoxScroller ref={containerRef} boxLabel={
            <RowLabel title={"Languages"} onClick={(key) => scroll(key)} navigate={() => {}}/>
          } type={"simple"} />
					<BoxScroller ref={containerRef} boxLabel={
            <RowLabel title={"Web"} onClick={(key) => scroll(key)} navigate={() => {}}/>
          } type={"simple"} />
					<BoxScroller ref={containerRef} boxLabel={
            <RowLabel title={"Mobile"} onClick={(key) => scroll(key)} navigate={() => {}}/>
          } type={"simple"} />
				</FlexLayout>
			</FlexLayout>
		</PageContainer>
	);
};

const BgGradient = () => {
	return (
		<div className="absolute inset-0 bg-gradient-to-b from-[#0e1217] to-[#ce3df3] max-h-[400px] h-full opacity-50"></div>
	);
};

interface RowLabelProps {
	title?: string;
	onClick?: (key: "left" | "right") => void;
  navigate?: () => void;
}
export const RowLabel: React.FC<RowLabelProps> = ({title, onClick, navigate}) => {
	return (
		<FlexLayout direction="row" align="center" justify="between" className="gap-2">
			<FlexLayout direction="row" align="center" className="gap-2">
				<Atom size={32} className="text-black dark:text-white" />
				<h2 className="text-2xl font-bold text-black dark:text-white">{title || ""}</h2>
			</FlexLayout>
			<FlexLayout direction="row" align="center" className="gap-2">
				<Button
					variant="ghost"
					className="text-black dark:text-white hover:bg-white/10 dark:hover:bg-white/10"
					onClick={() => onClick && onClick("left")}
				>
					<ChevronLeft size={24} />
				</Button>
				<Button
					variant="ghost"
					className="text-black dark:text-white hover:bg-white/10 dark:hover:bg-white/10"
					onClick={() => onClick && onClick("right")}
				>
					<ChevronRight size={24} />
				</Button>
				<Button
          onClick={() => navigate && navigate()}
					variant="ghost"
					className="text-black dark:text-white hover:bg-white/10 dark:hover:bg-white/10"
				>
					View All
				</Button>
			</FlexLayout>
		</FlexLayout>
	);
};
