import { create } from 'zustand';

type FeedModalState = {
    status: boolean;
    closeFeedModal: () => void;
    openFeedModal: () => void;
    toggleFeedModal: () => void;
    setStatus: (status: boolean) => void;
}

export const useFeedModalStore = create<FeedModalState>()(
    (set) => ({
        status: false,
        closeFeedModal: () => set({ status: false }),
        openFeedModal: () => set({ status: true }),
        toggleFeedModal: () => set((state) => ({ status: !state.status })),
        setStatus: (status: boolean) => set({ status }),
    })
)