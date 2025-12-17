import CreditNotesHeader from "@/components/scenes/sales/credit-notes/credit-notes-header";
import CreditNotesTable from "@/components/scenes/sales/credit-notes/credit-notes-table";
import React from "react";

const CreditNotesPage = () => {
  return (
    <div className="font-archivo flex flex-col gap-6">
      <CreditNotesHeader />
      <CreditNotesTable />
    </div>
  );
};

export default CreditNotesPage;
