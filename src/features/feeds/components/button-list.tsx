import React from 'react';
import { Button } from '@/components/ui/button';
import { FileInput, Loader, ChevronDown, Pencil } from 'lucide-react';
import { cn } from '@/lib/utils';

const ButtonList = () => {
    const [active, setActive] = React.useState<string>("tldr");
    const [showMore, setShowMore] = React.useState<boolean>(false);

    const handleSwitch = (type: string) => {
        setActive(type);
    };

    const toggleShowMore = () => {
        setShowMore(!showMore);
    };

    return (
        <div className="flex flex-wrap gap-1 gap-y-2 max-w-full">
            <Button
                className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                    active === "tldr" ? "bg-primary text-background hover:!shadow-lg hover:bg-primary" : "")}
                onClick={() => handleSwitch("tldr")}
            >
                <FileInput className={cn("size-5", active !== "tldr" ? "!text-primary" : "")} strokeWidth={2.5} />
                TLDR
            </Button>
            <Button
                className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                    active === "remove" ? "bg-chart-5 text-background hover:!shadow-lg hover:bg-chart-5" : "")}
                onClick={() => handleSwitch("remove")}
            >
                <Loader className={cn("size-5", active !== "remove" ? "!text-chart-5" : "")} strokeWidth={2.5} />
                Remove fluff
            </Button>
            <Button
                className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                    active === "simplify" ? "bg-chart-2 text-black hover:!shadow-lg hover:bg-chart-2" : "")}
                onClick={() => handleSwitch("simplify")}
            >
                <Loader className={cn("size-5", active !== "simplify" ? "!text-chart-2" : "")} strokeWidth={2.5} />
                Simplify it
            </Button>
            <Button
                className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                    active === "challenge" ? "bg-chart-3 text-black hover:!shadow-lg hover:bg-chart-3" : "")}
                onClick={() => handleSwitch("challenge")}
            >
                <Loader className={cn("size-5", active !== "challenge" ? "!text-chart-3" : "")} strokeWidth={2.5} />
                Challenge this
            </Button>
            {showMore && (
                <>
                    <Button
                        className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                            active === "practical" ? "bg-[#bdf849] text-black hover:!shadow-lg hover:bg-[#bdf849]" : "")}
                        onClick={() => handleSwitch("practical")}
                    >
                        <Loader className={cn("size-5", active !== "practical" ? "!text-[#bdf849]" : "")} strokeWidth={2.5} />
                        Practical examples
                    </Button>
                    <Button
                        className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                            active === "actionable" ? "bg-[#427ef7] text-background hover:!shadow-lg hover:bg-[#427ef7]" : "")}
                        onClick={() => handleSwitch("actionable")}
                    >
                        <Loader className={cn("size-5", active !== "actionable" ? "!text-[#427ef7]" : "")} strokeWidth={2.5} />
                        Actionable steps
                    </Button>
                    <Button
                        className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                            active === "skills" ? "bg-primary text-white hover:!shadow-lg hover:bg-primary" : "")}
                        onClick={() => handleSwitch("skills")}
                    >
                        <Loader className={cn("size-5", active !== "skills" ? "!text-primary" : "")} strokeWidth={2.5} />
                        Skills needed
                    </Button>
                    <Button
                        className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                            active === "compare" ? "bg-chart-4 text-black hover:!shadow-lg hover:bg-chart-4" : "")}
                        onClick={() => handleSwitch("compare")}
                    >
                        <Loader className={cn("size-5", active !== "compare" ? "!text-chart-4" : "")} strokeWidth={2.5} />
                        Compare alternatives
                    </Button>
                    <Button
                        className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted',
                            active === "custom" ? "bg-[#f33163] text-background hover:!shadow-lg hover:bg-[#f33163]" : "")}
                        onClick={() => handleSwitch("custom")}
                    >
                        <Pencil className={cn("size-5", active !== "custom" ? "!text-[#f33163]" : "")} strokeWidth={2.5} />
                        Custom prompt
                    </Button>
                </>
            )}
            {!showMore && <Button
                className={cn('rounded-sm h-6 font-bold text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted !px-2',
                    'flex items-center gap-1')}
                onClick={toggleShowMore}
            >
                {'5+ More'}
                <ChevronDown className="size-5" strokeWidth={2.5} />
            </Button>}
        </div>
    );
};

export default ButtonList;