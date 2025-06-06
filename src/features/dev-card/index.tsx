'use client'
import DevCard from "@/components/customs/DevCard";
import { FlexLayout } from "@/components/customs/FlexLayout";
import { Button } from "@/components/ui/button";

import { developers } from "@/configs/common";
import { useIsMobile } from "@/hooks/common/useMobile";
import { cn } from "@/lib/utils";
import { Settings2, ShieldCheck } from "lucide-react";

export default function DevCardList() {
    const isMobile = useIsMobile(1260);
    return (
        <FlexLayout direction="col" align="center" justify="center" className="w-full h-full">
            <div className={cn("my-8 flex gap-x-2 w-full", isMobile ? "" : "pl-32")}>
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
            <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">
                {developers.map((dev, index) => (
                    <DevCard
                        key={index}
                        {...dev}
                    />
                ))}
            </div>
        </FlexLayout>
    );
}