import CustomerStats from "@/components/scenes/sales/customers/customerStats";
import CustomersTableSection from "@/components/scenes/sales/customers/customersTableSection";
import CustomersTableView from "@/components/scenes/sales/customers/customersTableView";

const CustomersPage = () => {
  return (
    <div>
      {/* Page Title */}

      <div className="pt-6 px-5 bg-linear-to-b from-neutral-100 to-white font-archivo">
        <h3 className="text-neutral-500 text-xs font-semibold">Sales</h3>
        <h2 className="text-2xl font-semibold text-neutral-1100">Customers</h2>

        {/* Table View Options */}

        <CustomersTableView className="mt-8" />
      </div>
      <CustomerStats />

      {/* Customers Table Section */}

      <CustomersTableSection />
    </div>
  );
};

export default CustomersPage;
