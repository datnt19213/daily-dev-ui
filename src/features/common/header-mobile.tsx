"use client";
import React from 'react';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import { SearchBar } from '@/components/customs/SearchBar';
import { useIsMobile } from '@/hooks/common/useMobile';

const sampleLogo = "https://avatars.githubusercontent.com/u/10708982?v=4";

const HeaderMobile = () => {
	const isMobile = useIsMobile(1020);

	return (
		<FlexLayout
			direction="row"
			align="center"
			className="relative h-[60px] bg w-full mt-4"
		>
			<SearchBar placeholder="Search Daily.dev" onSearch={() => Promise.resolve([])} className='max-w-[calc(100%-24px)] left-1/2 -translate-x-1/2 border-none shadow-none bg-transparent' inputClassName='border border-gray-300 rounded-[12px]'
				panelClassName='bg-white border border-gray-300 rounded-[12px] mt-1'
				>
				{
					({hide}) => (
						<DailyButton onClick={() => hide()} className='!bg-transparent hover:!bg-transparent font-semibold !rounded-l-none border-l border-gray-300 !shadow-none h-12 text-[15px] !text-black'>Cancel</DailyButton>
					)
				}
			</SearchBar>
		</FlexLayout>
	);
};

export default HeaderMobile;
