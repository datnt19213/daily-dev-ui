import DevCard from "@/components/customs/DevCard";
import { FlexLayout } from "@/components/customs/FlexLayout";
import { Button } from "@/components/ui/button";

import { developers } from "@/configs/common";
import { Settings2, ShieldCheck } from "lucide-react";

export default function DevCardList() {
    return (
        <FlexLayout direction="col" align="center" justify="center" className="w-full h-full">
            <div className="my-8 flex justify-start w-full gap-x-2 ml-64">
                <Button variant="ghost" size="lg" className="bg-gray-100 opacity-70 dark:bg-gray-800 font-bold text-md">
                    <Settings2 size="xl" /> Feed settings
                </Button>
                <Button variant="ghost" size="lg" className="bg-gray-100 opacity-70 dark:bg-gray-800 font-bold text-md">
                    <ShieldCheck /> 5/5
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {developers.map((dev, index) => (
                    <DevCard
                        key={index}
                        {...dev}
                    />
                ))}
            </div>
        </FlexLayout>

    );
}