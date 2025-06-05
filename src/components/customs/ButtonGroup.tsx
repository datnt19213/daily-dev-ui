import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

function ButtonGroup({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="button-group"
            className={cn("flex items-center gap-1 bg-gray-300/30 rounded-lg", className)}
            {...props}
        />
    );
}

interface ButtonGroupItemProps extends React.ComponentProps<"button"> {
    asChild?: boolean;
    variant?: "upvote" | "downvote";
    count?: number;
    active?: boolean;
}

function ButtonGroupItem({
    asChild,
    variant = "upvote",
    className,
    count,
    active,
    children,
    ...props
}: ButtonGroupItemProps) {
    const Comp = asChild ? Slot : "button";

    let Icon;
    switch (variant) {
        case "upvote":
            Icon = ArrowBigUp;
            break;
        case "downvote":
            Icon = ArrowBigDown;
            break;
        default:
            Icon = ArrowBigUp;
    }

    return (
        <Comp
            data-slot={`button-group-item-${variant}`}
            className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "flex items-center gap-1 text-muted-foreground font-semibold",
                {
                    "hover:text-green-500 hover:bg-green-300/50 dark:hover:text-green-400": variant === "upvote",
                    "text-green-500 dark:text-blue-400": active && variant === "upvote",
                    "hover:text-red-500 hover:bg-red-300/50 dark:hover:text-red-400": variant === "downvote",
                    "text-red-500 dark:text-red-400": active && variant === "downvote",
                },
                className
            )}
            {...props}
        >
            {children ? (
                children
            ) : (
                <>
                    <Icon className="size-5" />
                    {count !== undefined && count > 0 && (
                        <span className="text-sm">{count}</span>
                    )}
                </>
            )}
        </Comp>
    );
}

export { ButtonGroup, ButtonGroupItem };