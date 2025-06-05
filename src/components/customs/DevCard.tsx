import * as React from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
    CardAction,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "../ui/aspect-ratio";
import Image from "./Image";
import { ButtonGroup, ButtonGroupItem } from "../ui/button-group";

interface DevCardProps {
    name: string;
    role: string;
    description: string;
    email: string;
    portfolio: string;
    github: string;
    articlesRead?: number;
    topTags?: string[];
    rank?: string;
    tech?: string;
    avatar?: string;
    timestamp?: string; // Thêm thời gian đăng
    readTime?: string; // Thêm thời gian đọc
    interactions?: number; // Thêm số lượt tương tác
}

const DevCard: React.FC<DevCardProps> = ({
    name,
    role,
    description,
    email,
    portfolio,
    tech,
    avatar,
    github,
    articlesRead = 0,
    topTags = [],
    rank = "Newbie",
    timestamp = "Jun 03",
    readTime = "2m read",
    interactions = 0,
}) => {
    const fallbackInitials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <Card className="w-full max-w-xs bg-white dark:bg-gray-800 rounded-2xl shadow-md transition-all hover:shadow-xl gap-2">
            <div className="flex flex-col justify-between content-between h-full">
                <div>
                    {/* Card Header: Tech Icon, Avatar, Timestamp */}
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div className="flex items-center gap-3">
                            {tech && (
                                <Avatar className="size-8">
                                    <AvatarImage src={tech} alt="Tech icon" />
                                    <AvatarFallback className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium">
                                        T
                                    </AvatarFallback>
                                </Avatar>
                            )}
                            {avatar && (
                                <Avatar className="size-9">
                                    <AvatarImage
                                        src={avatar}
                                        alt={`${name}'s avatar`}
                                        className="rounded-sm object-cover aspect-square"
                                    />
                                    <AvatarFallback className="bg-blue-600 text-white font-medium">
                                        {fallbackInitials}
                                    </AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="spacy-b-0 mb-0 px-5 mt-1">
                        <h2 className="text-xl font-bold textteries">
                            <span className="text-gray-900 dark:text-gray-100">
                                {description}
                            </span>
                        </h2>
                    </CardContent>
                </div>

                <div>
                    <CardFooter className="flex flex-col items-start px-3 mt-2">
                        <div className="flex flex-col px-2 gap-y-2">
                            {topTags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {topTags.map((tag, index) => (
                                        <Button
                                            key={index}
                                            variant="outline"
                                            className="text-xs h-6  !rounded-sm text-gray-700 dark:text-gray-500 border-gray-500 dark:border-gray-600 px-3 py-1"
                                            disabled
                                        >
                                            #{tag}
                                        </Button>
                                    ))}
                                </div>
                            )}
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                                <span>{timestamp}</span>
                                <span>•</span>
                                <span>{readTime}</span>
                            </div>
                        </div>
                        <AspectRatio ratio={16 / 8}>
                            <Image src="https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80"
                                alt="A house in a forest"
                                className="object-cover w-full h-full rounded-lg" />
                        </AspectRatio>
                        <div className="flex items-center mt-2">
                            <ButtonGroup>
                                <ButtonGroupItem
                                    variant="upvote"
                                    count={interactions || 4}
                                    active={true}
                                    className="px-1"
                                />
                                <ButtonGroupItem
                                    variant="downvote"
                                    className="px-1"
                                />
                            </ButtonGroup>
                            <Button variant="ghost">

                            </Button>
                        </div>
                    </CardFooter>
                </div>
            </div>

        </Card>
    );
};

export default DevCard;