import React, {
  ReactNode,
  useEffect,
  useState,
} from 'react';

import { extractColors } from 'extract-colors';

import {
  DailyButton,
  FlexLayout,
} from '@/components/customs';
import Image from '@/components/customs/Image';
import { cn } from '@/lib/utils';

interface CardProps {
	type: "simple" | "complex";
	title: ReactNode;
	subtitle: ReactNode;
	description: ReactNode;
	image: string;
	bgImage: string;
	userList: {images: string[]; numbers: string};
	membersCount: string;
	accessTag: ReactNode;
	onClick?: () => void;
	button: ReactNode;
}

export const Card: React.FC<CardProps> = ({
	title,
	subtitle,
	description,
	image,
	bgImage,
	userList,
	membersCount,
	accessTag,
	onClick,
	button,
	type,
}) => {
	const [borderColor, setBorderColor] = useState<string>("#00000000"); // Mặc định màu viền

	useEffect(() => {
		const getColors = async () => {
			try {
				const colors = await extractColors(bgImage, {
					pixels: 512,
					distance: 0.22,
					colorValidator: (r, g, b, a) => a > 0.5, // lọc màu không trong suốt
				});

				if (colors.length > 0) {
					setBorderColor(colors[0].hex); // Lấy màu chủ đạo đầu tiên
				}
			} catch (err) {
				console.error("Lỗi khi trích xuất màu:", err);
			}
		};

		getColors();
	}, [image]);
	if (type === "complex") {
		return (
			<FlexLayout
				style={{
					backgroundImage: `url(${bgImage})`,
					borderWidth: "1px",
					borderColor: borderColor,
					borderStyle: "solid",
				}}
				direction="col"
				justify="end"
				align="center"
				className="overflow-hidden min-w-[318px] max-w-[318px] min-h-[366px] max-h-[366px] rounded-2xl bg-transparent shadow-lg"
				onClick={onClick}
			>
				<FlexLayout
					direction="col"
					justify="start"
					className="w-full min-h-[318px] max-h-[318px] p-4 rounded-t-2xl bg-[#f5f8fc] dark:bg-[#1c1f26]"
				>
					<FlexLayout direction="row" align="end" justify="between" className="w-full gap-2">
						<Image
							src={image}
							className="min-w-[96px] h-[96px] object-cover rounded-full -mt-[50px]"
						/>
						<FlexLayout
							direction="row"
							align="center"
							className="gap-0 h-[34px] border rounded-lg border-accent-foreground px-2 w-full"
						>
							{userList.images.map((img, index) => (
								<Image
									key={index}
									src={img}
									className={cn("!w-8 !h-8 rounded-full", index > 0 && "-ml-2")}
								/>
							))}
							<span className="text-base text-black dark:text-white px-1">{userList.numbers}</span>
						</FlexLayout>
					</FlexLayout>
					<FlexLayout direction="col" justify="between" className="w-full h-full gap-0">
						<FlexLayout direction="col" className="w-full gap-1">
							<h1 className="text-xl font-bold text-black dark:text-white">{title}</h1>
							<h2 className="text-[15px] text-black dark:text-foreground">{subtitle}</h2>
							<p className="text-[15px] text-black dark:text-foreground line-clamp-5">
								{description}
							</p>
						</FlexLayout>
						{typeof button === "string" ? (
							<DailyButton className="w-full h-10 mt-2 border border-black dark:border-white bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong">
								{button}
							</DailyButton>
						) : (
							button
						)}
					</FlexLayout>
				</FlexLayout>
			</FlexLayout>
		);
	}
	return (
		<FlexLayout
			className="w-[320px] h-[196px] bg-[#f5f8fc] dark:bg-[#1c1f26] rounded-lg shadow-lg p-4"
			onClick={onClick}
		>
			<FlexLayout direction="row" align="center" className="gap-4">
				<Image src={image} className="w-[64px] h-[64px] object-cover rounded-full" />
				{typeof button === "string" ? (
					<DailyButton className="w-full mt-2 h-10 px-0 flex-nowrap border border-black dark:border-white bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong">
						{button}
					</DailyButton>
				) : (
					button
				)}
			</FlexLayout>
			<FlexLayout direction="col" className="w-full gap-1">
				<h1 className="text-xl font-bold text-black dark:text-white">{title}</h1>
				<h2 className="text-[15px] text-black dark:text-foreground">{subtitle}</h2>
				<p className="text-[15px] text-black dark:text-foreground line-clamp-2">{description}</p>
			</FlexLayout>
			<FlexLayout direction="row" align="center" className="gap-2">
				<span className="text-sm text-black dark:text-foreground">{accessTag}</span>
				<span className="text-sm font-semibold text-black dark:text-foreground">
					{membersCount}&nbsp;members
				</span>
			</FlexLayout>
		</FlexLayout>
	);
};
