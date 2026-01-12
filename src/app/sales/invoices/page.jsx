"use client";

import { useState } from "react";
import InvoicesStats from "@/components/scenes/sales/invoices/invoicesStats";
import InvoicesTableSection from "@/components/scenes/sales/invoices/invoicesTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const InvoicesPage = () => {
  const options = [
    { label: "All Invoices", value: "all", qty: 10 },
    { label: "Due", value: "due", qty: 2 },
    { label: "Overdue", value: "overdue", qty: 1 },
    { label: "Paid", value: "paid", qty: 5 },
    { label: "Partially Paid", value: "partially-paid", qty: 2 },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Invoices" showCurrent={false} />

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <InvoicesStats />

      <InvoicesTableSection />
    </div>
  );
};

export default InvoicesPage;
