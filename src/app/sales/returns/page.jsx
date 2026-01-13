"use client";

import { useState } from "react";
import ReturnsStats from "@/components/scenes/sales/returns/returnsStats";
import ReturnsTableSection from "@/components/scenes/sales/returns/returnsTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const ReturnsPage = () => {
  const options = [
    { label: "All Returns", value: "all", qty: 10 },
    { label: "Received", value: "received", qty: 6 },
    { label: "Not Received", value: "not-received", qty: 4 },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Returns" showCurrent={false} />

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <ReturnsStats />

      <ReturnsTableSection />
    </div>
  );
};

export default ReturnsPage;
