import * as React from "react";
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
import { BookmarkPlus, Link, MessageSquareText } from "lucide-react";

interface DevCardProps {
    name: string;
    description: string;
    topTags?: string[];
    tech?: string;
    avatar?: string;
    timestamp?: string; // Thêm thời gian đăng
    readTime?: string; // Thêm thời gian đọc
    interactions?: number; // Thêm số lượst tương tác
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
}) => {
    const fallbackInitials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <Card className="w-full max-w-xs bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-md transition-all hover:shadow-xl gap-2">
            <div className="flex flex-col justify-between content-between h-full">
                <div>
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div className="flex items-center gap-3">
                            {tech && (
                                <Avatar className="size-8">
                                    <AvatarImage src={tech} alt="Tech icon" />
                                    <AvatarFallback className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium">
                                        {fallbackInitials}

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
                    <CardContent className="spacy-b-0 mb-0 px-5 mt-2">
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
                        <div className="flex justify-between items-center mt-2 w-full">
                            <ButtonGroup>
                                <ButtonGroupItem
                                    variant="upvote"
                                    count={interactions || 4}
                                    active={true}
                                    className="p-0"
                                />
                                <ButtonGroupItem
                                    variant="downvote"
                                    className="p-0 size-9"
                                />
                            </ButtonGroup>
                            <Button variant="ghost" size="icon" className="hover:bg-cyan-200 hover:text-cyan-800 size-8 ">
                                <MessageSquareText/>
                            </Button>
                            <Button variant="ghost" size="icon" className="hover:bg-orange-200 hover:text-orange-600 size-8">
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