import { DailyInput } from '@/components/customs';
import Modal from '@/components/customs/Modal';
import { Button } from '@/components/ui/button';
import { useFeedModalStore } from '@/store/state/feed-modal';
import { LucideSparkle, LucideUser, LucideClock, LucideThumbsUp, ChevronLeft, ChevronRight, EllipsisVertical, X } from 'lucide-react';
import React from 'react';
import FeedContentDetail from './components/feedcontent-detail';
import CommentSection from './components/comment-section';
import { SquadCard } from './components/squad-card';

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
const squadData =
{
    title: "Svelte Developers",
    subtitle: "svelte_developers",
    description:
        "Join a vibrant community of Svelte developers, where collaboration sparks creativity, and skill-building happens through shared knowledge and support. Connect, learn, and grow...",
    image:
        "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
    bgImage:
        "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
    userList: {
        images: [
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
        ],
        numbers: "2.6K",
    },
    membersCount: "2.6K members",
    accessTag: "@technical",
    button: "Join Squad",
    buttonSmall: "Join",
}
interface Props {
    cardData: CardData;
}

function FeedModal({ cardData }: Props) {
    const { title, description, avatar, username, timestamp, readTime, interactions, squads, techIcon } = cardData;
    const { status, closeFeedModal } = useFeedModalStore();
    const content = "The post details an individual's comprehensive knowledge management workflow using Obsidian for note-taking. It emphasizes the significance of plaintext files and Markdown, utilizing Vim motions for efficient note creation. The workflow aims to achieve a 'Deeper Life' by maintaining a 'Second Brain' for all personal and professional knowledge. Key components include a well-defined note-taking process, essential plugins, and the importance of open file formats. The author also shares insights on how this systematic approach has enhanced clarity, organization, and the ease of retrieving information.";

    return (
        <Modal
            isOpen={status}
            onClose={() => closeFeedModal()}
            className="px-0 gap-y-0 py-0 !rounded-2xl w-full min-w-[1020px] mx-auto h-[90vh] max-h-[90vh] "
            showHeader={false}
        >
            <div className='relative z-[2] bg-background !overflow-y-scroll !scrollbar-none  !rounded-2xl'>
                <div className="w-full flex flex-row">
                    <div className='basis-2/3 border-r px-8'>
                        <div className='flex gap-x-2 py-6'>
                            <Button className='!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0'><ChevronLeft className='size-7' strokeWidth={1.2} /></Button>
                            <Button className='!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0'><ChevronRight className='size-7' strokeWidth={1.2} /></Button>
                        </div>
                        <FeedContentDetail
                            content={content}
                            squad={{
                                name: "nuxtandvue",
                                avatar: "https://media.daily.dev/image/upload/s--AQhhKEtm--/f_auto/v1735316658/squads/a41f99d2-8439-4100-a646-848ba12512f6"
                            }}
                            type={'self'}
                            user={{
                                fullName: "Ismael garcia",
                                username: "@leamsigc",
                                avatar: "https://avatars.githubusercontent.com/u/23272293?v=4",
                                role: "Admin"
                            }}
                            source={{
                                name: "nuxt_source",
                                avatar: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/b35a100e22dc4eddbddf32c32667a57b",
                                readTime: readTime,
                                url: "https://dev.to/code42cate/every-developer-needs-to-self-host-43mm"
                            }}
                            timestamp={timestamp}
                            interactions={interactions}
                            tags={['#nuxt', '#vue', '#nuxtjs', '#vuejs']}
                        />
                        <CommentSection />
                    </div>

                    <div className="border-0 pt-6 basis-1/3 w-full px-4">
                        <div className='h-8 flex justify-end'>
                            <Button className='bg-transparent hover:bg-muted size-10 rounded-lg'>
                                <EllipsisVertical className='size-7' strokeWidth={1.2} />
                            </Button>
                            <Button className='bg-transparent hover:bg-muted size-10 rounded-lg' onClick={() => closeFeedModal()}>
                                <X className='size-7' strokeWidth={1.2} />
                            </Button>
                        </div>
                        <div className='mt-6'>
                            <SquadCard type="complex" {...squadData} />
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
}
export default FeedModal;