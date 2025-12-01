"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CalendarIcon,
  X,
  Plus,
  GripVertical,
  HelpCircle,
  Upload,
  Scan,
  Settings,
  ChevronDown,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CrossIcon, SidebarChevronDown } from "@/components/shared/svg";

export default function NewInvoiceForm() {
  const [items, setItems] = useState([
    {
      id: "1",
      description: "",
      optionalText: "",
      quantity: "0.00",
      unitPrice: "0.00",
      taxRate: "",
      discount: "0.00",
      discountType: "%",
      total: 0.0,
    },
  ]);

  const [contactPersons, setContactPersons] = useState([
    "Faiz Ahmed Jaal",
    "Aisha Islam Nishi",
    "Hridoy Chandra Das",
    "Ahsan Habib",
    "Shukanto Bhaacharjo",
  ]);
  const allContacts = [
    "Faiz Ahmed Jaal",
    "Aisha Islam Nishi",
    "Hridoy Chandra Das",
    "Ahsan Habib",
    "Shukanto Bhaacharjo",
  ];

  const [summaryDiscount, setSummaryDiscount] = useState("0.00");
  const [summaryDiscountType, setSummaryDiscountType] = useState("%");
  const [shippingCharges, setShippingCharges] = useState("0.00");
  const [shippingChargesType, setShippingChargesType] = useState("%");
  const [adjustment, setAdjustment] = useState("0.00");
  const [totalAmount, setTotalAmount] = useState("0.00");
  const [totalQuantity, setTotalQuantity] = useState("0.00");
  const [customers, setCustomers] = useState(["Customer 1", "Customer 2"]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());
  const [selectedPerson, setSelectedPerson] = useState("");

  const addCustomer = () => {
    if (inputValue && !customers.includes(inputValue)) {
      setCustomers([...customers, inputValue]);
      setSelectedCustomer(inputValue);
      setInputValue("");
    }
  };

  const addRow = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        description: "",
        optionalText: "",
        quantity: "0.00",
        unitPrice: "0.00",
        taxRate: "",
        discount: "0.00",
        discountType: "%",
        total: 0.0,
      },
    ]);
  };

  const removeRow = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const removeContactPerson = (name) => {
    setContactPersons(contactPersons.filter((person) => person !== name));
  };
  const addContactPerson = (name) => {
    if (!contactPersons.includes(name)) {
      setContactPersons([...contactPersons, name]);
    }
  };

  const calculateSubTotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateTotal = () => {
    const subTotal = calculateSubTotal();
    const discountAmount =
      summaryDiscountType === "%"
        ? (subTotal * parseFloat(summaryDiscount || "0")) / 100
        : parseFloat(summaryDiscount || "0");
    const shippingAmount =
      shippingChargesType === "%"
        ? (subTotal * parseFloat(shippingCharges || "0")) / 100
        : parseFloat(shippingCharges || "0");
    const adjustmentAmount = parseFloat(adjustment || "0");

    return subTotal - discountAmount + shippingAmount + adjustmentAmount;
  };

  return (
    <div className="pb-24">
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        {/* Customer Select */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <Label htmlFor="customer" className="text-sm font-medium">
              Select Customer <span className="text-red-500">*</span>
            </Label>
            <Select
              value={selectedCustomer}
              onValueChange={(value) => setSelectedCustomer(value)}
            >
              <SelectTrigger id="customer" className="mt-1.5">
                <SelectValue placeholder="Select or add customer" />
              </SelectTrigger>
              <SelectContent>
                <div className="p-2">
                  <input
                    type="text"
                    placeholder="Type to add new customer"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full border px-2 py-1 rounded mb-2"
                  />
                  <button
                    onClick={addCustomer}
                    className="w-full bg-blue-600 text-white py-1 rounded mb-2"
                  >
                    Add Customer
                  </button>
                </div>
                {customers.map((cust) => (
                  <SelectItem key={cust} value={cust}>
                    {cust}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Invoice Number & Currency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="invoice-number" className="text-sm font-medium">
              Invoice Number <span className="text-red-500">*</span>
            </Label>
            <div className="relative mt-1.5">
              <Input
                id="invoice-number"
                defaultValue="INV-2025-005"
                className="pr-8"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <span className="text-lg">⚙</span>
              </button>
            </div>
          </div>

          <div>
            <Label htmlFor="currency" className="text-sm font-medium">
              Currency
            </Label>
            <Input
              id="currency"
              defaultValue="$ BDT"
              className="mt-1.5"
              readOnly
            />
          </div>
        </div>

        {/* Dates & Payment Terms */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="invoice-date" className="text-sm font-medium">
              Invoice Date <span className="text-red-500">*</span>
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="invoice-date"
                  variant="outline"
                  className="mt-1.5 w-full justify-between"
                >
                  {date ? format(date, "dd MMM yyyy") : "Select date"}
                  <CalendarIcon className="h-4 w-4 text-gray-400" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div>
            <Label htmlFor="payment-terms" className="text-sm font-medium">
              Payment Terms
            </Label>
            <div className="relative mt-1.5">
              <Select defaultValue="due-on-receipt">
                <SelectTrigger id="payment-terms">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="due-on-receipt">Due on Receipt</SelectItem>
                  <SelectItem value="net-15">Net 15</SelectItem>
                  <SelectItem value="net-30">Net 30</SelectItem>
                  <SelectItem value="net-60">Net 60</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="due-date" className="text-sm font-medium">
              Due Date
            </Label>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="due-date"
                  variant="outline"
                  className="mt-1.5 w-full justify-between"
                >
                  {dueDate ? format(dueDate, "dd MMM yyyy") : "Select date"}
                  <CalendarIcon className="h-4 w-4 text-gray-400" />
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Subject */}
        <div>
          <div className="flex items-center gap-2">
            <Label htmlFor="subject" className="text-sm font-medium">
              Subject
            </Label>
            <span className="text-xs text-gray-400 uppercase">Optional</span>
          </div>
          <div className="relative mt-1.5">
            <Input
              id="subject"
              placeholder="Let your customer know what this invoice is for"
              className="pr-8"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <HelpCircle className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Items Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Item Table</h3>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700"
              >
                <Scan className="h-4 w-4 mr-1.5" />
                Scan Item
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Add Items in Bulk
              </Button>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 w-8"></th>
                    <th className="px-4 py-3 min-w-[300px]">Items/Services</th>
                    <th className="px-4 py-3 w-32">Quantity</th>
                    <th className="px-4 py-3 w-32">Unit Price</th>
                    <th className="px-4 py-3 w-40">Tax %</th>
                    <th className="px-4 py-3 w-40">Discount</th>
                    <th className="px-4 py-3 w-32 text-right">Total</th>
                    <th className="px-4 py-3 w-8"></th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {items.map((item, index) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <button className="text-gray-400 hover:text-gray-600 cursor-move">
                          <GripVertical className="h-4 w-4" />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="space-y-2">
                          <Select>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Type or click to select an item or service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="item1">Item 1</SelectItem>
                              <SelectItem value="item2">Item 2</SelectItem>
                            </SelectContent>
                          </Select>
                          <Textarea
                            placeholder="Optional text for clarity"
                            className="min-h-[60px] text-sm resize-none"
                            value={item.optionalText}
                            onChange={(e) => {
                              const newItems = [...items];
                              newItems[index].optionalText = e.target.value;
                              setItems(newItems);
                            }}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          type="text"
                          value={item.quantity}
                          onChange={(e) => {
                            const newItems = [...items];
                            newItems[index].quantity = e.target.value;
                            setItems(newItems);
                          }}
                          className="text-right"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          type="text"
                          value={item.unitPrice}
                          onChange={(e) => {
                            const newItems = [...items];
                            newItems[index].unitPrice = e.target.value;
                            setItems(newItems);
                          }}
                          className="text-right"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Select
                          value={item.taxRate}
                          onValueChange={(value) => {
                            const newItems = [...items];
                            newItems[index].taxRate = value;
                            setItems(newItems);
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a tax" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0">0%</SelectItem>
                            <SelectItem value="5">5%</SelectItem>
                            <SelectItem value="10">10%</SelectItem>
                            <SelectItem value="15">15%</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Input
                            type="text"
                            value={item.discount}
                            onChange={(e) => {
                              const newItems = [...items];
                              newItems[index].discount = e.target.value;
                              setItems(newItems);
                            }}
                            className="text-right"
                          />
                          <Select
                            value={item.discountType}
                            onValueChange={(value) => {
                              const newItems = [...items];
                              newItems[index].discountType = value;
                              setItems(newItems);
                            }}
                          >
                            <SelectTrigger className="w-16">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="%">%</SelectItem>
                              <SelectItem value="fixed">$</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-right font-medium">
                          {item.total.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => removeRow(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            <span className="text-lg leading-none">⋮</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t bg-white px-4 py-3 flex items-center gap-3">
              <Button onClick={addRow} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1.5" />
                Add Row
              </Button>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1.5" />
                Add Section Title
              </Button>
            </div>
          </div>
        </div>

        {/* Attachments, Contact Persons, Sales Person */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            {/* Attach Files */}
            <div>
              <Label className="text-sm font-medium mb-3 block">
                Attach File(s) to Invoice
              </Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                    <Upload className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="text-sm">
                    <button className="text-blue-600 hover:underline font-medium">
                      Click to Upload
                    </button>
                    <span className="text-gray-500"> or Drag & Drop</span>
                  </div>
                  <p className="text-xs text-gray-400">
                    You can upload a maximum of 3 files, 5MB each
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Persons */}
            <div>
              <Label className="text-sm font-medium mb-1.5 block text-gray-700">
                Contact Persons
              </Label>

              <div className="border border-gray-300 rounded-lg p-2 min-h-10 transition duration-150 ease-in-out hover:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 relative">
                <div className="flex flex-wrap gap-1.5 items-center">
                  {contactPersons.length > 0 ? (
                    contactPersons.map((person) => (
                      <div
                        key={person}
                        className="flex items-center bg-blue-50 text-blue-800 border border-blue-200 pl-3 pr-1 py-0.5 rounded-full text-sm font-medium transition duration-150"
                      >
                        <span className="truncate max-w-[150px]">{person}</span>
                        <Button
                          onClick={() => removeContactPerson(person)}
                          className="ml-1 rounded-full p-0.5 text-blue-600 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          aria-label={`Remove ${person}`}
                        >
                          <CrossIcon />
                        </Button>
                      </div>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm py-1.5 ml-1">
                      Select one or more contacts...
                    </span>
                  )}
                </div>

                <Button
                  onClick={() =>
                    document.getElementById("hiddenContactSelect")?.click()
                  }
                  className="absolute right-1 top-1 p-1 bg-neutral-100 text-gray-500 hover:text-blue-600 rounded-md transition duration-150"
                  aria-label="Open contact selection"
                >
                  <SidebarChevronDown className="w-4 h-4" />
                </Button>

                <Select
                  value={selectedPerson}
                  onValueChange={(value) => {
                    if (!contactPersons.includes(value)) {
                      addContactPerson(value);
                    }
                    setSelectedPerson("");
                  }}
                >
                  <SelectTrigger
                    id="hiddenContactSelect"
                    className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
                    aria-hidden="true"
                  >
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent
                    sideOffset={8}
                    className="bg-white shadow-lg rounded-lg border border-gray-200"
                  >
                    {allContacts
                      .filter((p) => !contactPersons.includes(p))
                      .map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Sales Person */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Label className="text-sm font-medium">Sales Person</Label>
                <span className="text-xs text-gray-400 uppercase">
                  Optional
                </span>
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select or add Salesperson" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="person1">Sales Person 1</SelectItem>
                  <SelectItem value="person2">Sales Person 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Summary
              </h3>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Sub Total</span>
                <span className="text-sm font-semibold">
                  {calculateSubTotal().toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Discount</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={summaryDiscount}
                    onChange={(e) => setSummaryDiscount(e.target.value)}
                    className="w-24 h-8 text-right text-sm"
                  />
                  <Select
                    value={summaryDiscountType}
                    onValueChange={(value) => setSummaryDiscountType(value)}
                  >
                    <SelectTrigger className="w-16 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="%">%</SelectItem>
                      <SelectItem value="fixed">$</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm font-semibold w-16 text-right">
                    0.00
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Shipping Charges</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={shippingCharges}
                    onChange={(e) => setShippingCharges(e.target.value)}
                    className="w-24 h-8 text-right text-sm"
                  />
                  <Select
                    value={shippingChargesType}
                    onValueChange={(value) => setShippingChargesType(value)}
                  >
                    <SelectTrigger className="w-16 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="%">%</SelectItem>
                      <SelectItem value="fixed">$</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm font-semibold w-16 text-right">
                    0.00
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    placeholder="Adjustment"
                    className="w-32 h-8 text-sm"
                  />
                  <button className="text-gray-400 hover:text-gray-600">
                    <HelpCircle className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={adjustment}
                    onChange={(e) => setAdjustment(e.target.value)}
                    className="w-24 h-8 text-right text-sm"
                  />
                  <span className="text-sm font-semibold w-16 text-right">
                    0.00
                  </span>
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <div className="bg-blue-50 rounded-lg p-4 flex justify-between items-center">
                  <span className="text-base font-semibold text-gray-900">
                    Total (BDT)
                  </span>
                  <span className="text-xl font-bold text-gray-900">
                    {calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Notes, Terms, Payment Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Customer Notes
            </Label>
            <Textarea
              placeholder="Thanks for your business"
              className="min-h-[100px] resize-none"
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Terms & Conditions
            </Label>
            <Textarea
              placeholder="Enter the terms and conditions of your business"
              className="min-h-[100px] resize-none"
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Payment Instructions
            </Label>
            <Textarea
              placeholder="Describe how customers can pay you"
              className="min-h-[100px] resize-none"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6">
              Save Invoice
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-3 rounded-r-md rounded-l-none border-l border-purple-700">
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Save as New</DropdownMenuItem>
                <DropdownMenuItem>Save as Template</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" className="text-gray-700">
              <span className="mr-1.5">📄</span>Save as Draft
            </Button>
            <Button variant="outline" className="text-gray-700">
              Preview
            </Button>
            <Button
              variant="outline"
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <X className="h-4 w-4 mr-1.5" /> Cancel
            </Button>
          </div>

          <div className="flex items-center gap-6">
            <Button variant="outline" className="text-gray-700 gap-2">
              <Settings className="h-4 w-4" /> Customization
            </Button>

            <div className="text-right border-l border-gray-200 pl-6">
              <div className="text-sm font-medium text-gray-600">
                Total Amount:{" "}
                <span className="text-gray-900 font-semibold">
                  {calculateTotal().toFixed(2)}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Total Quantity:{" "}
                <span className="text-gray-900">
                  {items
                    .reduce(
                      (sum, item) => sum + parseFloat(item.quantity || 0),
                      0
                    )
                    .toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
