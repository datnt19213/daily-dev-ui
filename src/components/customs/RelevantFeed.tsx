import * as React from "react";
import { useRef, useEffect, useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "../ui/aspect-ratio";
import Image from "./Image";
import { BookmarkPlus, EllipsisVertical, ExternalLink, Link, MessageSquareText, Repeat, X } from "lucide-react";
import { ButtonGroup, ButtonGroupItem } from "./ButtonGroup";
import { FeedCardReport } from "./ReportCard";

interface CardData {
    type: "feature" | "promo" | "info"; // Added "squad" type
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
}

// Squad Card Header
function SquadCardHeader({ cardData }: { cardData: CardData }) {
    const { techIcon, squads } = cardData;
    const [isFollowing, setIsFollowing] = useState(false);

    const handleFollowToggle = () => {
        setIsFollowing(!isFollowing);
    };

    return (
        <CardHeader className="flex flex-row items-center justify-between px-5">
            <div className="flex items-center gap-3">
                {techIcon && (
                    <Avatar className="size-8">
                        <AvatarImage src={techIcon} alt="Squad icon" />
                    </Avatar>
                )}
                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {squads || "Daily Tech"}
                </div>
            </div>
            <Button
                variant="outline"
                size="sm"
                className={isFollowing ? "text-foreground/70 border-foreground/30" : "text-blue-600 border-blue-600"}
                onClick={handleFollowToggle}
            >
                {isFollowing ? "Following" : "Follow"}
            </Button>
        </CardHeader>
    );
}

// Squad Card Body
function SquadCardBody({ cardData }: { cardData: CardData }) {
    const { tags } = cardData;
    const tagContainerRef = useRef<HTMLDivElement>(null);
    const [remainingTagsCount, setRemainingTagsCount] = useState(0);

    useEffect(() => {
        if (tagContainerRef.current && tags) {
            const container = tagContainerRef.current;
            const tagsElements = container.getElementsByTagName("button");
            let visibleCount = 0;

            for (let i = 0; i < tagsElements.length; i++) {
                const tag = tagsElements[i];
                const isOverflowing = tag.offsetTop > container.offsetTop;
                if (isOverflowing) break;
                visibleCount++;
            }

            if (visibleCount < tagsElements.length) {
                setRemainingTagsCount(tagsElements.length - visibleCount + 1);
            } else {
                setRemainingTagsCount(0);
            }
        }
    }, [tags]);

    const visibleTags = tags ? tags.slice(0, tags.length - remainingTagsCount) : [];

    return (
        <CardContent className="spacy-b-0 mb-0 px-5 mt-2">
            {tags && tags.length > 0 && (
                <div ref={tagContainerRef} className="flex flex-wrap gap-2">
                    {visibleTags.map((tag, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground/30 dark:border-foreground px-3 py-1 whitespace-nowrap"
                            disabled
                        >
                            #{tag.toLocaleLowerCase()}
                        </Button>
                    ))}
                    {remainingTagsCount > 0 && (
                        <Button
                            variant="outline"
                            className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground dark:border-foreground px-3 py-1 whitespace-nowrap"
                            disabled
                        >
                            +{remainingTagsCount}
                        </Button>
                    )}
                </div>
            )}
        </CardContent>
    );
}

// Squad Card Footer
function SquadCardFooter({ cardData }: { cardData: CardData }) {
    const { timestamp } = cardData;
    const [isFollowing, setIsFollowing] = useState(false);

    const handleFollowToggle = () => {
        setIsFollowing(!isFollowing);
    };

    return (
        <CardFooter className="flex flex-col items-start px-3 mt-2 gap-y-2">
            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 px-1">
                {timestamp && <span>{timestamp}</span>}
            </div>
            <div className="w-full">
                <Button
                    variant="default"
                    size="lg"
                    className={isFollowing ? "w-full bg-foreground/10 text-foreground/70 hover:bg-foreground/20" : "w-full bg-blue-600 text-white hover:bg-blue-700"}
                    onClick={handleFollowToggle}
                >
                    {isFollowing ? "Following" : "Follow Squad"}
                </Button>
            </div>
        </CardFooter>
    );
}

// Squad Card
function SquadCard({ cardData }: { cardData: CardData }) {
    return (
        <Card
            className="w-full lg:max-w-xs md:max-w-sm bg-foreground/8 rounded-xl shadow-md transition-all hover:border-foreground/40 hover:shadow-xl py-3 gap-2 group relative"
        >
            <div className="flex flex-col justify-between h-full">
                <div>
                    <SquadCardHeader cardData={cardData} />
                    <SquadCardBody cardData={cardData} />
                </div>
                <SquadCardFooter cardData={cardData} />
            </div>
        </Card>
    );
}

// Updated FeedCard to support SquadCard
function FeedCard({ cardData }: { cardData: CardData }) {
    const { isPromoted, isReport, type } = cardData;

    if (type === "feature") {
        return <SquadCard cardData={cardData} />;
    }

    return (
        <>
            {!isReport ? (
                <Card
                    className="w-full lg:max-w-xs md:max-w-sm bg-foreground/8 rounded-xl shadow-md transition-all hover:border-foreground/40 hover:shadow-xl py-3 gap-2 group relative"
                >
                    <div className="flex flex-col justify-between h-full">
                        <div>
                            {!isPromoted && <FeedCardHeader cardData={cardData} />}
                            <FeedCardBody cardData={cardData} />
                        </div>
                        <FeedCardFooter cardData={cardData} />
                    </div>
                </Card>
            ) : (
                <FeedCardReport cardData={cardData} />
            )}
        </>
    );
}

// Existing FeedCard sub-components (unchanged)
function FeedCardHeader({ cardData }: { cardData: CardData }) {
    const { avatar, techIcon, ctaText } = cardData;

    return (
        <>
            <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                    variant="default"
                    size="sm"
                    className="text-xs bg-foreground/90 hover:bg-foreground text-background !px-3 text-md font-bold hover:shadow-2xl"
                >
                    {ctaText || "Read Post"} <ExternalLink className="size-5" strokeWidth={3} />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 hover:bg-foreground/10 dark:hover:bg-foreground/10"
                >
                    <EllipsisVertical />
                </Button>
            </div>
            <CardHeader className="flex flex-row items-center justify-between px-5">
                <div className="flex items-center gap-3">
                    {techIcon && (
                        <Avatar className="size-8">
                            <AvatarImage src={techIcon} alt="Tech icon" />
                        </Avatar>
                    )}
                    {avatar && (
                        <Avatar className="size-8">
                            <AvatarImage
                                src={avatar}
                                alt="Avatar"
                                className="rounded-sm object-cover aspect-square"
                            />
                        </Avatar>
                    )}
                </div>
            </CardHeader>
        </>
    );
}

function FeedCardBody({ cardData }: { cardData: CardData }) {
    const { type, title, description, discount, promoCode } = cardData;

    return (
        <CardContent className="spacy-b-0 mb-0 px-5 mt-2">
            <div className="text-left">
                {title && <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 line-clamp-3 text-ellipsis">{title}</h2>}
            </div>
        </CardContent>
    );
}

function FeedCardFooter({ cardData }: { cardData: CardData }) {
    const { type, imageUrl, tags, timestamp, readTime, title } = cardData;
    const tagContainerRef = useRef<HTMLDivElement>(null);
    const [remainingTagsCount, setRemainingTagsCount] = useState(0);

    useEffect(() => {
        if (tagContainerRef.current && tags) {
            const container = tagContainerRef.current;
            const tagsElements = container.getElementsByTagName("button");
            let visibleCount = 0;

            for (let i = 0; i < tagsElements.length; i++) {
                const tag = tagsElements[i];
                const isOverflowing = tag.offsetTop > container.offsetTop;
                if (isOverflowing) break;
                visibleCount++;
            }

            if (visibleCount < tagsElements.length) {
                setRemainingTagsCount(tagsElements.length - visibleCount + 1);
            } else {
                setRemainingTagsCount(0);
            }
        }
    }, [tags]);

    const visibleTags = tags ? tags.slice(0, tags.length - remainingTagsCount) : [];

    return (
        <CardFooter className="flex flex-col items-start px-3 mt-2 gap-y-2">
            <div className="flex flex-col gap-y-2 px-1">
                {tags && tags.length > 0 && (
                    <div ref={tagContainerRef} className="flex flex-wrap gap-2">
                        {visibleTags.map((tag, index) => (
                            <Button
                                key={index}
                                variant="outline"
                                className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground/30 dark:border-foreground px-3 py-1 whitespace-nowrap"
                                disabled
                            >
                                #{tag.toLocaleLowerCase()}
                            </Button>
                        ))}
                        {remainingTagsCount > 0 && (
                            <Button
                                variant="outline"
                                className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground dark:border-foreground px-3 py-1 whitespace-nowrap"
                                disabled
                            >
                                +{remainingTagsCount}
                            </Button>
                        )}
                    </div>
                )}
                {((timestamp || readTime) && type !== "promo") ? (
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        {timestamp && <span>{timestamp}</span>}
                        {timestamp && readTime && <span>•</span>}
                        {readTime && <span>{readTime}</span>}
                    </div>
                ) : (
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <span>promoted</span>
                    </div>
                )}
            </div>
            {imageUrl && (
                <AspectRatio ratio={15 / 8}>
                    <Image
                        src={imageUrl}
                        alt={title || "Card image"}
                        className="object-cover w-full h-full rounded-lg"
                    />
                </AspectRatio>
            )}
            {type !== "promo" ? (
                <FooterButtonGroup cardData={cardData} />
            ) : (
                <PromoteCardFooter />
            )}
        </CardFooter>
    );
}

function FooterButtonGroup({ cardData }: { cardData: CardData }) {
    const { interactions } = cardData;
    const [isUpvoted, setIsUpvoted] = useState(false);
    const [isDownvoted, setIsDownvoted] = useState(false);
    const [voteCount, setVoteCount] = useState<number>(interactions || 0);

    const handleUpVote = () => {
        if (!isUpvoted) {
            setIsUpvoted(true);
            setVoteCount(voteCount + 1);
        } else {
            setIsUpvoted(false);
            setVoteCount(voteCount - 1);
        }
    };

    const handleDownVote = () => {
        if (isUpvoted) {
            setIsUpvoted(false);
            setIsDownvoted(true);
            setVoteCount(voteCount - 1);
        } else {
            setIsDownvoted(!isDownvoted);
        }
    };

    return (
        <div className="flex justify-between items-center mt-0 w-full">
            <ButtonGroup>
                <ButtonGroupItem
                    variant="upvote"
                    count={voteCount}
                    active={isUpvoted}
                    onClick={handleUpVote}
                    className="p-0"
                />
                <ButtonGroupItem
                    variant="downvote"
                    active={isDownvoted}
                    onClick={handleDownVote}
                    className="p-0 size-9"
                />
            </ButtonGroup>
            <Button
                variant="ghost"
                size="sm"
                className="hover:bg-cyan-300/50 hover:text-cyan-800 dark:hover:bg-cyan-900/20 dark:hover:text-cyan-800 dark:brightness-200 brightness-120 flex items-center !px-2"
            >
                <MessageSquareText className="size-5" /> 4
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className="hover:bg-orange-200 hover:text-orange-600 size-8 dark:hover:bg-orange-300/20 dark:hover:text-orange-600"
            >
                <BookmarkPlus className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" className="size-8">
                <Link className="size-5" />
            </Button>
        </div>
    );
}

function PromoteCardFooter() {
    return (
        <div className="flex justify-between items-center mt-0 w-full">
            <Button
                variant="default"
                size="icon"
                className="hover:bg-foreground/20 bg-foreground/10 text-foreground/80 size-8"
            >
                <Repeat className="size-5" />
            </Button>
            <Button
                variant="default"
                size="sm"
                className="hover:bg-foreground/20 bg-foreground/10 text-foreground/80"
            >
                Remove
            </Button>
        </div>
    );
}

export { FeedCard, FeedCardHeader, FeedCardBody, FeedCardFooter, SquadCard, SquadCardHeader, SquadCardBody, SquadCardFooter };