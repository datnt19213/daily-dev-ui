import { DailyButton } from "@/components/customs/DailyButton";
import React from "react";
import Image from "@/components/customs/Image";
import { LucideZap } from "lucide-react";
import { useSideNavStore } from "@/store/state/sidenav";
import SideNavigation from "../sidenavigation";

type Props = {
	src: string;
	type: "base" | "mobile";
};
const Avartar: React.FC<Props> = ({ src, type }) => {
	const { toggle, close, open } = useSideNavStore();

	if (type === "base")
		return (
			<>
				<DailyButton
					variant="ghost"
					className=" !w-fit flex items-center justify-center hover:!bg-transparent pl-2 !pr-0"
					onClick={() => toggle()}
				>
					<LucideZap className="!size-5 !text-primary" />
					<span className="text-primary font-bold pt-1.5 text-[15px]">5</span>
					<Image
						src={src}
						alt="logo"
						className="!size-8 w-fit object-contain rounded-[8px] border border-gray-200"
					/>

				</DailyButton>
				<SideNavigation />
			</>

		);
	if (type === "mobile")
		return (
			<div
				onClick={() => open()}>
				<Image
					src={src}
					alt="logo"
					className="!size-8 w-fit object-contain rounded-[8px] border border-gray-200"

				/>
			</div>
		);
};

export default Avartar;
