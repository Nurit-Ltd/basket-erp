import React from "react";

const QuotationHeader = () => {
  return (
    <div className="bg-white pt-6 pb-8">
      {/* Page Title */}
      <div className="px-6">
        <h3 className="text-xs leading-none font-semibold text-neutral-500">
          Sales
        </h3>
        <h2 className="text-neutral-1100 mt-2 text-2xl leading-none font-semibold">
          Quotations
        </h2>
      </div>
    </div>
  );
};

export default QuotationHeader;
