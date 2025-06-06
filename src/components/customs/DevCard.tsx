import * as React from "react";
import { useState, useRef, useEffect } from "react";
import {
    Card,
    CardHeader,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "../ui/aspect-ratio";
import Image from "./Image";
import { ButtonGroup, ButtonGroupItem } from "./ButtonGroup";
import { BookmarkPlus, EllipsisVertical, ExternalLink, Link, MessageSquareText } from "lucide-react";

interface DevCardProps {
    name: string;
    description: string;
    topTags?: string[];
    tech?: string;
    avatar?: string;
    timestamp?: string;
    readTime?: string;
    interactions?: number;
    isViewed?: boolean;
}

const DevCard: React.FC<DevCardProps> = ({
    name,
    description,
    tech,
    avatar,
    topTags = [],
    timestamp = "Jun 03",
    readTime = "2m read",
    interactions = 0,
    isViewed = false,
}) => {
    const [isUpvoted, setIsUpvoted] = useState(false);
    const [isDownvoted, setIsDownvoted] = useState(false);

    const tagContainerRef = useRef<HTMLDivElement>(null);
    const [remainingTagsCount, setRemainingTagsCount] = useState(0);

    useEffect(() => {
        if (tagContainerRef.current) {
            const container = tagContainerRef.current;
            const tags = container.getElementsByTagName("button");
            let visibleCount = 0;

            for (let i = 0; i < tags.length; i++) {
                const tag = tags[i];
                const isOverflowing = tag.offsetTop > container.offsetTop;
                if (isOverflowing) break;
                visibleCount++;
            }

            if (visibleCount < tags.length) {
                setRemainingTagsCount(tags.length - visibleCount + 1);
            } else {
                setRemainingTagsCount(0);
            }
        }
    }, [topTags]);

    const visibleTags = topTags.slice(0, topTags.length - remainingTagsCount);

    return (
        <Card
            className={`w-full lg:max-w-xs bg-background text-foreground rounded-xl shadow-md transition-all hover:border-foreground/40 hover:shadow-xl py-3 gap-2 group relative ${isViewed ? "" : "bg-foreground/8"
                }`}
        >
            <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                    variant="default"
                    size="sm"
                    className="text-xs bg-foreground/90 hover:bg-foreground text-background !px-3 text-md font-bold hover:shadow-2xl"
                >
                    Read Post <ExternalLink className="size-5" strokeWidth={3} />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 hover:bg-foreground/10 dark:hover:bg-foreground/10"
                >
                    <EllipsisVertical />
                </Button>
            </div>

            <div className="flex flex-col justify-between content-between h-full">
                <div>
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div className="flex items-center gap-3">
                            {tech && (
                                <Avatar className="size-8">
                                    <AvatarImage src={tech} alt="Tech icon" />
                                </Avatar>
                            )}
                            {avatar && (
                                <Avatar className="size-8">
                                    <AvatarImage
                                        src={avatar}
                                        alt={`${name}'s avatar`}
                                        className="rounded-sm object-cover aspect-square"
                                    />

                                </Avatar>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="spacy-b-0 mb-0 px-5 mt-2">
                        <h2 className="text-xl font-bold textteries">
                            <span className="text-gray-900 dark:text-gray-100">
                                {description}
                            </span>
                        </h2>
                    </CardContent>
                </div>

                <div>
                    <CardFooter className="flex flex-col items-start px-3 mt-2 gap-y-4">
                        <div className="flex flex-col px-2 gap-y-2">
                            {topTags.length > 0 && (
                                <div ref={tagContainerRef} className="flex flex-wrap gap-2" style={{ maxWidth: "100%" }}>
                                    {visibleTags.map((tag, index) => (
                                        <Button
                                            key={index}
                                            variant="outline"
                                            className="text-xs h-6 font-light !rounded-sm text-foreground dark:text-foreground border-foreground dark:border-foreground px-3 py-1 whitespace-nowrap"
                                            disabled
                                        >
                                            #{tag.toLocaleLowerCase()}
                                        </Button>
                                    ))}
                                    {remainingTagsCount > 0 && (
                                        <Button
                                            variant="outline"
                                            className="text-xs h-6 font-light !rounded-sm text-foreground dark:text-foreground border-foreground dark:border-foreground px-3 py-1 whitespace-nowrap"
                                            disabled
                                        >
                                            +{remainingTagsCount}
                                        </Button>
                                    )}
                                </div>
                            )}
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                                <span>{timestamp}</span>
                                <span>•</span>
                                <span>{readTime}</span>
                            </div>
                        </div>
                        <AspectRatio ratio={15 / 8}>
                            <Image
                                src="https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80"
                                alt="A house in a forest"
                                className="object-cover w-full h-full rounded-lg"
                            />
                        </AspectRatio>
                        <div className="flex justify-between items-center mt-0 w-full">
                            <ButtonGroup>
                                <ButtonGroupItem
                                    variant="upvote"
                                    count={interactions || 4}
                                    active={isUpvoted}
                                    onClick={() => setIsUpvoted(!isUpvoted)}
                                    className={`p-0`}
                                />
                                <ButtonGroupItem
                                    variant="downvote"
                                    active={isDownvoted}
                                    onClick={() => setIsDownvoted(!isDownvoted)}
                                    className={`p-0 size-9`}
                                />
                            </ButtonGroup>
                            <Button
                                variant="ghost"
                                size="icon"
                                className={`hover:bg-cyan-200 hover:text-cyan-800 size-8 dark:hover:bg-cyan-900/20 dark:hover:text-cyan-800 brightness-200`}
                            >
                                <MessageSquareText />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className={`hover:bg-orange-200 hover:text-orange-600 size-8 dark:hover:bg-orange-300/20 dark:hover:text-orange-600`}
                            >
                                <BookmarkPlus />
                            </Button>
                            <Button variant="ghost" size="icon" className="size-8">
                                <Link />
                            </Button>
                        </div>
                    </CardFooter>
                </div>
            </div>
        </Card>
    );
};

export default DevCard;