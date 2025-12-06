import {
  SidebarHome,
  SidebarInventory,
  SidebarSales,
  SidebarPurchase,
  SidebarFinance,
  SidebarUserManagement,
  SidebarCRM,
  SidebarReports,
} from "@/components/shared/svg";

import {
  LayoutGrid,
  Bell,
  HelpCircle,
  BarChart3,
  FileText,
  ShoppingCart,
  Receipt,
  Package,
  Truck,
  CreditCard,
  RotateCcw,
  FileCheck,
  RefreshCw,
  Users,
  UserPlus,
  TrendingUp,
  Settings,
  Store,
  Building2,
  DollarSign,
  Landmark,
  BookOpen,
  PieChart,
  Lock,
  Briefcase,
  Calendar,
  TrendingDown,
  Plug,
  Folder,
} from "lucide-react";

// New navigation structure following the pattern
export const navigation = [
  {
    name: "Dashboard",
    icon: SidebarHome,
    href: "/",
    hasDropdown: true,
    children: [
      { name: "Dashboard", icon: LayoutGrid, href: "/" },
      { name: "Updates", icon: Bell, href: "/updates" },
      { name: "Get Basket Support", icon: HelpCircle, href: "/support" },
    ],
  },
  {
    name: "Inventory",
    icon: SidebarInventory,
    href: "/inventory",
    hasDropdown: true,
    children: [
      { name: "Overview", icon: BarChart3, href: "/inventory/overview" },
      { name: "Products", icon: Package, href: "/inventory/products" },
      { name: "Stock Levels", icon: Store, href: "/inventory/stock" },
      { name: "Categories", icon: Folder, href: "/inventory/categories" },
    ],
  },
  {
    name: "Sales",
    icon: SidebarSales,
    href: "/sales",
    hasDropdown: true,
    children: [
      { name: "Overview", icon: BarChart3, href: "" },
      { name: "Customers", icon: ShoppingCart, href: "/sales/customers" },
      { name: "Quotations", icon: FileText, href: "/sales/quotations" },
      { name: "Orders", icon: CreditCard, href: "/sales/orders" },
      { name: "Invoices", icon: Receipt, href: "/sales/invoices" },
     
      { name: "Payments", icon: DollarSign, href: "/sales/payments" },
      { name: "Returns", icon: RotateCcw, href: "/sales/returns" },
      { name: "Credit Notes", icon: FileCheck, href: "/sales/credit-notes" },
      
     
      
     
     
      { name: "Reports", icon: TrendingUp, href: "/sales/reports" },
      { name: "Configuration", icon: Settings, href: "/sales/configuration"},
    ],
  },
  {
    name: "Purchase",
    icon: SidebarPurchase,
    href: "/purchase",
    hasDropdown: true,
    children: [
      { name: "Overview", icon: BarChart3, href: "/purchase/overview" },
      { name: "Purchase Orders", icon: ShoppingCart, href: "/purchase/orders" },
      { name: "Suppliers", icon: Building2, href: "/purchase/suppliers" },
      { name: "Receipts", icon: Receipt, href: "/purchase/receipts" },
      { name: "Bills", icon: FileText, href: "/purchase/bills" },
      { name: "Payments", icon: CreditCard, href: "/purchase/payments" },
      { name: "Reports", icon: PieChart, href: "/purchase/reports" },
    ],
  },
  {
    name: "Finance",
    icon: SidebarFinance,
    href: "/finance",
    hasDropdown: true,
    children: [
      { name: "Overview - ACC", icon: BarChart3, href: "/finance/overview" },
      {
        name: "Sales",
        icon: TrendingUp,
        href: "/finance/sales",
        hasDropdown: true,
        children: [
          { name: "Invoices", icon: Receipt, href: "/finance/sales/invoices" },
          { name: "Customer Payments", icon: CreditCard, href: "/finance/sales/payments" },
          { name: "Customer List", icon: Users, href: "/finance/sales/customers" },
          { name: "Recurring Invoices", icon: RefreshCw, href: "/finance/sales/recurring", locked: true },
          { name: "Customer Deposits", icon: DollarSign, href: "/finance/sales/deposits", locked: true },
          { name: "Credit Notes & Refunds", icon: FileCheck, href: "/finance/sales/credit-notes", locked: true },
        ],
      },
      {
        name: "Purchases",
        icon: ShoppingCart,
        href: "/finance/purchases",
        hasDropdown: true,
        children: [],
      },
      {
        name: "Expenses",
        icon: TrendingDown,
        href: "/finance/expenses",
        hasDropdown: true,
        children: [],
      },
      {
        name: "Core Accounting",
        icon: BookOpen,
        href: "/finance/accounting",
        hasDropdown: true,
        children: [],
      },
      {
        name: "Banking & Cash",
        icon: Landmark,
        href: "/finance/banking",
        hasDropdown: true,
        children: [],
      },
      {
        name: "Reports",
        icon: PieChart,
        href: "/finance/reports",
        hasDropdown: true,
        children: [],
      },
      {
        name: "Settings - ACC",
        icon: Settings,
        href: "/finance/settings",
        hasDropdown: true,
        children: [],
      },
      { name: "Taxes", icon: Receipt, href: "/finance/taxes", locked: true },
      { name: "Assets Management", icon: Briefcase, href: "/finance/assets", locked: true },
      { name: "Payroll & People", icon: Users, href: "/finance/payroll", locked: true },
      { name: "Projects & Jobs", icon: Briefcase, href: "/finance/projects", locked: true },
      { name: "Budgeting & Forecasting", icon: TrendingUp, href: "/finance/budgeting", locked: true },
      { name: "Integrations", icon: Plug, href: "/finance/integrations", locked: true },
    ],
  },
  {
    name: "User Management",
    icon: SidebarUserManagement,
    href: "/user-management",
    hasDropdown: true,
    children: [
      { name: "Users", icon: Users, href: "/user-management/users" },
      { name: "Roles & Permissions", icon: Lock, href: "/user-management/roles" },
      { name: "Team Members", icon: UserPlus, href: "/user-management/team" },
    ],
  },
  {
    name: "CRM",
    icon: SidebarCRM,
    href: "/crm",
    hasDropdown: true,
    children: [
      { name: "Overview", icon: BarChart3, href: "/crm/overview" },
      { name: "Leads", icon: Users, href: "/crm/leads" },
      { name: "Contacts", icon: Users, href: "/crm/contacts" },
      { name: "Opportunities", icon: TrendingUp, href: "/crm/opportunities" },
      { name: "Activities", icon: Calendar, href: "/crm/activities" },
      { name: "Reports", icon: PieChart, href: "/crm/reports" },
    ],
  },
  {
    name: "Reports",
    icon: SidebarReports,
    href: "/reports",
    hasDropdown: true,
    children: [
      { name: "Analytics", icon: BarChart3, href: "/reports/analytics" },
      { name: "Sales Reports", icon: TrendingUp, href: "/reports/sales" },
      { name: "Financial Reports", icon: DollarSign, href: "/reports/financial" },
      { name: "Inventory Reports", icon: Package, href: "/reports/inventory" },
    ],
  },
];

