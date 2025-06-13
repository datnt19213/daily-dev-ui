"use client";
import React, { FC } from "react";
import { Atom, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { FlexLayout } from "@/components/customs";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/common/useMobile";
import { CardDataList, cardDataList } from "@/configs/common";
import { FeedCard } from "@/components/customs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

interface BoxScrollerProps {
  boxLabel: string | React.ReactNode;
  type: "simple" | "complex";
  navigateSeeAll?: () => void;
  rt: ReturnType<typeof useRouter>;
}

export const BoxScroller: FC<BoxScrollerProps> = ({
  boxLabel,
  type,
  navigateSeeAll,
  rt,
}) => {
  const isPhone = useIsMobile(656);
  const isMobile = useIsMobile(1020);

  // Tính số items hiển thị dựa trên screen size
  const getItemsPerView = () => {
    if (isPhone) return 1;
    if (isMobile) return 2;
    return 3; // Desktop
  };

  const itemsPerView = getItemsPerView();

  return (
    <div className="w-full">
      <FlexLayout className="justify-between items-center mb-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          {(typeof boxLabel === "string" && (
            <>
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                <Atom className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                {boxLabel}
              </h2>
            </>
          )) ||
            boxLabel}
        </div>
      </FlexLayout>

      {/* Carousel Content */}
      <div className="relative">
        <Carousel
          opts={{
            align: "start",
            loop: false,
            skipSnaps: false,
          }}
          className="w-full"
        >
          <div className="flex justify-center w-full mx-auto">
            <CarouselContent className="-ml-2 md:-ml-4">
              {cardDataList.map((cardData, index) => (
                <CarouselItem
                  key={index}
                  className={`pl-2 md:pl-4 flex-shrink-0 w-full  ${
                    isPhone
                      ? "w-full flex"
                      : isMobile
                        ? "basis-1/2 flex"
                        : "basis-1/3"
                  }`}
                >
                  <div className="h-full !flex">
                    <FeedCard
                      cardData={cardData}
                      isMobile={false}
                      isPhone={isPhone}
                      isHorizontal={false}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>
          {!isPhone && (
            <>
              <CarouselPrevious
                className="absolute -left-4 top-1/2 -translate-y-1/2"
                variant="outline"
              />
              <CarouselNext
                className="absolute -right-4 top-1/2 -translate-y-1/2"
                variant="outline"
              />
            </>
          )}
        </Carousel>
      </div>
    </div>
  );
};
