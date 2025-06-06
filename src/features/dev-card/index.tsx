'use client'
import { FeedCard } from "@/components/customs/FeedCard";
import { FlexLayout } from "@/components/customs/FlexLayout";
import { FeedCardReport } from "@/components/customs/ReportCard";
import { Button } from "@/components/ui/button";

import { cardDataList } from "@/configs/common";
import { useIsMobile } from "@/hooks/common/useMobile";
import { cn } from "@/lib/utils";
import { Settings2, ShieldCheck } from "lucide-react";

export default function FeedCardList() {
    const isMobile = useIsMobile(1260);
    return (
        <FlexLayout direction="col" align="center" justify="center" className="w-full h-full relative pt-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-7">
                <div className={cn("my-8 flex gap-x-2 absolute top-0", isMobile ? "" : "")}>
                    <Button
                        variant="ghost"
                        size="lg"
                        className="bg-foreground/8 text-foreground/60 dark:hover:bg-foreground/20 font-bold text-md dark:hover:text-foreground hover:bg-foreground/15 hover:text-foreground hidden md:flex"
                    >
                        <Settings2 className="size-6" /> Feed settings
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="bg-foreground/8 text-foreground/60 dark:hover:text-foreground dark:hover:bg-foreground/20 hover:bg-foreground/15 font-bold text-md size-10 hover:text-foreground hidden md:flex"
                    >
                        <ShieldCheck className="size-7" />
                    </Button>
                </div>
                {cardDataList.map((cardData, index) => (
                    <FeedCard key={index} cardData={cardData} />
                    // <FeedCardReport key={index} cardData={cardData} />
                ))}
            </div>
        </FlexLayout>
    );
}