// Keep old exports for backward compatibility
export const modules = [
  { id: "Home", icon: SidebarHome },
  { id: "Inventory", icon: SidebarInventory },
  { id: "Sales", icon: SidebarSales },
  { id: "Purchase", icon: SidebarPurchase },
  { id: "Finance", icon: SidebarFinance },
  { id: "User Management", icon: SidebarUserManagement },
  { id: "CRM", icon: SidebarCRM },
  { id: "Reports", icon: SidebarReports },
];

export const moduleTitles = {
  Home: "Home",
  Inventory: "Inventory",
  Sales: "Sales",
  Purchase: "Purchase",
  Finance: "Finance",
  "User Management": "User Management",
  CRM: "CRM",
  Reports: "Reports",
};

export const moduleDescriptions = {
  Home: "View key insights and manage your ERP from one place.",
  Inventory: "Manage your inventory and stock levels.",
  Sales: "Track sales, manage customers, and boost your revenue.",
  Purchase: "Handle purchase orders and suppliers.",
  Finance: "Manage your finances easily with clear accounting tools.",
  "User Management": "Manage users and permissions.",
  CRM: "Customer relationship management.",
  Reports: "View reports and analytics.",
};

export const moduleMenus = {
  Home: [
    { id: "Dashboard", name: "Dashboard", type: "menu" },
    { id: "Updates", name: "Updates", type: "menu" },
    { id: "Get Basket Support", name: "Get Basket Support", type: "menu" },
  ],
  Sales: [
    { id: "Overview", name: "Overview", type: "menu" },
    { type: "divider" },
    { id: "Customers", name: "Customers", type: "menu" },
    { id: "Quotations", name: "Quotations", type: "menu" },
    { id: "Orders", name: "Orders", type: "menu" },
    { id: "Invoices", name: "Invoices", type: "menu" },
   
    { id: "Payments", name: "Payments", type: "menu" },
    { type: "divider" },
    { id: "Returns", name: "Returns", type: "menu" },
    { id: "Credit Notes", name: "Credit Notes", type: "menu" },
   
   
   
    
    
   
   
    { type: "divider" },
    { id: "Reports", name: "Reports", type: "menu" },
    { id: "Configuration", name: "Configuration", type: "menu" },
  ],
  Finance: [
    { id: "Overview", name: "Overview - ACC", type: "menu" },
    {
      id: "Sales",
      name: "Sales",
      type: "parent",
      children: [
        { id: "Invoices", name: "Invoices", type: "submenu" },
        { id: "Customer Payments", name: "Customer Payments", type: "submenu" },
        { id: "Customer List", name: "Customer List", type: "submenu" },
        { id: "Recurring Invoices", name: "Recurring Invoices", type: "submenu", locked: true },
        { id: "Customer Deposits", name: "Customer Deposits", type: "submenu", locked: true },
        { id: "Credit Notes & Refunds", name: "Credit Notes & Refunds", type: "submenu", locked: true },
      ],
    },
    { id: "Purchases", name: "Purchases", type: "parent", children: [] },
    { id: "Expenses", name: "Expenses", type: "parent", children: [] },
    { id: "Core Accounting", name: "Core Accounting", type: "parent", children: [] },
    { id: "Banking & Cash", name: "Banking & Cash", type: "parent", children: [] },
    { id: "Reports", name: "Reports", type: "parent", children: [] },
    { id: "Settings", name: "Settings - ACC", type: "parent", children: [] },
    { id: "Taxes", name: "Taxes", type: "menu", locked: true },
    { id: "Assets Management", name: "Assets Management", type: "menu", locked: true },
    { id: "Payroll & People", name: "Payroll & People", type: "menu", locked: true },
    { id: "Projects & Jobs", name: "Projects & Jobs", type: "menu", locked: true },
    { id: "Budgeting & Forecasting", name: "Budgeting & Forecasting", type: "menu", locked: true },
    { id: "Integrations", name: "Integrations", type: "menu", locked: true },
  ],
};


