import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { LucideZap } from 'lucide-react'
import React from 'react'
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
    fullName?: string,

}
const UserSection = ({ data }: { data: CardData }) => {
    return (
        <div className="bg-backg rounded-[16px] p-3 border shadow-md">
            <div className="flex items-center pt-3">
                <Avatar className="w-fit h-fit !rounded-[18px]">
                    <AvatarImage src={data.avatar} className="size-16" />
                </Avatar>
                <div className="flex flex-col pl-4 gap-y-1">
                    <div className="flex flex-col !items-center gap-x-1 !text-base text-muted-foreground h-6">
                        <span className="font-bold shrink truncate text-foreground/75">{data.fullName}</span>
                        <span className="text-sm">{data.username}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserSection