import { DailyInput } from '@/components/customs';
import Modal from '@/components/customs/Modal';
import { Button } from '@/components/ui/button';
import { useFeedModalStore } from '@/store/state/feed-modal';
import { LucideSparkle, LucideUser, LucideClock, LucideThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

interface CardData {
    type: 'feature' | 'promo' | 'info';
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
    username?: string;
}

interface Props {
    cardData: CardData;
}

function FeedModal({ cardData }: Props) {
    const { title, description, avatar, username, timestamp, readTime, interactions, squads } = cardData;
    const { status, closeFeedModal } = useFeedModalStore();

    return (
        <Modal
            isOpen={status}
            onClose={() => closeFeedModal()}
            className="px-0 gap-y-0 py-0 !rounded-2xl w-full min-w-7/10 mx-auto h-[90vh] max-h-[90vh] overflow-y-auto"
        >
            <div className="p-6 w-full flex flex-row">
                <div className='basis-2/3'>
                    <div className='flex gap-x-2'>
                        <Button className='!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none'><ChevronLeft /></Button>
                        <Button><ChevronRight /></Button>
                    </div>
                    {/* Header with avatar and username */}
                    <div className="flex items-center mb-4">
                        <img
                            src={avatar || '/default-avatar.png'}
                            alt="Avatar"
                            className="w-10 h-10 rounded-full mr-3"
                        />
                        <div>
                            <div className="font-semibold text-foreground">{username}</div>
                            <div className="text-sm text-muted-foreground">{timestamp}</div>
                        </div>
                    </div>

                    {/* Title and read time */}
                    <div className="mb-4">
                        <h2 className="text-xl font-bold">{title}</h2>
                        <div className="flex items-center text-sm text-muted-foreground mt-2">
                            <LucideClock className="w-4 h-4 mr-1" />
                            {readTime}
                        </div>
                    </div>

                    {/* Read Post Button */}
                    <Button
                        className="w-full mb-4 bg-chart-5 hover:bg-chart-5/90 text-white font-semibold"
                        size="lg"
                    >
                        Read post
                    </Button>

                    {/* TL;DR Section */}
                    <div className="mb-4 p-3 bg-muted rounded-lg">
                        <h3 className="text-sm font-semibold mb-2">TL;DR</h3>
                        <p className="text-sm text-foreground">{description}</p>
                    </div>

                    {/* Interactions and Squad Info */}
                    <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                        <div className="flex items-center">
                            <LucideThumbsUp className="w-4 h-4 mr-1" />
                            {interactions} Upvotes
                        </div>
                        <div>1 Comment</div>
                    </div>
                </div>

                {/* User Profile Info */}
                <div className="border-t pt-4 basis-1/3'">
                    <div className="flex items-center">
                        <img
                            src={avatar || '/default-avatar.png'}
                            alt="Profile Avatar"
                            className="w-8 h-8 rounded-full mr-2"
                        />
                        <div>
                            <div className="font-semibold">{username}</div>
                            <p className="text-sm text-muted-foreground">{squads}</p>
                        </div>
                    </div>
                    <Button className="mt-4 w-full bg-foreground text-background hover:bg-foreground/85" size="lg">
                        <LucideSparkle strokeWidth={1.5} className="size-5 text-chart-5 mr-2" />
                        Join Squad
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

export default FeedModal;