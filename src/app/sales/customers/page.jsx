import CustomerStats from "@/components/scenes/sales/customers/customerStats";
import CustomersTableSection from "@/components/scenes/sales/customers/customersTableSection";
import CustomersTableView from "@/components/scenes/sales/customers/customersTableView";

const CustomersPage = () => {
  return (
    <div>
      {/* Page Title */}

      <div className="font-archivo bg-linear-to-b from-neutral-100 to-white px-6 pt-6">
        <h3 className="text-xs leading-none font-semibold text-neutral-500">
          Sales
        </h3>
        <h2 className="text-neutral-1100 mt-2 text-2xl leading-none font-semibold">
          Customers
        </h2>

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
