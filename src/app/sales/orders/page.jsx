"use client";

import { useState } from "react";
import OrdersStats from "@/components/scenes/sales/orders/ordersStats";
import OrdersTableSection from "@/components/scenes/sales/orders/ordersTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const OrdersPage = () => {
  const options = [
    { label: "All Orders", value: "all", qty: 21 },
    { label: "Pending", value: "pending", qty: 3 },
    { label: "Processing", value: "processing", qty: 5 },
    { label: "Completed", value: "completed", qty: 10 },
    { label: "Cancelled", value: "cancelled", qty: 2 },
    { label: "Refunded", value: "refunded", qty: 1 },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Orders" showCurrent={false} />

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <OrdersStats />

      <OrdersTableSection />
    </div>
  );
};

export default OrdersPage;
