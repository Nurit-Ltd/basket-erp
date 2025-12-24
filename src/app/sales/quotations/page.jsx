import QuotationHeader from "@/components/scenes/sales/quotations/quotations-header";
import QuotationsTable from "@/components/scenes/sales/quotations/quotations-table";
import React from "react";

const QuotationsPage = () => {
  return (
    <div className="font-archivo flex flex-col">
      <QuotationHeader />
      <QuotationsTable />
    </div>
  );
};

export default QuotationsPage;
