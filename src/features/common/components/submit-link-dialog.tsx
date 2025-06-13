import {DailyInputComplex, FlexLayout} from "@/components/customs";
import Modal from "@/components/customs/Modal";
import {useSubmitLinkModalStore} from "@/store/state/submit-link-modal";
import {LinkIcon, LockKeyhole, TriangleAlert, TriangleAlertIcon} from "lucide-react";
import Link from "next/link";
import React from "react";

export const SubmitLinkDialog = () => {
	const {isOpen, setIsOpen} = useSubmitLinkModalStore();
	return (
		<Modal
			title="Community picks"
			contentClassName="flex flex-col gap-4"
			isOpen={isOpen}
			onClose={() => setIsOpen(false)}
		>
			<p className="text-muted-foreground !text-sm">
				Found an interesting post? Do you want to share it with the community? Enter the post's URL
				/ link below to add it to the feed.
			</p>
			<Link href="/submit-a-link" className="!text-blue-600 !text-[15px] !font-semibold underline">
				Learn more
			</Link>
			<span className="my-2 text-black dark:text-white">Daily suggestions used 0/3</span>
			<DailyInputComplex
        disabled
				titleInput="Post url"
				suffixComp={<LockKeyhole className="w-4 h-4 bg-muted text-muted-foreground" />}
				placeholder="Post url"
				prefixComp={<LinkIcon className="w-4 h-4 bg-muted text-muted-foreground" />}
				id={"post-url"}
			/>
			<FlexLayout direction="row" align="center" className="gap-2 h-[106px] w-full border-l-[3px] border-l-red-800 rounded-[12px] px-2 !text-[15px]">
				<TriangleAlertIcon className="!min-w-4 h-4 text-red-800" />
				<p>
					You do not have enough reputation to use this feature yet. However, you can&nbsp;<Link href="/squads/new" className="font-bold text-black underline dark:text-white">create a Squad</Link>
					&nbsp;instead where you can share your favorite content , invite your friends and colleagues and
					a lot more!
				</p>
			</FlexLayout>
		</Modal>
	);
};
