"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import { Button } from "@/components/ui/button";
import AvatarUpload from "../components/profile/avatar-upload";
import { DailyInputComplex, FlexLayout } from "@/components/customs";
import { AtSign, UserRound } from "lucide-react";
import AccountInfo from "../components/profile/account-info";
import Verify from "../components/profile/verify";

const ProfileSetting = () => {
  const header = () => {
    return (
      <>
        Profile
        <span className="ml-auto flex flex-row">
          <Button
            variant="ghost"
            className="
           inline-flex cursor-pointer flex-row
        items-center border-0 shadow-none transition
        duration-200 ease-in-out justify-center font-bold h-8 px-3 rounded-[10px] ml-auto hover:!bg-foreground !text-background hover:shadow-down-dark-strong bg-foreground"
          >
            Save
          </Button>
        </span>
      </>
    );
  };
  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <form id="submit-profile">
          <AvatarUpload />
          <AccountInfo />
          <Verify/>
        </form>
      </div>
    </SettingSection>
  );
};

export default ProfileSetting;
