"use client";

import { useState } from "react";
import PaymentsStats from "@/components/scenes/sales/payments/paymentsStats";
import PaymentsTableSection from "@/components/scenes/sales/payments/paymentsTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const PaymentsPage = () => {
  const options = [
    { label: "All Payments", value: "all", qty: 21 },
    { label: "From Customer", value: "from-customer", qty: 8 },
    { label: "From Courier", value: "from-courier", qty: 2 },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Payments" showCurrent={false} />

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <PaymentsStats />

      <PaymentsTableSection />
    </div>
  );
};

export default PaymentsPage;
