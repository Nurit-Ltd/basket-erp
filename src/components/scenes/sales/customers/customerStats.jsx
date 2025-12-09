import { Button } from "@/components/ui/button";
import { salesCustomerStats } from "@/data/salesCustomerStats.data";
import { MoreHorizontal, MoreVertical } from "lucide-react";

const CustomerStats = () => {
  return (
    <div className="px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
      {salesCustomerStats.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-md p-5 flex flex-col gap-2  duration-300 border border-neutral-200/6 relative"
        >
          <span className="text-xs leading-none font-normal font-archivo text-neutral-700">
            {item.title}
          </span>
          <span className="text-2xl font-light text-neutral-1100 font-archivo">
            {item.value}
          </span>

          <Button className="absolute top-1 right-1 w-8 h-8 rounded-sm  bg-transparent hover:bg-neutral-200/6 duration-300">
            <MoreVertical />
          </Button>
        </div>
      ))}
    </div>
  );
};

export default CustomerStats;