export const getMenuHref = (module, menuId) => {
  const hrefMap = {
    Home: {
      "Dashboard": "/",
      "Updates": "/updates",
      "Get Basket Support": "/support",
    },
    Sales: {
      "Overview": "/sales/overview",
      "Quotations": "/sales/quotations",
      "Sales Order": "/sales/orders",
      "Invoices": "/sales/invoices",
      "POS": "/sales/pos",
      "Shipping": "/sales/shipping",
      "Payments": "/sales/payments",
      "Sales Return": "/sales/returns",
      "Credit Notes": "/sales/credit-notes",
      "Subscriptions": "/sales/subscriptions",
      "Rentals": "/sales/rentals",
      "Products & Services": "/sales/products",
      "Customers": "/sales/customers",
      "Sales Team": "/sales/team",
      "Reports": "/sales/reports",
      "Configuration": "/sales/configuration",
    },
    Finance: {
      "Overview": "/finance/overview",
      "Sales": "/finance/sales",
      "Purchases": "/finance/purchases",
      "Expenses": "/finance/expenses",
      "Core Accounting": "/finance/accounting",
      "Banking & Cash": "/finance/banking",
      "Reports": "/finance/reports",
      "Settings": "/finance/settings",
      "Taxes": "/finance/taxes",
      "Assets Management": "/finance/assets",
      "Payroll & People": "/finance/payroll",
      "Projects & Jobs": "/finance/projects",
      "Budgeting & Forecasting": "/finance/budgeting",
      "Integrations": "/finance/integrations",
      
      "Invoices": "/finance/sales/invoices",
      "Customer Payments": "/finance/sales/payments",
      "Customer List": "/finance/sales/customers",
      "Recurring Invoices": "/finance/sales/recurring",
      "Customer Deposits": "/finance/sales/deposits",
      "Credit Notes & Refunds": "/finance/sales/credit-notes",
    },
    Inventory: {
      "Overview": "/inventory/overview",
      "Products": "/inventory/products",
      "Stock Levels": "/inventory/stock",
      "Categories": "/inventory/categories",
    },
    Purchase: {
      "Overview": "/purchase/overview",
      "Purchase Orders": "/purchase/orders",
      "Suppliers": "/purchase/suppliers",
      "Receipts": "/purchase/receipts",
      "Bills": "/purchase/bills",
      "Payments": "/purchase/payments",
      "Reports": "/purchase/reports",
    },
    "User Management": {
      "Users": "/user-management/users",
      "Roles & Permissions": "/user-management/roles",
      "Team Members": "/user-management/team",
    },
    CRM: {
      "Overview": "/crm/overview",
      "Leads": "/crm/leads",
      "Contacts": "/crm/contacts",
      "Opportunities": "/crm/opportunities",
      "Activities": "/crm/activities",
      "Reports": "/crm/reports",
    },
    Reports: {
      "Analytics": "/reports/analytics",
      "Sales Reports": "/reports/sales",
      "Financial Reports": "/reports/financial",
      "Inventory Reports": "/reports/inventory",
    },
  };

  return hrefMap[module]?.[menuId] || "#";
};


export const dropdownItems = [
  { icon: Users, label: "My Profile", href: "/settings/profile" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: HelpCircle, label: "Help & Support", href: "/support" },
];
