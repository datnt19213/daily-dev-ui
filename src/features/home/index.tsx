"use client";
import React, { useEffect } from 'react';

import {
  Settings2,
  ShieldCheck,
} from 'lucide-react';

import { FeedCard } from '@/components/customs/FeedCard';
import { FlexLayout } from '@/components/customs/FlexLayout';
import { GridLayout } from '@/components/customs/GridLayout';
import LoadMoreTrigger from '@/components/customs/LoadMoreTrigger';
import { SkeletonCard } from '@/components/customs/SkeletonLoaders';
import { Button } from '@/components/ui/button';
import {
  cardDataList,
  CardDataList,
} from '@/configs/common';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';
import PageContainer from '@/providers/page-container';
import { useWrapperRefStore } from '@/store/state/wrapper';
import { useItemsForRows } from '@/utils/itemsInRows';

const breakpoints = [
	{minWidth: 0, columns: 1},
	{minWidth: 656, columns: 1},
	{minWidth: 1020, columns: 2},
	{minWidth: 1260, columns: 3},
	{minWidth: 1600, columns: 4},
	{minWidth: 1908, columns: 5},
	{minWidth: 2216, columns: 6},
];

const NUMBER_ITEMS = 2;

export const HomePage = () => {
	const itemCount = useItemsForRows(breakpoints, NUMBER_ITEMS, 200);
	const [items, setItems] = React.useState<CardDataList>([]);

	const [isLoading, setIsLoading] = React.useState(false);
	const [hasMore, setHasMore] = React.useState(true);
	const { containerRef } = useWrapperRefStore();

	const loadMore = () => {
		setIsLoading(true);
		const listUpdate = () => {
			let data = [];
			for (let i = 0; i < NUMBER_ITEMS; i++) {
				const randomIndex = Math.floor(Math.random() * cardDataList.length);
				data.push(cardDataList[randomIndex]);
			}
			return data;
		}
		setTimeout(() => {
			setItems((prev) => {
				

				if (prev.length >= 100) {
					setHasMore(false);
					return prev;
				}
				


				return [...prev, ...(cardDataList.length > NUMBER_ITEMS ? cardDataList.slice(0, NUMBER_ITEMS) : listUpdate())];
			});
			setIsLoading(false);
		}, 0);
	};

	useEffect(() => {
		loadMore();
	}, []);

	useEffect(() => {
		const el = containerRef?.current;
		if (!el || !hasMore || isLoading) return;

		const checkAndLoadMore = () => {
			const hasVerticalScroll = el.scrollHeight > el.clientHeight;
			if (!hasVerticalScroll) {
				loadMore();
			}
		};

		const timeout = setTimeout(() => {
			checkAndLoadMore();
		}, 300);

		return () => clearTimeout(timeout);
	}, [items.length, hasMore, isLoading, containerRef?.current]);
	const isPhone = useIsMobile(656);
	const isMobile = useIsMobile(1020);
	return (
		<PageContainer>
			<FlexLayout
				direction="col"
				align="center"
				justify="start"
				className="w-full relative pt-4 md:pt-5 gap-3 pb-5 px-1 md:px-10"
			>
				<FlexLayout
					direction="row"
					justify="start"
					align="center"
					className="w-full gap-3 hidden md:!flex col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6"
				>
					<Button
						variant="ghost"
						size="lg"
						className="bg-foreground/8 text-foreground/60 dark:hover:bg-foreground/20 font-bold text-md dark:hover:text-foreground hover:bg-foreground/15 hover:text-foreground"
					>
						<Settings2 strokeWidth={1.8} className="size-6" /> Feed settings
					</Button>
					<Button
						variant="ghost"
						size="icon"
						className="bg-foreground/8 text-foreground/60 dark:hover:text-foreground dark:hover:bg-foreground/20 hover:bg-foreground/15 font-bold text-md size-10 hover:text-foreground"
					>
						<ShieldCheck strokeWidth={1.8} className="size-7" />
					</Button>
				</FlexLayout>
				<GridLayout
					className={cn("w-fit gap-8", isMobile ? "w-full gap-4" : "")}
					breakpoints={[
						{ minWidth: 0, columns: 1 },
						{ minWidth: 656, columns: 1 },
						{ minWidth: 1020, columns: 2 },
						{ minWidth: 1260, columns: 3 },
						{ minWidth: 1600, columns: 4 },
						{ minWidth: 1908, columns: 5 },
						{ minWidth: 2216, columns: 6 },
					]}
				>
					{items.map((cardData, index) => (
						<FeedCard key={index} cardData={cardData} isPhone={isPhone} isMobile={isMobile} />
					))}

				</GridLayout>
				<LoadMoreTrigger
					className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6"
					isLoading={isLoading}
					hasMore={hasMore}
						threshold={100}
					containerRef={containerRef}
					onLoadMore={() => loadMore()}
					position="at-last"
					loader={
							<GridLayout
								breakpoints={breakpoints}
								className="w-full !flex !flex-col md:!grid md:w-fit gap-8"
							>
								{Array.from({length: itemCount}).map((_, index) => (
									<SkeletonCard key={index} />
								))}
							</GridLayout>
						}
					endMessage={
							<div className="text-gray-400 mt-2 font-bold flex items-center justify-center h-[100px]">
								No more data
							</div>
						}
					triggerType={"scroll"}
				/>
			</FlexLayout>
		</PageContainer>
	);
};
