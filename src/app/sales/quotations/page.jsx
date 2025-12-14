import QuotationHeader from "@/components/scenes/sales/quotations/quotations-header";
import QuotationsTable from "@/components/scenes/sales/quotations/quotations-table";
import React from "react";

const QuotationsPage = () => {
  return (
    <div className="font-archivo flex flex-col gap-6">
      <QuotationHeader />
      <QuotationsTable />
    </div>
  );
};

export default QuotationsPage;
