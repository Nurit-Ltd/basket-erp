"use client";

import { useState } from "react";
import QuotationsStats from "@/components/scenes/sales/quotations/quotationsStats";
import QuotationsTableSection from "@/components/scenes/sales/quotations/quotationsTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const QuotationsPage = () => {
  const options = [
    { label: "All Quotations", value: "all", qty: 21 },
    { label: "Pending", value: "pending", qty: 3 },
    { label: "Accepted", value: "accepted", qty: 5 },
    { label: "Expired", value: "expired", qty: 1 },
    { label: "Declined", value: "declined", qty: 0 },
    { label: "Invoiced", value: "invoiced", qty: 3 },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Quotations" showCurrent={false} />

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <QuotationsStats />

      <QuotationsTableSection />
    </div>
  );
};

export default QuotationsPage;
