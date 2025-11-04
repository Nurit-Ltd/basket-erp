"use client";

import React from "react";
import InvoicesTopStats from "@/components/scenes/sales/invoices/invoices-top-stats";
import InvoicesTable from "@/components/scenes/sales/invoices/invoices-table";

const InvoicesPage = () => {
  return (
    <div className="flex flex-col font-archivo gap-6">
      <InvoicesTopStats />
      <InvoicesTable />
    </div>
  );
};

export default InvoicesPage;
