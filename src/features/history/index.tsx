import PageContainer from '@/providers/page-container';
import React from 'react';
import { Bookmark, Share2, ArrowUp, ArrowBigUp, ArrowBigDown, EllipsisVertical } from 'lucide-react';
import { ButtonGroupItem, DailyInput, FlexLayout } from '@/components/customs';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import Image from '@/components/customs/Image';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

const HistoryPage = () => {
    const historyItems = [
        {
            date: 'Today',
            items: [
                { id: 1, title: 'daily dev now powered by Claude Sonnet 4i', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '4m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '447 upvotes' },
                { id: 2, title: 'My Favourite Tech Stack for 2025', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '5m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '80 upvotes' },
                { id: 3, title: "It's time to move to Linux", image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '10m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '150 upvotes' },
            ],
        },
        {
            date: 'Yesterday',
            items: [
                { id: 4, title: 'Next.js Full-Stack SaaS Starter Kit - Free & Open Source', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '6m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '42 upvotes' },
            ],
        },
        {
            date: 'Sat, Jun 7',
            items: [
                { id: 5, title: 'Overqualified or just uncomfortable for others?', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '15m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '35 upvotes' },
                { id: 6, title: 'Ultimate Web Development Resources', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '10m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '116 upvotes' },
            ],
        },
        {
            date: 'Fri, Jun 6',
            items: [
                { id: 7, title: 'New Awards just dropped', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '12m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '70 upvotes', new: true },
                { id: 8, title: 'How to Create a User-Friendly User Interface: A Beginner’s Guide', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '8m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '1 upvote' },
            ],
        },
        {
            date: 'Thu, Jun 5',
            items: [
                { id: 9, title: 'Performance and Stress Testing in Node.js', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '6m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '214 upvotes' },
                { id: 10, title: 'Building a Modern Portfolio', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '4m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '80 upvotes' },
            ],
        },
    ];

    return (
        <PageContainer>
            <FlexLayout
                direction="col"
                align="stretch"
                justify="start"
                className="w-full relative pt-4 md:pt-6 gap-6 pb-6  max-w-4xl mx-auto bg-background text-foreground border-x shadow-md rounded-none"
            >
                <div className="mb-4 w-full px-4">
                    <DailyInput placeholder="Search reading history" className="w-full p-2 border rounded-lg bg-background !border-foreground/10 px-5 !py-6" />
                </div>
                {historyItems.map((section, index) => (
                    <div key={index} className="mb-6 w-full ">
                        <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide px-4">{section.date}</h2>
                        {section.items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between p-3 px-10 hover:bg-muted w-full transition-all "
                            >
                                <div className="flex items-center flex-row space-x-3 w-full">
                                    <div className='flex w-3/12 h-2/12 relative'>
                                        <AspectRatio ratio={12 / 6} className="mr-3 overflow-hidden relative rounded-2xl">
                                            <Image
                                                src={item.image}
                                                alt={item.title || "Card image"}
                                                className="w-full h-full object-cover rounded-lg"
                                            />

                                        </AspectRatio>
                                        <Avatar className="size-8 absolute top-1/2 -translate-y-1/2 -left-4 !border-4 !border-white z-10">
                                            <AvatarImage src={item.avatar}
                                                alt="Tech icon" />
                                        </Avatar>

                                    </div>
                                    <div className="flex-row min-w-0 w-full">
                                        <h3 className="text-sm font-medium text-foreground truncate">{item.title}</h3>
                                        <p className="text-xs text-muted-foreground">
                                            {item.readTime} • {item.upvotes}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <ButtonGroupItem
                                        variant="upvote"
                                        className='!p-0 !size-8'
                                    />
                                    <ButtonGroupItem
                                        variant='downvote'
                                        className='!p-0 !size-8'
                                    >
                                    </ButtonGroupItem>
                                    <Button
                                        variant="default"
                                        size="icon"
                                        className={`hover:bg-foreground/20 bg-background text-foreground/80 size-8`}
                                    >
                                        <EllipsisVertical size={16} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </FlexLayout>
        </PageContainer>
    );
};

export default HistoryPage;