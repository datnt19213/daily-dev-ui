"use client";

import * as React from 'react';

import {
  Bookmark,
  ChevronDown,
  Clock,
  Compass,
  FolderPlus,
  Globe,
  Hash,
  History,
  LinkIcon,
  MessageSquare,
  Plus,
  Search,
  SidebarClose,
  SidebarOpen,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import Image from '@/components/customs/Image';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Sidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/state';

const sampleUser = "https://avatars.githubusercontent.com/u/10708982?v=4";

const mainNavItems = [
	{title: "My feed", icon: sampleUser, url: "#"},
	{title: "Following", icon: <Users strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "Explore", icon: <Compass strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "History", icon: <History strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
];

const customFeedsItems: ItemSidebar[] = [{title: "Custom feed", icon: <Plus strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"}];

const networkItems: ItemSidebar[] = [{title: "Find Squads", icon: <Search strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"}];

const bookmarksItems: ItemSidebar[] = [
	{title: "Quick saves", icon: <Bookmark strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "Read it later", icon: <Clock strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "New folder", icon: <FolderPlus strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
];

const discoverItems: ItemSidebar[] = [
	{title: "Tags", icon: <Hash strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "Sources", icon: <Globe strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "Leaderboard", icon: <Trophy strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "Discussions", icon: <MessageSquare strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
	{title: "Submit a link", icon: <LinkIcon strokeWidth={1.5} className="w-5 h-5 text-gray-600" />, url: "#"},
];

type ItemSidebar = {
	title: string;
	icon: string | React.ReactNode;
	url: string;
};

type Props = React.ComponentProps<typeof Sidebar>;

export default function TheSidebar(props: Props) {
	const {isOpen, toggle} = useSidebarStore();
	return (
		<FlexLayout
			style={{
				width: isOpen ? "240px" : "44px",
				transition: "0.2s ease-in-out",
				overflow: "hidden",
			}}
			direction="col"
			className="w-full"
		>
			<Header />
			<FlexLayout direction="col" className="gap-5 w-full">
				<NavGroup items={mainNavItems} />
				<CollapseItems type="network" title="Custom feeds" items={customFeedsItems} />
				<CollapseItems type="network" title="Network" items={networkItems} />
				<CollapseItems type="network" title="Bookmarks" items={bookmarksItems} />
				<CollapseItems type="network" title="Discover" items={discoverItems} />
			</FlexLayout>
		</FlexLayout>
	);
}

function Header() {
	const {isOpen, toggle} = useSidebarStore();
	return (
		<FlexLayout direction="col" className={cn("w-full gap-2 mb-4", isOpen ? "px-3" : "px-1")}>
			<FlexLayout
				style={{
					justifyContent: isOpen ? "space-between" : "center",
				}}
				direction="row"
				align="center"
				className="w-full"
			>
				{isOpen && <h2 className="transition-all text-lg font-semibold">Menu</h2>}
				{isOpen ? (
					<DailyButton variant='ghost' size="icon" onClick={() => toggle()}>
						<SidebarClose strokeWidth={1.5} className="w-5 h-5" />
					</DailyButton>
				) : (
					<DailyButton variant="ghost" size="icon" onClick={() => toggle()}>
						<SidebarOpen strokeWidth={1.5} className="w-5 h-5" />
					</DailyButton>
				)}
			</FlexLayout>
			<DailyButton variant='primary' className="hover:shadow-down !bg-black flex items-center gap-2 h-8">
				<Plus className="w-5 h-5" />
				{isOpen && <span>Create Post</span>}
			</DailyButton>
		</FlexLayout>
	);
}

function NavGroup({items}: {items: ItemSidebar[]}) {
	const {isOpen, toggle} = useSidebarStore();
	return (
		<FlexLayout direction="col" className="w-full !font-medium !text-muted-foreground !text-sm">
			{mainNavItems.map((item) => (
				<Link
					key={item.title}
					href={item.url}
					className={cn(
						"flex items-center gap-2 mx-auto hover:bg-hover h-8 dark:text-white dark:hover:bg-hover w-full",
						isOpen ? "px-3" : "px-1"
					)}
				>
					{typeof item.icon === "string" ? (
						<Image src={item.icon} alt={item.title} className="w-5 h-5 rounded-[4px]" />
					) : (
						item.icon
					)}
					{isOpen && <span>{item.title}</span>}
				</Link>
			))}
		</FlexLayout>
	);
}

function CollapseItems({
	title,
	items,
	type,
}: {
	title: string;
	items: ItemSidebar[];
	type?: "network" | "bookmarks";
}) {
	const {isOpen, toggle} = useSidebarStore();
	return (
		<Collapsible defaultOpen>
			{isOpen && (
				<CollapsibleTrigger className='flex items-center justify-between px-3 w-full font-bold text-muted-foreground'>
						<span>{title}</span>
						<ChevronDown className="ml-auto h-4 w-4 transition-transform data-[state=open]:rotate-180" />
				</CollapsibleTrigger>
			)}
			<CollapsibleContent>
				<FlexLayout direction="col" className="w-full !font-medium !text-muted-foreground !text-sm">
					{items.map((item) => (
						<Link
							key={item.title}
							href={item.url}
							className={cn(
								"flex items-center gap-2 mx-auto hover:bg-hover h-8 dark:text-white dark:hover:bg-hover w-full",
								isOpen ? "px-3" : "px-1"
							)}
						>
							{item.icon}
							{isOpen && <span>{item.title}</span>}
						</Link>
					))}
					{type === "network" && (
						<Link
							href="#"
							className={cn(
								"flex items-center gap-2 mx-auto hover:bg-hover h-8 dark:text-white dark:hover:bg-hover w-full",
								isOpen ? "px-3" : "px-1"
							)}
						>
							<UserPlus strokeWidth={1.5} className="w-5 h-5" />
							{isOpen && <span>New Squad</span>}
						</Link>
					)}
					{type === "bookmarks" && (
						<Link
							href="#"
							className={cn(
								"flex items-center gap-2 mx-auto hover:bg-hover h-8 dark:text-white dark:hover:bg-hover w-full",
								isOpen ? "px-3" : "px-1"
							)}
						>
							<FolderPlus strokeWidth={1.5} className="w-5 h-5 text-gray-600" />
							{isOpen && <span>New Bookmark</span>}
						</Link>
					)}
				</FlexLayout>
			</CollapsibleContent>
		</Collapsible>
	);
}
