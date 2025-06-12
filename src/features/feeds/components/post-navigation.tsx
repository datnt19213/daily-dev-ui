import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, EllipsisVertical, ExternalLink, X } from 'lucide-react';
import React from 'react';

interface Props {
    closeFeedModal: () => void;
    showPostNavigation: boolean;
}

const PostNavigation: React.FC<Props> = ({ closeFeedModal, showPostNavigation }) => {
    return (
        <div className={`hidden h-10 flex-row items-center gap-2 fixed z-50 top-0 left-0 w-full border-b border-border-subtlest-tertiary bg-background-subtle px-6 py-4 max-w-full transition-all duration-300 ${showPostNavigation ? 'block' : 'hidden'}`}>
            <div className="flex gap-x-2 py-6">
                <Button className="!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
                    <ChevronLeft className="size-7" strokeWidth={1.2} />
                </Button>
                <Button className="!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
                    <ChevronRight className="size-7" strokeWidth={1.2} />
                </Button>
            </div>
            <div>
                <Button className="bg-transparent hover:bg-muted size-10 rounded-lg">
                    <ExternalLink className="size-7" strokeWidth={1.2} />
                </Button>
                <Button className="bg-transparent hover:bg-muted size-10 rounded-lg">
                    <EllipsisVertical className="size-7" strokeWidth={1.2} />
                </Button>
                <Button className="bg-transparent hover:bg-muted size-10 rounded-lg" onClick={() => closeFeedModal()}>
                    <X className="size-7" strokeWidth={1.2} />
                </Button>
            </div>
        </div>
    );
};

export default PostNavigation;