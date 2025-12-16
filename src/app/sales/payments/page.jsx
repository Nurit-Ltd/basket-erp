import PaymentsHeader from "@/components/scenes/sales/payments/payments-header";
import PaymentsTable from "@/components/scenes/sales/payments/payments-table";

import React from "react";

const PaymentsPage = () => {
  return (
    <div className="font-archivo flex flex-col gap-6">
      <PaymentsHeader />
      <PaymentsTable />
    </div>
  );
};

export default PaymentsPage;
