"use client";
import React from 'react';

import {
  Settings2,
  ShieldCheck,
} from 'lucide-react';

import { FeedCard } from '@/components/customs/FeedCard';
import { FlexLayout } from '@/components/customs/FlexLayout';
import { GridLayout } from '@/components/customs/GridLayout';
import { Button } from '@/components/ui/button';
import { cardDataList } from '@/configs/common';
import PageContainer from '@/providers/page-container';

export const HomePage = () => {
	return (
		<PageContainer>
		  <FlexLayout
  			direction="col"
  			align="center"
  			justify="start"
  			className="w-full relative pt-4 md:pt-5 gap-3 pb-5 px-1 md:px-10"
  		>
  			<GridLayout
        className="w-fit gap-8"
  				breakpoints={[
  					{minWidth: 0, columns: 1},
  					{minWidth: 656, columns: 1},
  					{minWidth: 1020, columns: 2},
  					{minWidth: 1260, columns: 3},
  					{minWidth: 1600, columns: 4},
  					{minWidth: 1908, columns: 5},
  					{minWidth: 2216, columns: 6},
  				]}
  			>
          <FlexLayout direction="row" justify='start' align="center" className="w-full gap-3 hidden md:!flex col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6">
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
  				{[...cardDataList, ...cardDataList, ...cardDataList, ...cardDataList, ...cardDataList, ...cardDataList].map((cardData, index) => (
  					<FeedCard key={index} cardData={cardData} />
  				))}
  			</GridLayout>
  		</FlexLayout>
		</PageContainer>
	);
};
