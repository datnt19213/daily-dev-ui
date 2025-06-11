import { ButtonGroup, ButtonGroupItem } from '@/components/customs'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils';
import { Award, BookmarkPlus, Link, MessageSquareText, Bookmark } from 'lucide-react';
import React, { useState } from 'react'

interface Props {
    interactions?: number;
}
const ActionGroup = ({ interactions }: Props) => {
    const [voteStatus, setVoteStatus] = useState<"up" | "down" | null>(null);
    const [voteCount, setVoteCount] = useState<number>(interactions || 0);

    const handleVote = (type: "up" | "down") => {
        if (voteStatus === type) {
            // Undo vote
            setVoteStatus(null);
            setVoteCount(interactions || 0);
        } else {
            // Apply new vote
            setVoteStatus(type);
            setVoteCount(type === "up" ? (interactions || 0) + 1 : (interactions || 0) - 1);
        }
    };
    return (
        <div>
            <div className='mb-5 flex flex-wrap items-center gap-x-4 !leading-7 text-muted-foreground typo-callout'>
                <span className='hover:underline'>{3} Upvotes</span>
                <span>{3} Comments</span>
            </div>
            <div className="flex items-center rounded-2xl border">
                <ButtonGroup className='!rounded-2xl bg-muted py-2'>
                    <ButtonGroupItem
                        variant="upvote"
                        onClick={() => handleVote("up")}
                        className=" size-11 !mx-2 !p-2 rounded-2xl"
                        iconClaseName='size-7'
                    />
                    <ButtonGroupItem
                        variant="downvote"
                        onClick={() => handleVote("down")}
                        className=" size-11 !mx-2 !p-2 rounded-2xl"
                        iconClaseName='size-7'

                    />
                </ButtonGroup>
                <div className='flex flex-1 items-center justify-between gap-x-1 overflow-hidden py-2 pl-4 pr-6'>
                    <div
                        className='group flex flex-row items-center '
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`rounded-2xl text-foreground/80 group-hover:!bg-cyan-300/50 group-hover:!text-cyan-800 dark:group-hover:!bg-cyan-900/20 dark:group-hover:!text-cyan-800 dark:brightness-200 brightness-120 flex items-center size-10`}
                        >
                            <MessageSquareText className={"size-6"} />

                        </Button>
                        <span
                            className={`font-bold text-foreground/80 group-hover:text-cyan-300  dark:group-hover:text-cyan-200 flex items-center !px-1`}
                        >
                            Comment</span>
                    </div>
                    <div
                        className='group flex flex-row items-center'
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`rounded-2xl text-foreground/80 group-hover:!bg-primary/20 group-hover:!text-primary items-center size-10`}
                        >
                            <Award className={"size-6"} />
                        </Button>
                        <span
                            className={`font-bold text-foreground/80 group-hover:!text-primary flex items-center !px-1`}
                        >
                            Award</span>
                    </div>
                    <div
                        className='group flex flex-row items-center'
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`rounded-2xl text-foreground/80 group-hover:!bg-orange-200/20 group-hover:!text-orange-600 items-center size-10`}
                        >
                            <BookmarkPlus className={"size-6"} />
                        </Button>
                        <span
                            className={`font-bold text-foreground/80 group-hover:!text-orange-600 flex items-center !px-1`}
                        >
                            Bookmark</span>
                    </div>
                    <div
                        className='group flex flex-row items-center'
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`rounded-2xl text-foreground/80 group-hover:!bg-primary/20 group-hover:!text-primary items-center size-10`}
                        >
                            <Link className={"size-6"} />
                        </Button>
                        <span
                            className={`font-bold text-foreground/80 group-hover:!text-primary flex items-center !px-1`}
                        >
                            Copy</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ActionGroup