import { AuthFooter } from "@/features/auth/components/footer";
import Link from "next/link";
import React from "react";

type Props = {
  children: React.ReactNode;
};

const Layout: React.FC<Props> = ({ children }) => {
  return (
    <div className="z-3 flex h-full max-h-dvh min-h-dvh w-full flex-1 flex-col items-center overflow-x-hidden bg-black">
      <Link
        href=""
        className="flex items-center relative mt-0.5 md:mt-0 w-auto px-10 py-8 md:w-full text-white"
      >
        Daily.dev
      </Link>
      <div className="flex w-full flex-grow flex-col flex-wrap justify-center px-4 sm:flex-row sm:gap-10 sm:px-6">
        <div className="z-1 flex w-full max-w-[26.25rem] flex-col overflow-y-auto rounded-[16px] sm:max-w-[30rem] h-full">
          {children}
          <AuthFooter />
        </div>
      </div>
    </div>
  );
};

export default Layout;
