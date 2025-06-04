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

import { FlexLayout } from '@/components/customs/FlexLayout';
import Image from '@/components/customs/Image';
import { Button } from '@/components/ui/button';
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
	{title: "Following", icon: Users, url: "#"},
	{title: "Explore", icon: Compass, url: "#"},
	{title: "History", icon: History, url: "#"},
];

const customFeedsItems: ItemSidebar[] = [{title: "Custom feed", icon: Plus, url: "#"}];

const networkItems: ItemSidebar[] = [{title: "Find Squads", icon: Search, url: "#"}];

const bookmarksItems: ItemSidebar[] = [
	{title: "Quick saves", icon: Bookmark, url: "#"},
	{title: "Read it later", icon: Clock, url: "#"},
	{title: "New folder", icon: FolderPlus, url: "#"},
];

const discoverItems: ItemSidebar[] = [
	{title: "Tags", icon: Hash, url: "#"},
	{title: "Sources", icon: Globe, url: "#"},
	{title: "Leaderboard", icon: Trophy, url: "#"},
	{title: "Discussions", icon: MessageSquare, url: "#"},
	{title: "Submit a link", icon: LinkIcon, url: "#"},
];

type ItemSidebar = {
	title: string;
	icon: string | React.ComponentType<{className?: string}>;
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
					<Button variant="ghost" size="icon" onClick={toggle}>
						<SidebarClose className="w-5 h-5" />
					</Button>
				) : (
					<Button variant="ghost" size="icon" onClick={toggle}>
						<SidebarOpen className="w-5 h-5" />
					</Button>
				)}
			</FlexLayout>
			<Button className="rounded-xl bg-[#0e1217] dark:bg-white hover:bg-[#2d313a] dark:hover:bg-white hover:shadow-down flex items-center gap-2 h-8">
				<Plus className="w-5 h-5" />
				{isOpen && <span>Create Post</span>}
			</Button>
		</FlexLayout>
	);
}

function NavGroup({items}: {items: ItemSidebar[]}) {
	const {isOpen, toggle} = useSidebarStore();
	return (
		<FlexLayout direction="col" className="w-full">
			{mainNavItems.map((item) => (
				<Link
					href={item.url}
					className={cn(
						"flex items-center gap-2 mx-auto hover:bg-hover h-8 dark:text-white dark:hover:bg-hover w-full",
						isOpen ? "px-3" : "px-1"
					)}
				>
					{typeof item.icon === "string" ? (
						<Image src={item.icon} alt={item.title} className="w-4 h-4 rounded-full" />
					) : (
						<item.icon className="w-5 h-5" />
					)}
					{isOpen && <span className="text-black dark:text-white">{item.title}</span>}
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
				<CollapsibleTrigger asChild>
					<Button className="bg-transparent hover:bg-transparent" variant="ghost">
						{title}
						<ChevronDown className="ml-auto h-4 w-4 transition-transform data-[state=open]:rotate-180" />
					</Button>
				</CollapsibleTrigger>
			)}
			<CollapsibleContent>
				<FlexLayout direction="col" className="w-full">
					{items.map((item) => (
						<Link
							href={item.url}
							className={cn(
								"flex items-center gap-2 mx-auto hover:bg-hover h-8 dark:text-white dark:hover:bg-hover w-full",
								isOpen ? "px-3" : "px-1"
							)}
						>
							<item.icon className="w-5 h-5 text-gray-600" />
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
							<UserPlus className="w-5 h-5" />
							{isOpen && <span className="text-black dark:text-white">New Squad</span>}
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
							<FolderPlus className="w-5 h-5 text-gray-600" />
							{isOpen && <span className="text-black dark:text-white">New Bookmark</span>}
						</Link>
					)}
				</FlexLayout>
			</CollapsibleContent>
		</Collapsible>
	);
}
