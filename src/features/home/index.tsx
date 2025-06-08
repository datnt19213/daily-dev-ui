"use client";
import React from 'react';

import {
	Loader2,
	Settings2,
	ShieldCheck,
} from 'lucide-react';

import { FeedCard } from '@/components/customs/FeedCard';
import { FlexLayout } from '@/components/customs/FlexLayout';
import { GridLayout } from '@/components/customs/GridLayout';
import LoadMoreTrigger from '@/components/customs/LoadMoreTrigger';
import { Button } from '@/components/ui/button';
import {
	cardDataList,
	CardDataList,
} from '@/configs/common';
import PageContainer from '@/providers/page-container';
import { useWrapperRefStore } from '@/store/state/wrapper';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';

export const HomePage = () => {
	const [items, setItems] = React.useState<CardDataList>([
		...cardDataList,
		...cardDataList,
		...cardDataList,
		...cardDataList,
	]);
	const [isLoading, setIsLoading] = React.useState(false);
	const [hasMore, setHasMore] = React.useState(true);
	const { containerRef } = useWrapperRefStore();

	const loadMore = () => {
		setIsLoading(true);
		setTimeout(() => {
			const newItems = [...cardDataList];
			setItems((prev) => [...prev, ...newItems]);
			setIsLoading(false);
			if (items.length + newItems.length >= 100) {
				setHasMore(false);
			}
		}, 1000);
	};
	console.log(isLoading, hasMore);
	console.log(containerRef?.current?.getBoundingClientRect().top);
	const isPhone = useIsMobile(656);
	const isMobile = useIsMobile(1020);
	return (
		<PageContainer>
			<FlexLayout
				direction="col"
				align="center"
				justify="start"
				className="w-full relative pt-4 md:pt-5 gap-3 pb-5 px-1 md:px-10 px-0"
			>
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
					<FlexLayout
						direction="row"
						justify="start"
						align="center"
						className={cn("w-full gap-3 hidden sm:flex col-span-1 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6", isMobile ? " mx-2" : "")}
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
					{items.map((cardData, index) => (
						<FeedCard key={index} cardData={cardData} isPhone={isPhone} isMobile={isMobile} />
					))}

				</GridLayout>
				<LoadMoreTrigger
					className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6"
					isLoading={isLoading}
					hasMore={hasMore}
					containerRef={containerRef}
					onLoadMore={() => loadMore()}
					position="at-last"
					loader={<Loader2 className="animate-spin" />}
					endMessage={<p className="text-gray-400 mt-2">No more data</p>}
					triggerType={"scroll"}
				/>
			</FlexLayout>
		</PageContainer>
	);
};
