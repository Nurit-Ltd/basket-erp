"use client";

import { useState } from "react";
import CustomerStats from "@/components/scenes/sales/customers/customerStats";
import CustomersTableSection from "@/components/scenes/sales/customers/customersTableSection";
import StatusFilterBar from "@/components/shared/statusFilterBar";
import PageHeader from "@/components/shared/pageHeader";

const CustomersPage = () => {
  const options = [
    { label: "All Customers", value: "all", qty: 21 },
    { label: "Overdue", value: "overdue", qty: 3 },
    { label: "Active", value: "active", qty: 18 },
    { label: "Inactive", value: "inactive" },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className="relative flex h-full flex-col">
      {/* Page Title */}

      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <PageHeader title="Customers" showCurrent={false} />

        {/* Table View Options */}

        <StatusFilterBar
          className="mt-8"
          options={options}
          activeValue={activeView}
          onValueChange={setActiveView}
        />
      </div>
      <CustomerStats />

      {/* Customers Table Section */}

      <CustomersTableSection />
    </div>
  );
};

export default CustomersPage;
