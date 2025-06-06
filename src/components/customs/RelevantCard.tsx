import * as React from "react";
import { useRef, useEffect, useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "../ui/aspect-ratio";
import Image from "./Image";
import { BookmarkPlus, EllipsisVertical, ExternalLink, Link, MessageSquareText, Repeat, X, ChevronUp, ChevronDown, ArrowBigUp, ArrowBigDown } from "lucide-react";
import { ButtonGroup, ButtonGroupItem } from "./ButtonGroup";
import { FeedCardReport } from "./ReportCard";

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
    Relevants?: string;
    subtitle?: string;
}

function RelevantCardHeader({ cardData }: { cardData: CardData }) {
    const [isDismissed, setIsDismissed] = useState(false);

    const handleDismiss = () => {
        setIsDismissed(true);
    };

    if (isDismissed) return null;

    return (
        <CardHeader className="flex flex-col items-start justify-between px-4 mb-6">
            <div className="flex flex-col">
                <div className="flex justify-between w-full">
                    <div className="text-lg font-bold">
                        Want to see more posts like this?
                    </div>
                    <div>
                        <Button size="icon" className="size-8 hover:!bg-foreground/10 text-foreground/70" variant="ghost">
                            <X strokeWidth={3} />
                        </Button>
                    </div>
                </div>
            </div>
            <div className="flex gap-2 mt-3">
                <Button variant="outline" className="!border-foreground/40 bg-background/50 text-foreground size-10 hover:!bg-foreground/10 hover:text-foreground" size="icon">
                    <ArrowBigUp className="ưsize-6" />
                </Button>
                <Button variant="outline" className="!border-foreground/40 bg-background/50 text-foreground size-10 hover:!bg-foreground/10 hover:text-foreground" size="icon">
                    <ArrowBigDown className="ưsize-6" />
                </Button>
            </div>
        </CardHeader>
    );
}

function RelevantCardBody({ cardData }: { cardData: CardData }) {
    const { title, subtitle, description } = cardData;

    return (
        <CardContent className="p-2 border-t border-foreground/10 rounded-xl">
            <h3 className="font-semibold text-xl mb-2 px-2 line-clamp-2">
                {title}
            </h3>

            {cardData.imageUrl && (
                <AspectRatio ratio={15 / 8}>
                    <Image
                        src={cardData.imageUrl}
                        alt={title || "Card image"}
                        className="object-cover w-full h-full rounded-lg"
                    />
                </AspectRatio>
            )}
        </CardContent>
    );
}


function RelevantCard({ cardData }: { cardData: CardData }) {
    const [isDismissed, setIsDismissed] = useState(false);

    if (isDismissed) return null;


    return (
        <Card
            className="w-full lg:max-w-xs md:max-w-sm bg-foreground/8 rounded-xl shadow-md transition-all hover:border-foreground/40 hover:shadow-xl py-3 gap-2 group relative"
        >
            <div className="w-full max-w-sm mx-auto flex flex-col content-between justify-between h-full">
                <RelevantCardHeader cardData={cardData} />
                <RelevantCardBody cardData={cardData} />
            </div>
        </Card>

    );
}


export { RelevantCard, RelevantCardHeader, RelevantCardBody };
