"use client";

import * as React from 'react';

import {
  Atom,
  Bell,
  Home,
  Plus,
  Search,
} from 'lucide-react';
import Link from 'next/link';

import { DailyButton } from '@/components/customs/DailyButton';
import { GridLayout } from '@/components/customs/GridLayout';
import { Sidebar } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/state';

type Props = React.ComponentProps<typeof Sidebar>;

export default function TheSidebarPhone(props: Props) {
	const {isOpen, toggle} = useSidebarStore();
	const isPhone = useIsMobile(656);

	return (
		<GridLayout className="!grid-cols-5 gap-0 w-[calc(100%-24px)] h-[60px] bottom-4 place-items-center fixed bg-white dark:bg-foreground border border-gray-300 shadow-down-dark mx-auto left-1/2 -translate-x-1/2 rounded-[12px]">
			<Link href={"#"} className="flex flex-col items-center justify-center w-full px-[8px] gap-1">
				<Home strokeWidth={1.3} className="w-7 h-7 text-gray-600" />
				<span className="text-xs font-light">Home</span>
			</Link>
			<Link href={"#"} className="flex flex-col items-center justify-center w-full px-[8px] gap-1">
				<Search strokeWidth={1.3} className="w-7 h-7 text-gray-600" />
				<span className="text-xs font-light">Search</span>
			</Link>
			<DailyButton
				variant="secondary"
				className={cn("border-none flex items-center !p-0 !size-10 ")}
			>
				<Plus className={"w-5 h-5 "} />
			</DailyButton>
			<Link href={"#"} className="flex flex-col items-center justify-center w-full px-[8px] gap-1">
				<Bell strokeWidth={1.3} className="w-7 h-7 text-gray-600" />
				<span className="text-xs font-light">Activity</span>
			</Link>
			<Link href={"#"} className="flex flex-col items-center justify-center w-full px-[8px] gap-1">
				<Atom strokeWidth={1.3} className="w-7 h-7 text-gray-600" />
				<span className="text-xs font-light">Squads</span>
			</Link>
		</GridLayout>
	);
}
