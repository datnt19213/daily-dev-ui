"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import TimeSection from "./components/time-section";
import EmailSection from "./components/email-section";
import PushNoti from "./components/push-noti";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const NotificationsSetting = () => {
  const header = () => {
    return <>Notifications</>;
  };
  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <form id="submit-profile">
          <TimeSection />
          <div className="my-4 border-t"></div>
          <EmailSection />
          <div className="my-4 border-t"></div>
          <PushNoti />
          <div className="mt-6 grid grid-cols-1 gap-2">
            <div className="flex items-start gap-3 p-1 pr-3">
              <Checkbox
                id="terms-1"
                defaultChecked
                disabled
                className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
              />
              <div className="grid gap-2">
                <Label htmlFor="terms-1 " className="text-[13px]">
                  Activity (mentions, replies, upvotes, etc.)
                </Label>
              </div>
            </div>
            <div className="flex items-start gap-3 p-1 pr-3">
              <Checkbox
                id="terms-1"
                defaultChecked
                className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
              />
              <div className="grid gap-2">
                <Label htmlFor="terms-1 " className="text-[13px]">
                  Notify me before my streak expires
                </Label>
              </div>
            </div>
            <div className="flex items-start gap-3 p-1 pr-3">
              <Checkbox
                id="terms-1"
                defaultChecked
                className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
              />
              <div className="grid gap-2">
                <Label htmlFor="terms-1 " className="text-[13px]">
                  Reading reminder (Mon-Fri)
                </Label>
              </div>
            </div>
            <div className="flex items-start gap-3 p-1 pr-3">
              <Checkbox
                id="terms-1"
                defaultChecked
                className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
              />
              <div className="grid gap-2">
                <Label htmlFor="terms-1 " className="text-[13px]">
                  Updates from followed users
                </Label>
              </div>
            </div>
            <div className="flex items-start gap-3 p-1 pr-3">
              <Checkbox
                id="terms-1"
                defaultChecked
                className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
              />
              <div className="grid gap-2">
                <Label htmlFor="terms-1 " className="text-[13px]">
                  Transactions (Cores earnings & rewards)
                </Label>
              </div>
            </div>
          </div>
        </form>
      </div>
    </SettingSection>
  );
};

export default NotificationsSetting;
