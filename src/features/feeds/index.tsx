"use client";
import { DailyInput } from "@/components/customs";
import Modal from "@/components/customs/Modal";
import { Button } from "@/components/ui/button";
import { useFeedModalStore } from "@/store/state/feed-modal";
import {
  LucideSparkle,
  LucideUser,
  LucideClock,
  LucideThumbsUp,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  X,
  ExternalLink,
} from "lucide-react";
import React, { Suspense, useEffect, useRef, useState } from "react";
import FeedContentDetail from "./components/feedcontent-detail";
import CommentSection from "./components/comment-section";
import { SquadCard } from "./components/squad-card";
import Recommend from "./components/recommend-block";
import Table from "./components/table";
import PostNavigation from "./components/post-navigation";
import UserSection from "./components/user-section";
import { useScrollPosition } from "@/hooks/common/useScrollVertical";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { extend } from "lodash";
import PageContainer from "@/providers/page-container";

interface CardData {
  type: "feature" | "promo" | "info";
  id: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  tags?: string[];
  timestamp?: string;
  readTime?: string;
  interactions?: number;
  avatar?: string;
  techIcon?: string;
  promoCode?: string;
  discount?: string;
  ctaText?: string;
  isPromoted?: boolean;
  isReport?: boolean;
  squads?: string;
  username?: string;
  fullName?: string;
}
export const squadData = {
  title: "Svelte Developers",
  subtitle: "@svelte_developers",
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
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
    ],
    numbers: "2.6K",
  },
  membersCount: "2.6K members",
  accessTag: "@technical",
  button: "Join Squad",
  buttonSmall: "Join",
};
type Props = {
  cardData: CardData;
  detailType: "self" | "share" | "video";
};
export const tocItems = [
  { title: "How I Finally Understood Docker and K...agagaaga" },
  { title: "Containers Are Just Self-Contained Box...gagagagaga" },
  { title: "But What Happens When You Have Mo...agagagagagaga" },
  { title: "The Day It Finally Made Sense" },
  { title: "Advice for Anyone Still Confused" },
];

export const mightLikeItems = [
  {
    title: "Odycjs",
    hot: false,
    reads: 75,
    avatar:
      "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/b7c11ef4e9954addbc4857515fd21609",
    upVotes: 35,
    comments: 12,
  },
  {
    title: "Odycjs",
    hot: false,
    reads: 75,
    avatar:
      "https://media.daily.dev/image/upload/t_logo,f_auto/v1655817725/logos/community",
    upVotes: 35,
    comments: 12,
  },
  {
    title: "Odycjs",
    hot: true,
    reads: 75,
    avatar:
      "https://media.daily.dev/image/upload/s--4IHQgTOw--/f_auto/v1710503712/logos/dailydoseofds",
  },
];

export const bestItems = [
  { title: "Edit is now open source", comments: 12 },
  {
    title:
      "I ditched my laptop for a pocketable mini PC and a pair of AR glasses — here’s what happened",
    comments: 16,
  },
  { title: "Awesome Docker Compose", comments: 10 },
];

export const morePostsItems = [
  { title: "Odycjs", source: "Vuejs&Nuxtjs" },
  { title: "Odycjs", source: "Vuejs&Nuxtjs" },
  { title: "Odycjs", source: "Vuejs&Nuxtjs" },
];
function FeedModal({ cardData, detailType }: Props) {
  const {
    title,
    description,
    avatar,
    username,
    timestamp,
    readTime,
    interactions,
    squads,
    techIcon,
  } = cardData;
  const { status, closeFeedModal } = useFeedModalStore();
  const content =
    "The post details an individual's comprehensive knowledge management workflow using Obsidian for note-taking. It emphasizes the significance of plaintext files and Markdown, utilizing Vim motions for efficient note creation. The workflow aims to achieve a 'Deeper Life' by maintaining a 'Second Brain' for all personal and professional knowledge. Key components include a well-defined note-taking process, essential plugins, and the importance of open file formats. The author also shares insights on how this systematic approach has enhanced clarity, organization, and the ease of retrieving information.";

  const handleClose = () => {
    setShowPostNavigation(false);
    closeFeedModal();
  };

  const [showPostNavigation, setShowPostNavigation] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    setShowPostNavigation(scrollTop > 80);
  };

  return (
    <Sheet open={status} onOpenChange={handleClose}>
      <SheetContent
        side="bottom"
        className="!rounded-t-2xl !h-[95vh] max-w-[1020px] mx-auto"
      >
        <DetailContent
          cardData={cardData}
          detailType={detailType}
          type="modal"
        />
      </SheetContent>
    </Sheet>
  );
}
export default FeedModal;

