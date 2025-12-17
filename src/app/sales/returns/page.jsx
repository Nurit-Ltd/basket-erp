import ReturnsHeader from "@/components/scenes/sales/returns/returns-header";
import ReturnsTable from "@/components/scenes/sales/returns/returns-table";
import React from "react";

const ReturnsPage = () => {
  return (
    <div className="font-archivo flex flex-col gap-6">
      <ReturnsHeader />
      <ReturnsTable />
    </div>
  );
};

export default ReturnsPage;
