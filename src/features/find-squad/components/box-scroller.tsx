"use client";
import React, {
  forwardRef,
  ReactNode,
} from 'react';

import { FlexLayout } from '@/components/customs';

import { Card } from './card';

interface BoxScrollerProps {
	boxLabel: ReactNode | string;
	type: "simple" | "complex";
}

const cardData = [
	{
		title: "Svelte Developers",
		subtitle: "svelte_developers",
		description:
			"Join a vibrant community of Svelte developers, where collaboration sparks creativity, and skill-building happens through shared knowledge and support. Connect, learn, and grow...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "2.6K",
		},
		membersCount: "2.6K",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "MongoDB_Official",
		subtitle: "mongodb_official",
		description:
			"Official account for MongoDB to share updates, discussions, and just about everything happening in and around our products! Building something cool with MongoDB? Wrote something...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"/avatars/m1.png",
				"/avatars/m2.png",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "1K",
		},
		membersCount: "1K",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "DevOps",
		subtitle: "joindevops",
		description:
			"The official daily.dev DevOps community. Led by thought leaders and DevOps experts. Join the Squad!",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "6.3K",
		},
		membersCount: "6.3K",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "Node.js developers",
		subtitle: "@nodejsdevelopers",
		description: "News, updates, and discussions about everything happening in and around the...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [],
			numbers: "31.3K",
		},
		membersCount: "31.3K members",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "PHP Dev",
		subtitle: "@phpdev",
		description: "Welcome to PHP Dev, a dedicated space for sharing knowledge about PHP and it...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "17.4K",
		},
		membersCount: "17.4K members",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "Learn Python",
		subtitle: "@lpython",
		description: "Welcome to Learn Python Community, created by Sophia Iroegbu, a Python...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [],
			numbers: "16.0K",
		},
		membersCount: "16.0K members",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "Svelte Developers",
		subtitle: "svelte_developers",
		description:
			"Join a vibrant community of Svelte developers, where collaboration sparks creativity, and skill-building happens through shared knowledge and support. Connect, learn, and grow...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "2.6K",
		},
		membersCount: "2.6K",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "MongoDB_Official",
		subtitle: "mongodb_official",
		description:
			"Official account for MongoDB to share updates, discussions, and just about everything happening in and around our products! Building something cool with MongoDB? Wrote something...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "1K",
		},
		membersCount: "1K",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "DevOps",
		subtitle: "joindevops",
		description:
			"The official daily.dev DevOps community. Led by thought leaders and DevOps experts. Join the Squad!",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "6.3K",
		},
		membersCount: "6.3K",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "Node.js developers",
		subtitle: "@nodejsdevelopers",
		description: "News, updates, and discussions about everything happening in and around the...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "31.3K",
		},
		membersCount: "31.3K members",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "PHP Dev",
		subtitle: "@phpdev",
		description: "Welcome to PHP Dev, a dedicated space for sharing knowledge about PHP and it...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "17.4K",
		},
		membersCount: "17.4K members",
		accessTag: null,
		button: "Join Squad",
	},
	{
		title: "Learn Python",
		subtitle: "@lpython",
		description: "Welcome to Learn Python Community, created by Sophia Iroegbu, a Python...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
			],
			numbers: "16.0K",
		},
		membersCount: "16.0K members",
		accessTag: null,
		button: "Join Squad",
	},
];

export const BoxScroller = forwardRef<HTMLDivElement, BoxScrollerProps>(({boxLabel, type}, ref) => {
  return (
    <FlexLayout direction="col" className="w-full gap-4">
      {typeof boxLabel === "string" && <h2 className="text-2xl font-bold mb-4 text-black dark:text-white">{boxLabel}</h2> || boxLabel}
      <FlexLayout ref={ref} className="overflow-x-scroll scrollbar-none gap-4">
        {cardData.map((card, index) => (
          <Card key={index} type={type} {...card} />
        ))}
      </FlexLayout>
    </FlexLayout>
  );
});