export const DetailContent: React.FC<Props & { type: "page" | "modal" }> = ({
  cardData,
  detailType,
  type,
}) => {
  const {
    title,
    description,
    avatar,
    username,
    timestamp,
    readTime,
    interactions,
    squads,
    techIcon,
  } = cardData;
  const { status, closeFeedModal } = useFeedModalStore();
  const content =
    "The post details an individual's comprehensive knowledge management workflow using Obsidian for note-taking. It emphasizes the significance of plaintext files and Markdown, utilizing Vim motions for efficient note creation. The workflow aims to achieve a 'Deeper Life' by maintaining a 'Second Brain' for all personal and professional knowledge. Key components include a well-defined note-taking process, essential plugins, and the importance of open file formats. The author also shares insights on how this systematic approach has enhanced clarity, organization, and the ease of retrieving information.";

  const handleClose = () => {
    setShowPostNavigation(false);
    closeFeedModal();
  };

  const [showPostNavigation, setShowPostNavigation] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    setShowPostNavigation(scrollTop > 80);
  };

  function renderContent() {
    return (
      <div
        onScroll={handleScroll}
        className="relative z-[2] bg-background !rounded-2xl overflow-y-auto scrollbar-none"
      >
        <PostNavigation
          closeFeedModal={handleClose}
          showPostNavigation={showPostNavigation}
        />
        <div className="w-full relative flex-1 md:flex-row md:pb-0 flex flex-col pb-6">
          <div className="relative flex min-w-0 flex-1 flex-col px-4 md:px-8">
            <div className="flex gap-x-2 py-6">
              <Button className="!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
                <ChevronLeft className="size-7" strokeWidth={1.2} />
              </Button>
              <Button className="!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
                <ChevronRight className="size-7" strokeWidth={1.2} />
              </Button>
            </div>
            <FeedContentDetail
              content={content}
              squad={{
                name: "nuxtandvue",
                avatar:
                  "https://media.daily.dev/image/upload/s--AQhhKEtm--/f_auto/v1735316658/squads/a41f99d2-8439-4100-a646-848ba12512f6",
              }}
              type={detailType}
              user={{
                fullName: "Ismael garcia",
                username: "@leamsigc",
                avatar: "https://avatars.githubusercontent.com/u/23272293?v=4",
                role: "Admin",
              }}
              source={{
                name: "nuxt_source",
                avatar:
                  "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/b35a100e22dc4eddbddf32c32667a57b",
                readTime: readTime,
                url: "https://vercel.com/blog/how-were-adapting-seo-for-llms-and-ai-search",
              }}
              timestamp={timestamp}
              interactions={interactions}
              tags={["#nuxt", "#vue", "#nuxtjs", "#vuejs"]}
            />
            <CommentSection />
          </div>

          <div className="mb-6 border-l md:mb-0 md:w-[21.25rem] md:max-w-[21.25rem] flex flex-col gap-6 px-4 w-full max-w-full">
            <div
              className={cn(
                "justify-between items-center hidden md:flex pt-6 w-full",
                detailType == "share" ? "justify-end" : "justify-between"
              )}
            >
              {detailType == "self" && (
                <Button
                  variant="default"
                  className={`text-[15px] bg-foreground/90 hover:bg-foreground text-background px-3 h-10 text-md rounded-xl font-bold hover:shadow-2xl`}
                >
                  <ExternalLink className="size-6" strokeWidth={1.8} />
                  Read post
                </Button>
              )}
              {detailType == "video" && (
                <Button
                  variant="default"
                  className={`text-[15px] bg-foreground/90 hover:bg-foreground text-background px-3 h-10 text-md rounded-xl font-bold hover:shadow-2xl`}
                >
                  <ExternalLink className="size-6" strokeWidth={1.8} />
                  Watch video
                </Button>
              )}
              <div>
                <Button className="bg-transparent text-foreground shadow-none hover:bg-muted size-10 rounded-lg">
                  <EllipsisVertical className="size-7" strokeWidth={1.2} />
                </Button>
                <Button
                  className="bg-transparent text-foreground shadow-none hover:bg-muted size-10 rounded-lg"
                  onClick={() => handleClose()}
                >
                  <X className="size-7" strokeWidth={1.2} />
                </Button>
              </div>
            </div>
            {detailType == "self" ? (
              <UserSection data={cardData} />
            ) : (
              <SquadCard type="complex" {...squadData} />
            )}
            <Recommend />
            {detailType == "self" && (
              <Table title="Table of contents" items={tocItems} type="toc" />
            )}
            <Table
              title="You might like"
              items={mightLikeItems}
              type="mightLike"
              onViewAll={() => console.log("View all clicked")}
            />
            <Table title="Best discussions" items={bestItems} type="best" />
            <Table
              title="More posts from Vuejs&Nuxtjs"
              items={morePostsItems}
              type="morePosts"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {type === "modal" && (
        <Suspense fallback={<div>Loading...</div>}>{renderContent()}</Suspense>
      )}
      {type === "page" && (
        <PageContainer className="max-w-[1020px] mx-auto">
          {renderContent()}
        </PageContainer>
      )}
    </>
  );
};
