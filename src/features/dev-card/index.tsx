import DevCard from "@/components/customs/DevCard";

import { developers } from "@/configs/common";

export default function DevCardList() {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {developers.map((dev, index) => (
                    <DevCard
                        key={index}
                        {...dev}
                    />
                ))}
            </div>
        </div>
    );
}