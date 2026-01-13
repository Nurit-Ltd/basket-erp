"use client";

import { useState } from "react";
import CreditNotesStats from "@/components/scenes/sales/credit-notes/creditNotesStats";
import CreditNotesTableSection from "@/components/scenes/sales/credit-notes/creditNotesTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const CreditNotesPage = () => {
  const options = [
    { label: "All Credit Notes", value: "all", qty: 10 },
    { label: "Refunds", value: "refunds", qty: 5 },
    { label: "Credits", value: "credits", qty: 5 },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Credit Notes" showCurrent={false} />

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <CreditNotesStats />

      <CreditNotesTableSection />
    </div>
  );
};

export default CreditNotesPage;
