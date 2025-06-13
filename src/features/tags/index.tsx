"use client";
import React, { Suspense } from "react";
import { tags } from "../../configs/full_tag_data";
import PageContainer from "@/providers/page-container";
import Table from "./components/table";
import { FlexLayout } from "@/components/customs";
import { useIsMobile } from "../../hooks/common/useMobile";
import { cn } from "@/lib/utils";
import { BreadcrumbList } from "@/components/customs/Breadcrumb";
import { Hash, House } from "lucide-react";
import TagList from "./components/tag-list";
const breadcrumbItems = [
  { label: <House className="size-5" />, href: "/" },
  {
    label: (
      <div className="flex items-center font-bold">
        <Hash className="mr-1 size-5" /> Tags
      </div>
    ),
    href: "/tags",
    isCurrent: true,
  },
];
const Tags = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageContainer className="sm:p-4 md:px-10 md:py-5 md:pt-21 flex flex-col gap-4">
        <FlexLayout
          align="center"
          justify="start"
          className="hidden h-10 gap-0.5 items-center px-1.5 md:flex"
        >
          <BreadcrumbList items={breadcrumbItems} />
        </FlexLayout>
        <FlexLayout
          direction="row"
          justify="center"
          className={cn(
            "grid auto-rows-fr grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-6 min-[1360px]:grid-cols-3"
          )}
        >
          <Table
            title="Treding tags"
            items={tags}
            className="sm:col-span-1 border-0 border-t rounded-none"
          />
          <Table
            title="Popular tags"
            items={tags}
            className="sm:col-span-1 border-0 border-t rounded-none"
          />
          <Table
            title="Recently added tags"
            items={tags}
            className="sm:col-span-2 min-[1360px]:col-span-1 border-0 border-t rounded-none"
          />
        </FlexLayout>
        <div className="flex h-10 items-center justify-between px-4 sm:px-0">
          <p className="text-[17px] font-bold">All Tags</p>
        </div>
        <TagList tags={tags} />
      </PageContainer>
    </Suspense>
  );
};

export default Tags;
