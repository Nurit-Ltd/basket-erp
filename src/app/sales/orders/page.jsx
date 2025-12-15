import OrdersHeader from "@/components/scenes/sales/orders/orders-header";
import OrdersTable from "@/components/scenes/sales/orders/orders-table";
import React from "react";

const OrdersPage = () => {
  return (
    <div className="font-archivo flex flex-col gap-6">
      <OrdersHeader />
      <OrdersTable />
    </div>
  );
};

export default OrdersPage;
