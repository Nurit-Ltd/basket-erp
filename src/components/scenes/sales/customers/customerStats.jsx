import { Button } from "@/components/ui/button";
import { salesCustomerStats } from "@/data/salesCustomerStats.data";
import { MoreHorizontal, MoreVertical } from "lucide-react";

const CustomerStats = () => {
  return (
    <div className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
      {salesCustomerStats.map((item) => (
        <div
          key={item.title}
          className="relative flex flex-col gap-2 rounded-md border border-neutral-200/6 bg-white p-5 duration-300"
        >
          <span className="font-archivo text-xs leading-none font-normal text-neutral-700">
            {item.title}
          </span>
          <span className="text-neutral-1100 font-archivo text-2xl font-light">
            {item.value}
          </span>

          <Button className="hover:bg-neutral-1100/6 absolute top-1 right-1 h-8 w-8 rounded-sm bg-transparent duration-300">
            <MoreVertical />
          </Button>
        </div>
      ))}
    </div>
  );
};

export default CustomerStats;
