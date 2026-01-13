import { customersData } from "./customers.data";

// Helper function to find customer by ID
const findCustomerById = (id) => {
  return customersData.find((c) => c.Id === id);
};

export const quotationsData = [
  {
    id: "QUO-10001",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "Website",
    date: "2025-01-28",
    validUntil: "2025-02-27",
    statuses: ["Declined"],
    amount: 24645,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 45",
                "sku": "MNT-5646",
                "quantity": 1,
                "unitPrice": 5416,
                "taxRate": 0,
                "discount": 0,
                "total": 5416
          },
          {
                "itemName": "Hardware 100",
                "sku": "HW-2067",
                "quantity": 1,
                "unitPrice": 19229,
                "taxRate": 0,
                "discount": 0,
                "total": 19229
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10002",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "POS",
    date: "2025-08-07",
    validUntil: "2025-09-06",
    statuses: ["Expired"],
    amount: 84672,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 68",
                "sku": "CNS-1326",
                "quantity": 2,
                "unitPrice": 11822,
                "taxRate": 0,
                "discount": 0,
                "total": 23644
          },
          {
                "itemName": "Maintenance 50",
                "sku": "MNT-3847",
                "quantity": 3,
                "unitPrice": 5738,
                "taxRate": 0,
                "discount": 0,
                "total": 17214
          },
          {
                "itemName": "Hardware 93",
                "sku": "HW-7330",
                "quantity": 1,
                "unitPrice": 43814,
                "taxRate": 0,
                "discount": 0,
                "total": 43814
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10003",
    customerId: "CST-00006",
    customer: "Liam Gonzalez",
    platform: "System",
    date: "2025-10-02",
    validUntil: "2025-11-01",
    statuses: ["Accepted"],
    amount: 13035,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Liam Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 67",
                "sku": "MNT-1026",
                "quantity": 5,
                "unitPrice": 2607,
                "taxRate": 0,
                "discount": 0,
                "total": 13035
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10004",
    customerId: "CST-00037",
    customer: "Lucas Garcia",
    platform: "wooCommerce",
    date: "2025-10-24",
    validUntil: "2025-11-23",
    statuses: ["Accepted"],
    amount: 134424,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Lucas Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 73",
                "sku": "SKU-3562",
                "quantity": 4,
                "unitPrice": 9891,
                "taxRate": 0,
                "discount": 0,
                "total": 39564
          },
          {
                "itemName": "Hardware 59",
                "sku": "HW-9063",
                "quantity": 2,
                "unitPrice": 31740,
                "taxRate": 0,
                "discount": 0,
                "total": 63480
          },
          {
                "itemName": "Consultation 66",
                "sku": "CNS-8951",
                "quantity": 3,
                "unitPrice": 10460,
                "taxRate": 0,
                "discount": 0,
                "total": 31380
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10005",
    customerId: "CST-00011",
    customer: "Benjamin Smith",
    platform: "System",
    date: "2025-03-23",
    validUntil: "2025-04-22",
    statuses: ["Accepted","Invoiced"],
    amount: 133239,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Benjamin Smith",
    invoice: "INV1767677528514723",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 48",
                "sku": "HW-2844",
                "quantity": 5,
                "unitPrice": 22167,
                "taxRate": 0,
                "discount": 0,
                "total": 110835
          },
          {
                "itemName": "Consultation 8",
                "sku": "CNS-6306",
                "quantity": 4,
                "unitPrice": 5601,
                "taxRate": 0,
                "discount": 0,
                "total": 22404
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10006",
    customerId: "CST-00026",
    customer: "Theodore Williams",
    platform: "Website",
    date: "2025-07-23",
    validUntil: "2025-08-22",
    statuses: ["Expired"],
    amount: 146535,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Theodore Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 95",
                "sku": "HW-4442",
                "quantity": 5,
                "unitPrice": 29307,
                "taxRate": 0,
                "discount": 0,
                "total": 146535
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10007",
    customerId: "CST-00025",
    customer: "Mia Garcia",
    platform: "POS",
    date: "2025-03-03",
    validUntil: "2025-04-02",
    statuses: ["Accepted","Invoiced"],
    amount: 48077,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Mia Garcia",
    invoice: "INV1767677528514591",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 54",
                "sku": "MNT-3998",
                "quantity": 2,
                "unitPrice": 6903,
                "taxRate": 0,
                "discount": 0,
                "total": 13806
          },
          {
                "itemName": "Maintenance 17",
                "sku": "MNT-5302",
                "quantity": 1,
                "unitPrice": 5429,
                "taxRate": 0,
                "discount": 0,
                "total": 5429
          },
          {
                "itemName": "Consultation 38",
                "sku": "CNS-1233",
                "quantity": 2,
                "unitPrice": 14421,
                "taxRate": 0,
                "discount": 0,
                "total": 28842
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10008",
    customerId: "CST-00006",
    customer: "Liam Gonzalez",
    platform: "wooCommerce",
    date: "2025-01-14",
    validUntil: "2025-02-13",
    statuses: ["Accepted"],
    amount: 55011,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Liam Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 77",
                "sku": "MNT-6426",
                "quantity": 4,
                "unitPrice": 2482,
                "taxRate": 0,
                "discount": 0,
                "total": 9928
          },
          {
                "itemName": "Hardware 80",
                "sku": "HW-8910",
                "quantity": 1,
                "unitPrice": 45083,
                "taxRate": 0,
                "discount": 0,
                "total": 45083
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10009",
    customerId: "CST-00009",
    customer: "Benjamin Moore",
    platform: "wooCommerce",
    date: "2026-01-01",
    validUntil: "2026-01-31",
    statuses: ["Declined"],
    amount: 44555,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Benjamin Moore",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 82",
                "sku": "CNS-6074",
                "quantity": 5,
                "unitPrice": 5402,
                "taxRate": 0,
                "discount": 0,
                "total": 27010
          },
          {
                "itemName": "Service/Product 51",
                "sku": "SKU-7059",
                "quantity": 5,
                "unitPrice": 3509,
                "taxRate": 0,
                "discount": 0,
                "total": 17545
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10010",
    customerId: "CST-00018",
    customer: "Ava Miller",
    platform: "wooCommerce",
    date: "2025-10-23",
    validUntil: "2025-11-22",
    statuses: ["Accepted","Invoiced"],
    amount: 53089,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Ava Miller",
    invoice: "INV1767677528514117",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 34",
                "sku": "MNT-5339",
                "quantity": 4,
                "unitPrice": 3475,
                "taxRate": 0,
                "discount": 0,
                "total": 13900
          },
          {
                "itemName": "Consultation 92",
                "sku": "CNS-7897",
                "quantity": 3,
                "unitPrice": 13063,
                "taxRate": 0,
                "discount": 0,
                "total": 39189
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10011",
    customerId: "CST-00021",
    customer: "Noah Brown",
    platform: "System",
    date: "2025-02-16",
    validUntil: "2025-03-18",
    statuses: ["Expired"],
    amount: 118482,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Noah Brown",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 1",
                "sku": "MNT-6529",
                "quantity": 5,
                "unitPrice": 2634,
                "taxRate": 0,
                "discount": 0,
                "total": 13170
          },
          {
                "itemName": "Hardware 21",
                "sku": "HW-7161",
                "quantity": 2,
                "unitPrice": 34170,
                "taxRate": 0,
                "discount": 0,
                "total": 68340
          },
          {
                "itemName": "Hardware 21",
                "sku": "HW-5330",
                "quantity": 3,
                "unitPrice": 12324,
                "taxRate": 0,
                "discount": 0,
                "total": 36972
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10012",
    customerId: "CST-00030",
    customer: "Elijah Jackson",
    platform: "POS",
    date: "2025-10-16",
    validUntil: "2025-11-15",
    statuses: ["Declined"],
    amount: 191187,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Elijah Jackson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 79",
                "sku": "CNS-5162",
                "quantity": 4,
                "unitPrice": 12738,
                "taxRate": 0,
                "discount": 0,
                "total": 50952
          },
          {
                "itemName": "Hardware 63",
                "sku": "HW-7452",
                "quantity": 5,
                "unitPrice": 28047,
                "taxRate": 0,
                "discount": 0,
                "total": 140235
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10013",
    customerId: "CST-00039",
    customer: "Henry Johnson",
    platform: "wooCommerce",
    date: "2025-03-24",
    validUntil: "2025-04-23",
    statuses: ["Pending"],
    amount: 152705,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Henry Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 88",
                "sku": "HW-9967",
                "quantity": 5,
                "unitPrice": 30541,
                "taxRate": 0,
                "discount": 0,
                "total": 152705
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10014",
    customerId: "CST-00003",
    customer: "Olivia Williams",
    platform: "POS",
    date: "2025-08-13",
    validUntil: "2025-09-12",
    statuses: ["Pending"],
    amount: 266804,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Olivia Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 98",
                "sku": "SKU-7276",
                "quantity": 3,
                "unitPrice": 15368,
                "taxRate": 0,
                "discount": 0,
                "total": 46104
          },
          {
                "itemName": "Hardware 78",
                "sku": "HW-3392",
                "quantity": 5,
                "unitPrice": 44140,
                "taxRate": 0,
                "discount": 0,
                "total": 220700
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10015",
    customerId: "CST-00036",
    customer: "Lucas Wilson",
    platform: "Website",
    date: "2025-11-07",
    validUntil: "2025-12-07",
    statuses: ["Declined"],
    amount: 9924,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Lucas Wilson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 95",
                "sku": "MNT-7606",
                "quantity": 1,
                "unitPrice": 6930,
                "taxRate": 0,
                "discount": 0,
                "total": 6930
          },
          {
                "itemName": "Maintenance 96",
                "sku": "MNT-1922",
                "quantity": 1,
                "unitPrice": 2994,
                "taxRate": 0,
                "discount": 0,
                "total": 2994
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10016",
    customerId: "CST-00023",
    customer: "Ava Williams",
    platform: "System",
    date: "2025-09-16",
    validUntil: "2025-10-16",
    statuses: ["Accepted","Invoiced"],
    amount: 59951,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Ava Williams",
    invoice: "INV1767677528514690",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 26",
                "sku": "MNT-6926",
                "quantity": 5,
                "unitPrice": 2643,
                "taxRate": 0,
                "discount": 0,
                "total": 13215
          },
          {
                "itemName": "Hardware 39",
                "sku": "HW-1640",
                "quantity": 1,
                "unitPrice": 46736,
                "taxRate": 0,
                "discount": 0,
                "total": 46736
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10017",
    customerId: "CST-00011",
    customer: "Benjamin Smith",
    platform: "Website",
    date: "2025-02-27",
    validUntil: "2025-03-29",
    statuses: ["Accepted"],
    amount: 225746,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Benjamin Smith",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 62",
                "sku": "CNS-5766",
                "quantity": 2,
                "unitPrice": 14343,
                "taxRate": 0,
                "discount": 0,
                "total": 28686
          },
          {
                "itemName": "Hardware 89",
                "sku": "HW-2161",
                "quantity": 5,
                "unitPrice": 39412,
                "taxRate": 0,
                "discount": 0,
                "total": 197060
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10018",
    customerId: "CST-00014",
    customer: "Oliver Anderson",
    platform: "Website",
    date: "2025-04-20",
    validUntil: "2025-05-20",
    statuses: ["Declined"],
    amount: 17410,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Oliver Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 8",
                "sku": "MNT-4581",
                "quantity": 2,
                "unitPrice": 2143,
                "taxRate": 0,
                "discount": 0,
                "total": 4286
          },
          {
                "itemName": "Consultation 77",
                "sku": "CNS-1118",
                "quantity": 1,
                "unitPrice": 13124,
                "taxRate": 0,
                "discount": 0,
                "total": 13124
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10019",
    customerId: "CST-00006",
    customer: "Liam Gonzalez",
    platform: "POS",
    date: "2025-12-18",
    validUntil: "2026-01-17",
    statuses: ["Pending"],
    amount: 123920,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Liam Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 38",
                "sku": "CNS-1090",
                "quantity": 2,
                "unitPrice": 6274,
                "taxRate": 0,
                "discount": 0,
                "total": 12548
          },
          {
                "itemName": "Hardware 69",
                "sku": "HW-7816",
                "quantity": 3,
                "unitPrice": 37124,
                "taxRate": 0,
                "discount": 0,
                "total": 111372
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10020",
    customerId: "CST-00028",
    customer: "Amelia Johnson",
    platform: "POS",
    date: "2025-10-31",
    validUntil: "2025-11-30",
    statuses: ["Pending"],
    amount: 40588,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Amelia Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 59",
                "sku": "CNS-8078",
                "quantity": 4,
                "unitPrice": 10147,
                "taxRate": 0,
                "discount": 0,
                "total": 40588
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10021",
    customerId: "CST-00013",
    customer: "Ava Johnson",
    platform: "POS",
    date: "2025-06-20",
    validUntil: "2025-07-20",
    statuses: ["Expired"],
    amount: 102096,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Ava Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 60",
                "sku": "CNS-3329",
                "quantity": 5,
                "unitPrice": 10259,
                "taxRate": 0,
                "discount": 0,
                "total": 51295
          },
          {
                "itemName": "Maintenance 9",
                "sku": "MNT-8608",
                "quantity": 4,
                "unitPrice": 3044,
                "taxRate": 0,
                "discount": 0,
                "total": 12176
          },
          {
                "itemName": "Service/Product 13",
                "sku": "SKU-7116",
                "quantity": 5,
                "unitPrice": 7725,
                "taxRate": 0,
                "discount": 0,
                "total": 38625
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10022",
    customerId: "CST-00035",
    customer: "Charlotte Miller",
    platform: "POS",
    date: "2025-06-08",
    validUntil: "2025-07-08",
    statuses: ["Declined"],
    amount: 271780,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Charlotte Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 73",
                "sku": "HW-3372",
                "quantity": 3,
                "unitPrice": 31996,
                "taxRate": 0,
                "discount": 0,
                "total": 95988
          },
          {
                "itemName": "Hardware 6",
                "sku": "HW-3608",
                "quantity": 4,
                "unitPrice": 43948,
                "taxRate": 0,
                "discount": 0,
                "total": 175792
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10023",
    customerId: "CST-00015",
    customer: "Elijah Jackson",
    platform: "Website",
    date: "2025-05-13",
    validUntil: "2025-06-12",
    statuses: ["Pending"],
    amount: 27968,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Elijah Jackson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 65",
                "sku": "MNT-5688",
                "quantity": 4,
                "unitPrice": 6992,
                "taxRate": 0,
                "discount": 0,
                "total": 27968
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10024",
    customerId: "CST-00034",
    customer: "Henry Garcia",
    platform: "Website",
    date: "2025-04-23",
    validUntil: "2025-05-23",
    statuses: ["Accepted"],
    amount: 86355,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Henry Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 42",
                "sku": "CNS-5102",
                "quantity": 5,
                "unitPrice": 8085,
                "taxRate": 0,
                "discount": 0,
                "total": 40425
          },
          {
                "itemName": "Consultation 46",
                "sku": "CNS-4095",
                "quantity": 5,
                "unitPrice": 9186,
                "taxRate": 0,
                "discount": 0,
                "total": 45930
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10025",
    customerId: "CST-00037",
    customer: "Lucas Garcia",
    platform: "Website",
    date: "2025-08-08",
    validUntil: "2025-09-07",
    statuses: ["Expired"],
    amount: 78422,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Lucas Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 97",
                "sku": "HW-1736",
                "quantity": 4,
                "unitPrice": 11965,
                "taxRate": 0,
                "discount": 0,
                "total": 47860
          },
          {
                "itemName": "Service/Product 64",
                "sku": "SKU-1506",
                "quantity": 4,
                "unitPrice": 3268,
                "taxRate": 0,
                "discount": 0,
                "total": 13072
          },
          {
                "itemName": "Consultation 85",
                "sku": "CNS-5975",
                "quantity": 3,
                "unitPrice": 5830,
                "taxRate": 0,
                "discount": 0,
                "total": 17490
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10026",
    customerId: "CST-00008",
    customer: "Elijah Anderson",
    platform: "wooCommerce",
    date: "2025-02-04",
    validUntil: "2025-03-06",
    statuses: ["Expired"],
    amount: 24465,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Elijah Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 98",
                "sku": "SKU-9170",
                "quantity": 3,
                "unitPrice": 8155,
                "taxRate": 0,
                "discount": 0,
                "total": 24465
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10027",
    customerId: "CST-00001",
    customer: "Isabella Martinez",
    platform: "wooCommerce",
    date: "2025-12-12",
    validUntil: "2026-01-11",
    statuses: ["Expired"],
    amount: 11972,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Isabella Martinez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 70",
                "sku": "MNT-4322",
                "quantity": 2,
                "unitPrice": 5986,
                "taxRate": 0,
                "discount": 0,
                "total": 11972
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10028",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "POS",
    date: "2025-01-26",
    validUntil: "2025-02-25",
    statuses: ["Expired"],
    amount: 121800,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 49",
                "sku": "CNS-4942",
                "quantity": 1,
                "unitPrice": 5232,
                "taxRate": 0,
                "discount": 0,
                "total": 5232
          },
          {
                "itemName": "Hardware 26",
                "sku": "HW-7688",
                "quantity": 4,
                "unitPrice": 24587,
                "taxRate": 0,
                "discount": 0,
                "total": 98348
          },
          {
                "itemName": "Maintenance 34",
                "sku": "MNT-3124",
                "quantity": 4,
                "unitPrice": 4555,
                "taxRate": 0,
                "discount": 0,
                "total": 18220
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10029",
    customerId: "CST-00010",
    customer: "Emma Miller",
    platform: "wooCommerce",
    date: "2025-06-03",
    validUntil: "2025-07-03",
    statuses: ["Pending"],
    amount: 92785,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Emma Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 95",
                "sku": "CNS-9463",
                "quantity": 5,
                "unitPrice": 7671,
                "taxRate": 0,
                "discount": 0,
                "total": 38355
          },
          {
                "itemName": "Hardware 30",
                "sku": "HW-3312",
                "quantity": 2,
                "unitPrice": 15804,
                "taxRate": 0,
                "discount": 0,
                "total": 31608
          },
          {
                "itemName": "Hardware 15",
                "sku": "HW-2724",
                "quantity": 2,
                "unitPrice": 11411,
                "taxRate": 0,
                "discount": 0,
                "total": 22822
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10030",
    customerId: "CST-00037",
    customer: "Lucas Garcia",
    platform: "Website",
    date: "2025-02-27",
    validUntil: "2025-03-29",
    statuses: ["Declined"],
    amount: 41422,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Lucas Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 13",
                "sku": "MNT-5920",
                "quantity": 3,
                "unitPrice": 5863,
                "taxRate": 0,
                "discount": 0,
                "total": 17589
          },
          {
                "itemName": "Hardware 67",
                "sku": "HW-7639",
                "quantity": 1,
                "unitPrice": 23833,
                "taxRate": 0,
                "discount": 0,
                "total": 23833
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10031",
    customerId: "CST-00017",
    customer: "Mia Thomas",
    platform: "POS",
    date: "2025-08-27",
    validUntil: "2025-09-26",
    statuses: ["Pending"],
    amount: 17964,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Mia Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 61",
                "sku": "SKU-3697",
                "quantity": 1,
                "unitPrice": 8268,
                "taxRate": 0,
                "discount": 0,
                "total": 8268
          },
          {
                "itemName": "Maintenance 55",
                "sku": "MNT-1016",
                "quantity": 1,
                "unitPrice": 4886,
                "taxRate": 0,
                "discount": 0,
                "total": 4886
          },
          {
                "itemName": "Maintenance 33",
                "sku": "MNT-5378",
                "quantity": 2,
                "unitPrice": 2405,
                "taxRate": 0,
                "discount": 0,
                "total": 4810
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10032",
    customerId: "CST-00015",
    customer: "Elijah Jackson",
    platform: "Website",
    date: "2025-02-26",
    validUntil: "2025-03-28",
    statuses: ["Declined"],
    amount: 65696,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Elijah Jackson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 49",
                "sku": "SKU-3237",
                "quantity": 2,
                "unitPrice": 19552,
                "taxRate": 0,
                "discount": 0,
                "total": 39104
          },
          {
                "itemName": "Maintenance 11",
                "sku": "MNT-9321",
                "quantity": 4,
                "unitPrice": 6648,
                "taxRate": 0,
                "discount": 0,
                "total": 26592
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10033",
    customerId: "CST-00003",
    customer: "Olivia Williams",
    platform: "POS",
    date: "2025-08-29",
    validUntil: "2025-09-28",
    statuses: ["Accepted"],
    amount: 212742,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Olivia Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 78",
                "sku": "HW-1145",
                "quantity": 3,
                "unitPrice": 30166,
                "taxRate": 0,
                "discount": 0,
                "total": 90498
          },
          {
                "itemName": "Hardware 27",
                "sku": "HW-5161",
                "quantity": 3,
                "unitPrice": 28089,
                "taxRate": 0,
                "discount": 0,
                "total": 84267
          },
          {
                "itemName": "Consultation 40",
                "sku": "CNS-3331",
                "quantity": 3,
                "unitPrice": 12659,
                "taxRate": 0,
                "discount": 0,
                "total": 37977
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10034",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "POS",
    date: "2025-04-24",
    validUntil: "2025-05-24",
    statuses: ["Expired"],
    amount: 104774,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 51",
                "sku": "SKU-6472",
                "quantity": 2,
                "unitPrice": 11472,
                "taxRate": 0,
                "discount": 0,
                "total": 22944
          },
          {
                "itemName": "Service/Product 24",
                "sku": "SKU-3117",
                "quantity": 4,
                "unitPrice": 2060,
                "taxRate": 0,
                "discount": 0,
                "total": 8240
          },
          {
                "itemName": "Hardware 67",
                "sku": "HW-2960",
                "quantity": 2,
                "unitPrice": 36795,
                "taxRate": 0,
                "discount": 0,
                "total": 73590
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10035",
    customerId: "CST-00020",
    customer: "Theodore Anderson",
    platform: "System",
    date: "2025-06-26",
    validUntil: "2025-07-26",
    statuses: ["Accepted"],
    amount: 121152,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Theodore Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 51",
                "sku": "HW-6217",
                "quantity": 2,
                "unitPrice": 21457,
                "taxRate": 0,
                "discount": 0,
                "total": 42914
          },
          {
                "itemName": "Maintenance 17",
                "sku": "MNT-9404",
                "quantity": 3,
                "unitPrice": 6561,
                "taxRate": 0,
                "discount": 0,
                "total": 19683
          },
          {
                "itemName": "Consultation 50",
                "sku": "CNS-1319",
                "quantity": 5,
                "unitPrice": 11711,
                "taxRate": 0,
                "discount": 0,
                "total": 58555
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10036",
    customerId: "CST-00010",
    customer: "Emma Miller",
    platform: "wooCommerce",
    date: "2025-03-14",
    validUntil: "2025-04-13",
    statuses: ["Accepted","Invoiced"],
    amount: 90003,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Emma Miller",
    invoice: "INV1767677528514236",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 98",
                "sku": "MNT-1213",
                "quantity": 1,
                "unitPrice": 5526,
                "taxRate": 0,
                "discount": 0,
                "total": 5526
          },
          {
                "itemName": "Maintenance 64",
                "sku": "MNT-8655",
                "quantity": 4,
                "unitPrice": 3668,
                "taxRate": 0,
                "discount": 0,
                "total": 14672
          },
          {
                "itemName": "Service/Product 21",
                "sku": "SKU-5179",
                "quantity": 5,
                "unitPrice": 13961,
                "taxRate": 0,
                "discount": 0,
                "total": 69805
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10037",
    customerId: "CST-00022",
    customer: "Noah Miller",
    platform: "wooCommerce",
    date: "2025-10-09",
    validUntil: "2025-11-08",
    statuses: ["Accepted"],
    amount: 3348,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Noah Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 10",
                "sku": "MNT-4067",
                "quantity": 1,
                "unitPrice": 3348,
                "taxRate": 0,
                "discount": 0,
                "total": 3348
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10038",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "System",
    date: "2025-08-25",
    validUntil: "2025-09-24",
    statuses: ["Accepted","Invoiced"],
    amount: 225407,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: "INV1767677528514872",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 100",
                "sku": "CNS-5842",
                "quantity": 4,
                "unitPrice": 7326,
                "taxRate": 0,
                "discount": 0,
                "total": 29304
          },
          {
                "itemName": "Consultation 46",
                "sku": "CNS-9533",
                "quantity": 1,
                "unitPrice": 6015,
                "taxRate": 0,
                "discount": 0,
                "total": 6015
          },
          {
                "itemName": "Hardware 68",
                "sku": "HW-5694",
                "quantity": 4,
                "unitPrice": 47522,
                "taxRate": 0,
                "discount": 0,
                "total": 190088
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10039",
    customerId: "CST-00037",
    customer: "Lucas Garcia",
    platform: "wooCommerce",
    date: "2025-09-13",
    validUntil: "2025-10-13",
    statuses: ["Pending"],
    amount: 47208,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Lucas Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 2",
                "sku": "MNT-5797",
                "quantity": 2,
                "unitPrice": 3459,
                "taxRate": 0,
                "discount": 0,
                "total": 6918
          },
          {
                "itemName": "Service/Product 38",
                "sku": "SKU-3695",
                "quantity": 5,
                "unitPrice": 8058,
                "taxRate": 0,
                "discount": 0,
                "total": 40290
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10040",
    customerId: "CST-00019",
    customer: "Mia Garcia",
    platform: "System",
    date: "2025-12-20",
    validUntil: "2026-01-19",
    statuses: ["Declined"],
    amount: 178882,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Mia Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 80",
                "sku": "SKU-5854",
                "quantity": 4,
                "unitPrice": 14172,
                "taxRate": 0,
                "discount": 0,
                "total": 56688
          },
          {
                "itemName": "Service/Product 83",
                "sku": "SKU-4159",
                "quantity": 4,
                "unitPrice": 18846,
                "taxRate": 0,
                "discount": 0,
                "total": 75384
          },
          {
                "itemName": "Consultation 86",
                "sku": "CNS-8154",
                "quantity": 5,
                "unitPrice": 9362,
                "taxRate": 0,
                "discount": 0,
                "total": 46810
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10041",
    customerId: "CST-00001",
    customer: "Isabella Martinez",
    platform: "Website",
    date: "2025-03-13",
    validUntil: "2025-04-12",
    statuses: ["Pending"],
    amount: 78505,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Isabella Martinez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 3",
                "sku": "SKU-4056",
                "quantity": 5,
                "unitPrice": 15701,
                "taxRate": 0,
                "discount": 0,
                "total": 78505
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10042",
    customerId: "CST-00011",
    customer: "Benjamin Smith",
    platform: "System",
    date: "2025-11-28",
    validUntil: "2025-12-28",
    statuses: ["Pending"],
    amount: 102601,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Benjamin Smith",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 64",
                "sku": "SKU-2337",
                "quantity": 1,
                "unitPrice": 6601,
                "taxRate": 0,
                "discount": 0,
                "total": 6601
          },
          {
                "itemName": "Consultation 49",
                "sku": "CNS-8031",
                "quantity": 4,
                "unitPrice": 12462,
                "taxRate": 0,
                "discount": 0,
                "total": 49848
          },
          {
                "itemName": "Hardware 42",
                "sku": "HW-3276",
                "quantity": 2,
                "unitPrice": 23076,
                "taxRate": 0,
                "discount": 0,
                "total": 46152
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10043",
    customerId: "CST-00032",
    customer: "Oliver Thomas",
    platform: "Website",
    date: "2025-01-23",
    validUntil: "2025-02-22",
    statuses: ["Accepted"],
    amount: 233278,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Oliver Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 76",
                "sku": "SKU-8434",
                "quantity": 3,
                "unitPrice": 7021,
                "taxRate": 0,
                "discount": 0,
                "total": 21063
          },
          {
                "itemName": "Hardware 63",
                "sku": "HW-2666",
                "quantity": 5,
                "unitPrice": 42443,
                "taxRate": 0,
                "discount": 0,
                "total": 212215
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10044",
    customerId: "CST-00013",
    customer: "Ava Johnson",
    platform: "Website",
    date: "2025-10-18",
    validUntil: "2025-11-17",
    statuses: ["Expired"],
    amount: 7789,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Ava Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 12",
                "sku": "CNS-5869",
                "quantity": 1,
                "unitPrice": 7789,
                "taxRate": 0,
                "discount": 0,
                "total": 7789
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10045",
    customerId: "CST-00018",
    customer: "Ava Miller",
    platform: "Website",
    date: "2025-09-29",
    validUntil: "2025-10-29",
    statuses: ["Pending"],
    amount: 244052,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Ava Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 76",
                "sku": "HW-7663",
                "quantity": 3,
                "unitPrice": 46732,
                "taxRate": 0,
                "discount": 0,
                "total": 140196
          },
          {
                "itemName": "Consultation 52",
                "sku": "CNS-4805",
                "quantity": 4,
                "unitPrice": 10132,
                "taxRate": 0,
                "discount": 0,
                "total": 40528
          },
          {
                "itemName": "Hardware 39",
                "sku": "HW-2509",
                "quantity": 2,
                "unitPrice": 31664,
                "taxRate": 0,
                "discount": 0,
                "total": 63328
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10046",
    customerId: "CST-00017",
    customer: "Mia Thomas",
    platform: "POS",
    date: "2025-05-27",
    validUntil: "2025-06-26",
    statuses: ["Expired"],
    amount: 200804,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Mia Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 99",
                "sku": "SKU-3965",
                "quantity": 2,
                "unitPrice": 8952,
                "taxRate": 0,
                "discount": 0,
                "total": 17904
          },
          {
                "itemName": "Service/Product 70",
                "sku": "SKU-2337",
                "quantity": 5,
                "unitPrice": 17550,
                "taxRate": 0,
                "discount": 0,
                "total": 87750
          },
          {
                "itemName": "Hardware 9",
                "sku": "HW-4211",
                "quantity": 2,
                "unitPrice": 47575,
                "taxRate": 0,
                "discount": 0,
                "total": 95150
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10047",
    customerId: "CST-00007",
    customer: "Lucas Martinez",
    platform: "Website",
    date: "2025-03-16",
    validUntil: "2025-04-15",
    statuses: ["Accepted"],
    amount: 42901,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Lucas Martinez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 67",
                "sku": "MNT-9444",
                "quantity": 4,
                "unitPrice": 7114,
                "taxRate": 0,
                "discount": 0,
                "total": 28456
          },
          {
                "itemName": "Hardware 82",
                "sku": "HW-5433",
                "quantity": 1,
                "unitPrice": 14445,
                "taxRate": 0,
                "discount": 0,
                "total": 14445
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10048",
    customerId: "CST-00020",
    customer: "Theodore Anderson",
    platform: "wooCommerce",
    date: "2025-11-14",
    validUntil: "2025-12-14",
    statuses: ["Expired"],
    amount: 45532,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Theodore Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 100",
                "sku": "MNT-9277",
                "quantity": 1,
                "unitPrice": 3260,
                "taxRate": 0,
                "discount": 0,
                "total": 3260
          },
          {
                "itemName": "Consultation 6",
                "sku": "CNS-7403",
                "quantity": 4,
                "unitPrice": 10568,
                "taxRate": 0,
                "discount": 0,
                "total": 42272
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10049",
    customerId: "CST-00006",
    customer: "Liam Gonzalez",
    platform: "Website",
    date: "2025-07-03",
    validUntil: "2025-08-02",
    statuses: ["Accepted"],
    amount: 2949,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Liam Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 37",
                "sku": "MNT-2698",
                "quantity": 1,
                "unitPrice": 2949,
                "taxRate": 0,
                "discount": 0,
                "total": 2949
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10050",
    customerId: "CST-00019",
    customer: "Mia Garcia",
    platform: "wooCommerce",
    date: "2025-10-02",
    validUntil: "2025-11-01",
    statuses: ["Pending"],
    amount: 11418,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Mia Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 85",
                "sku": "SKU-9436",
                "quantity": 3,
                "unitPrice": 3806,
                "taxRate": 0,
                "discount": 0,
                "total": 11418
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10051",
    customerId: "CST-00020",
    customer: "Theodore Anderson",
    platform: "System",
    date: "2025-02-13",
    validUntil: "2025-03-15",
    statuses: ["Expired"],
    amount: 19578,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Theodore Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 38",
                "sku": "MNT-9485",
                "quantity": 3,
                "unitPrice": 4253,
                "taxRate": 0,
                "discount": 0,
                "total": 12759
          },
          {
                "itemName": "Maintenance 30",
                "sku": "MNT-2698",
                "quantity": 1,
                "unitPrice": 6819,
                "taxRate": 0,
                "discount": 0,
                "total": 6819
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10052",
    customerId: "CST-00023",
    customer: "Ava Williams",
    platform: "POS",
    date: "2025-12-15",
    validUntil: "2026-01-14",
    statuses: ["Pending"],
    amount: 46299,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Ava Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 55",
                "sku": "CNS-4226",
                "quantity": 3,
                "unitPrice": 13556,
                "taxRate": 0,
                "discount": 0,
                "total": 40668
          },
          {
                "itemName": "Maintenance 70",
                "sku": "MNT-9825",
                "quantity": 1,
                "unitPrice": 5631,
                "taxRate": 0,
                "discount": 0,
                "total": 5631
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10053",
    customerId: "CST-00025",
    customer: "Mia Garcia",
    platform: "wooCommerce",
    date: "2025-08-22",
    validUntil: "2025-09-21",
    statuses: ["Expired"],
    amount: 45053,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Mia Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 37",
                "sku": "CNS-9522",
                "quantity": 2,
                "unitPrice": 5593,
                "taxRate": 0,
                "discount": 0,
                "total": 11186
          },
          {
                "itemName": "Consultation 93",
                "sku": "CNS-3733",
                "quantity": 3,
                "unitPrice": 8681,
                "taxRate": 0,
                "discount": 0,
                "total": 26043
          },
          {
                "itemName": "Maintenance 51",
                "sku": "MNT-2352",
                "quantity": 1,
                "unitPrice": 7824,
                "taxRate": 0,
                "discount": 0,
                "total": 7824
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10054",
    customerId: "CST-00016",
    customer: "Harper Jones",
    platform: "POS",
    date: "2025-12-30",
    validUntil: "2026-01-29",
    statuses: ["Accepted","Invoiced"],
    amount: 29855,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Harper Jones",
    invoice: "INV1767677528515886",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 62",
                "sku": "SKU-9335",
                "quantity": 1,
                "unitPrice": 12975,
                "taxRate": 0,
                "discount": 0,
                "total": 12975
          },
          {
                "itemName": "Consultation 94",
                "sku": "CNS-5538",
                "quantity": 2,
                "unitPrice": 8440,
                "taxRate": 0,
                "discount": 0,
                "total": 16880
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10055",
    customerId: "CST-00023",
    customer: "Ava Williams",
    platform: "POS",
    date: "2025-06-27",
    validUntil: "2025-07-27",
    statuses: ["Accepted"],
    amount: 193442,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Ava Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 64",
                "sku": "HW-2860",
                "quantity": 3,
                "unitPrice": 42452,
                "taxRate": 0,
                "discount": 0,
                "total": 127356
          },
          {
                "itemName": "Consultation 55",
                "sku": "CNS-8399",
                "quantity": 5,
                "unitPrice": 10626,
                "taxRate": 0,
                "discount": 0,
                "total": 53130
          },
          {
                "itemName": "Service/Product 7",
                "sku": "SKU-3346",
                "quantity": 2,
                "unitPrice": 6478,
                "taxRate": 0,
                "discount": 0,
                "total": 12956
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10056",
    customerId: "CST-00039",
    customer: "Henry Johnson",
    platform: "POS",
    date: "2025-09-24",
    validUntil: "2025-10-24",
    statuses: ["Pending"],
    amount: 121326,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Henry Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 77",
                "sku": "HW-3244",
                "quantity": 2,
                "unitPrice": 43269,
                "taxRate": 0,
                "discount": 0,
                "total": 86538
          },
          {
                "itemName": "Maintenance 34",
                "sku": "MNT-9807",
                "quantity": 4,
                "unitPrice": 3993,
                "taxRate": 0,
                "discount": 0,
                "total": 15972
          },
          {
                "itemName": "Maintenance 23",
                "sku": "MNT-4223",
                "quantity": 3,
                "unitPrice": 6272,
                "taxRate": 0,
                "discount": 0,
                "total": 18816
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10057",
    customerId: "CST-00040",
    customer: "Evelyn Taylor",
    platform: "wooCommerce",
    date: "2025-07-22",
    validUntil: "2025-08-21",
    statuses: ["Pending"],
    amount: 151500,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Evelyn Taylor",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 6",
                "sku": "CNS-2324",
                "quantity": 3,
                "unitPrice": 9285,
                "taxRate": 0,
                "discount": 0,
                "total": 27855
          },
          {
                "itemName": "Hardware 68",
                "sku": "HW-9399",
                "quantity": 3,
                "unitPrice": 39873,
                "taxRate": 0,
                "discount": 0,
                "total": 119619
          },
          {
                "itemName": "Maintenance 7",
                "sku": "MNT-1593",
                "quantity": 1,
                "unitPrice": 4026,
                "taxRate": 0,
                "discount": 0,
                "total": 4026
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10058",
    customerId: "CST-00026",
    customer: "Theodore Williams",
    platform: "wooCommerce",
    date: "2025-01-24",
    validUntil: "2025-02-23",
    statuses: ["Expired"],
    amount: 9796,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Theodore Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 29",
                "sku": "SKU-1202",
                "quantity": 4,
                "unitPrice": 2449,
                "taxRate": 0,
                "discount": 0,
                "total": 9796
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10059",
    customerId: "CST-00004",
    customer: "Charlotte Miller",
    platform: "wooCommerce",
    date: "2025-11-01",
    validUntil: "2025-12-01",
    statuses: ["Accepted"],
    amount: 67809,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Charlotte Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 22",
                "sku": "SKU-8813",
                "quantity": 3,
                "unitPrice": 12826,
                "taxRate": 0,
                "discount": 0,
                "total": 38478
          },
          {
                "itemName": "Service/Product 92",
                "sku": "SKU-1648",
                "quantity": 5,
                "unitPrice": 4041,
                "taxRate": 0,
                "discount": 0,
                "total": 20205
          },
          {
                "itemName": "Maintenance 81",
                "sku": "MNT-1749",
                "quantity": 3,
                "unitPrice": 3042,
                "taxRate": 0,
                "discount": 0,
                "total": 9126
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10060",
    customerId: "CST-00034",
    customer: "Henry Garcia",
    platform: "POS",
    date: "2025-09-23",
    validUntil: "2025-10-23",
    statuses: ["Declined"],
    amount: 38125,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Henry Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 80",
                "sku": "CNS-2710",
                "quantity": 2,
                "unitPrice": 11754,
                "taxRate": 0,
                "discount": 0,
                "total": 23508
          },
          {
                "itemName": "Service/Product 57",
                "sku": "SKU-4166",
                "quantity": 1,
                "unitPrice": 14617,
                "taxRate": 0,
                "discount": 0,
                "total": 14617
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10061",
    customerId: "CST-00020",
    customer: "Theodore Anderson",
    platform: "Website",
    date: "2025-12-26",
    validUntil: "2026-01-25",
    statuses: ["Declined"],
    amount: 193331,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Theodore Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 37",
                "sku": "SKU-7166",
                "quantity": 1,
                "unitPrice": 7907,
                "taxRate": 0,
                "discount": 0,
                "total": 7907
          },
          {
                "itemName": "Hardware 58",
                "sku": "HW-3852",
                "quantity": 4,
                "unitPrice": 45076,
                "taxRate": 0,
                "discount": 0,
                "total": 180304
          },
          {
                "itemName": "Maintenance 67",
                "sku": "MNT-1696",
                "quantity": 2,
                "unitPrice": 2560,
                "taxRate": 0,
                "discount": 0,
                "total": 5120
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10062",
    customerId: "CST-00006",
    customer: "Liam Gonzalez",
    platform: "wooCommerce",
    date: "2025-10-19",
    validUntil: "2025-11-18",
    statuses: ["Expired"],
    amount: 47070,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Liam Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 42",
                "sku": "SKU-3140",
                "quantity": 3,
                "unitPrice": 15690,
                "taxRate": 0,
                "discount": 0,
                "total": 47070
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10063",
    customerId: "CST-00026",
    customer: "Theodore Williams",
    platform: "wooCommerce",
    date: "2025-07-17",
    validUntil: "2025-08-16",
    statuses: ["Accepted"],
    amount: 84549,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Theodore Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 63",
                "sku": "HW-1106",
                "quantity": 3,
                "unitPrice": 22903,
                "taxRate": 0,
                "discount": 0,
                "total": 68709
          },
          {
                "itemName": "Service/Product 82",
                "sku": "SKU-2872",
                "quantity": 4,
                "unitPrice": 3960,
                "taxRate": 0,
                "discount": 0,
                "total": 15840
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10064",
    customerId: "CST-00015",
    customer: "Elijah Jackson",
    platform: "POS",
    date: "2025-06-25",
    validUntil: "2025-07-25",
    statuses: ["Declined"],
    amount: 73532,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Elijah Jackson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 8",
                "sku": "SKU-6811",
                "quantity": 5,
                "unitPrice": 9232,
                "taxRate": 0,
                "discount": 0,
                "total": 46160
          },
          {
                "itemName": "Consultation 70",
                "sku": "CNS-9502",
                "quantity": 2,
                "unitPrice": 7241,
                "taxRate": 0,
                "discount": 0,
                "total": 14482
          },
          {
                "itemName": "Service/Product 60",
                "sku": "SKU-9081",
                "quantity": 2,
                "unitPrice": 6445,
                "taxRate": 0,
                "discount": 0,
                "total": 12890
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10065",
    customerId: "CST-00026",
    customer: "Theodore Williams",
    platform: "POS",
    date: "2025-08-24",
    validUntil: "2025-09-23",
    statuses: ["Expired"],
    amount: 95150,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Theodore Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 64",
                "sku": "MNT-8035",
                "quantity": 3,
                "unitPrice": 3821,
                "taxRate": 0,
                "discount": 0,
                "total": 11463
          },
          {
                "itemName": "Hardware 57",
                "sku": "HW-9980",
                "quantity": 3,
                "unitPrice": 20857,
                "taxRate": 0,
                "discount": 0,
                "total": 62571
          },
          {
                "itemName": "Service/Product 92",
                "sku": "SKU-6849",
                "quantity": 4,
                "unitPrice": 5279,
                "taxRate": 0,
                "discount": 0,
                "total": 21116
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10066",
    customerId: "CST-00023",
    customer: "Ava Williams",
    platform: "System",
    date: "2025-07-06",
    validUntil: "2025-08-05",
    statuses: ["Expired"],
    amount: 61918,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Ava Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 56",
                "sku": "CNS-8149",
                "quantity": 3,
                "unitPrice": 5687,
                "taxRate": 0,
                "discount": 0,
                "total": 17061
          },
          {
                "itemName": "Consultation 81",
                "sku": "CNS-9261",
                "quantity": 2,
                "unitPrice": 12401,
                "taxRate": 0,
                "discount": 0,
                "total": 24802
          },
          {
                "itemName": "Consultation 89",
                "sku": "CNS-9999",
                "quantity": 3,
                "unitPrice": 6685,
                "taxRate": 0,
                "discount": 0,
                "total": 20055
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10067",
    customerId: "CST-00002",
    customer: "Henry Gonzalez",
    platform: "System",
    date: "2025-03-06",
    validUntil: "2025-04-05",
    statuses: ["Accepted","Invoiced"],
    amount: 189432,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Henry Gonzalez",
    invoice: "INV1767677528515754",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 31",
                "sku": "HW-4820",
                "quantity": 3,
                "unitPrice": 38589,
                "taxRate": 0,
                "discount": 0,
                "total": 115767
          },
          {
                "itemName": "Consultation 26",
                "sku": "CNS-4063",
                "quantity": 5,
                "unitPrice": 14733,
                "taxRate": 0,
                "discount": 0,
                "total": 73665
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10068",
    customerId: "CST-00010",
    customer: "Emma Miller",
    platform: "Website",
    date: "2025-02-15",
    validUntil: "2025-03-17",
    statuses: ["Accepted","Invoiced"],
    amount: 6558,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Emma Miller",
    invoice: "INV1767677528515952",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 47",
                "sku": "MNT-2830",
                "quantity": 3,
                "unitPrice": 2186,
                "taxRate": 0,
                "discount": 0,
                "total": 6558
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10069",
    customerId: "CST-00004",
    customer: "Charlotte Miller",
    platform: "wooCommerce",
    date: "2025-06-08",
    validUntil: "2025-07-08",
    statuses: ["Accepted"],
    amount: 27110,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Charlotte Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 37",
                "sku": "CNS-5050",
                "quantity": 2,
                "unitPrice": 13555,
                "taxRate": 0,
                "discount": 0,
                "total": 27110
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10070",
    customerId: "CST-00035",
    customer: "Charlotte Miller",
    platform: "wooCommerce",
    date: "2025-02-13",
    validUntil: "2025-03-15",
    statuses: ["Pending"],
    amount: 52085,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Charlotte Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 1",
                "sku": "SKU-9798",
                "quantity": 5,
                "unitPrice": 4182,
                "taxRate": 0,
                "discount": 0,
                "total": 20910
          },
          {
                "itemName": "Consultation 95",
                "sku": "CNS-8997",
                "quantity": 5,
                "unitPrice": 6235,
                "taxRate": 0,
                "discount": 0,
                "total": 31175
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10071",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "System",
    date: "2025-05-10",
    validUntil: "2025-06-09",
    statuses: ["Accepted","Invoiced"],
    amount: 140304,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: "INV1767677528515872",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 68",
                "sku": "HW-7858",
                "quantity": 4,
                "unitPrice": 30809,
                "taxRate": 0,
                "discount": 0,
                "total": 123236
          },
          {
                "itemName": "Hardware 17",
                "sku": "HW-2110",
                "quantity": 1,
                "unitPrice": 17068,
                "taxRate": 0,
                "discount": 0,
                "total": 17068
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10072",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "POS",
    date: "2025-02-02",
    validUntil: "2025-03-04",
    statuses: ["Declined"],
    amount: 74332,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 65",
                "sku": "MNT-1302",
                "quantity": 5,
                "unitPrice": 5545,
                "taxRate": 0,
                "discount": 0,
                "total": 27725
          },
          {
                "itemName": "Hardware 63",
                "sku": "HW-6751",
                "quantity": 1,
                "unitPrice": 46607,
                "taxRate": 0,
                "discount": 0,
                "total": 46607
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10073",
    customerId: "CST-00026",
    customer: "Theodore Williams",
    platform: "POS",
    date: "2025-06-01",
    validUntil: "2025-07-01",
    statuses: ["Accepted","Invoiced"],
    amount: 297359,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Theodore Williams",
    invoice: "INV1767677528515674",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 73",
                "sku": "CNS-7210",
                "quantity": 5,
                "unitPrice": 12484,
                "taxRate": 0,
                "discount": 0,
                "total": 62420
          },
          {
                "itemName": "Consultation 43",
                "sku": "CNS-6159",
                "quantity": 3,
                "unitPrice": 13553,
                "taxRate": 0,
                "discount": 0,
                "total": 40659
          },
          {
                "itemName": "Hardware 44",
                "sku": "HW-5417",
                "quantity": 4,
                "unitPrice": 48570,
                "taxRate": 0,
                "discount": 0,
                "total": 194280
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10074",
    customerId: "CST-00018",
    customer: "Ava Miller",
    platform: "Website",
    date: "2025-05-03",
    validUntil: "2025-06-02",
    statuses: ["Expired"],
    amount: 16090,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Ava Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 92",
                "sku": "MNT-5485",
                "quantity": 5,
                "unitPrice": 3218,
                "taxRate": 0,
                "discount": 0,
                "total": 16090
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10075",
    customerId: "CST-00013",
    customer: "Ava Johnson",
    platform: "System",
    date: "2025-12-25",
    validUntil: "2026-01-24",
    statuses: ["Declined"],
    amount: 32338,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Ava Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 66",
                "sku": "CNS-6210",
                "quantity": 3,
                "unitPrice": 5176,
                "taxRate": 0,
                "discount": 0,
                "total": 15528
          },
          {
                "itemName": "Consultation 74",
                "sku": "CNS-2046",
                "quantity": 2,
                "unitPrice": 8405,
                "taxRate": 0,
                "discount": 0,
                "total": 16810
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10076",
    customerId: "CST-00027",
    customer: "Henry Brown",
    platform: "wooCommerce",
    date: "2025-04-22",
    validUntil: "2025-05-22",
    statuses: ["Pending"],
    amount: 111677,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Henry Brown",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 29",
                "sku": "SKU-2656",
                "quantity": 2,
                "unitPrice": 8714,
                "taxRate": 0,
                "discount": 0,
                "total": 17428
          },
          {
                "itemName": "Service/Product 62",
                "sku": "SKU-5490",
                "quantity": 2,
                "unitPrice": 13712,
                "taxRate": 0,
                "discount": 0,
                "total": 27424
          },
          {
                "itemName": "Hardware 30",
                "sku": "HW-2077",
                "quantity": 3,
                "unitPrice": 22275,
                "taxRate": 0,
                "discount": 0,
                "total": 66825
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10077",
    customerId: "CST-00029",
    customer: "Noah Moore",
    platform: "Website",
    date: "2025-10-10",
    validUntil: "2025-11-09",
    statuses: ["Expired"],
    amount: 215226,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Noah Moore",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 23",
                "sku": "HW-2936",
                "quantity": 3,
                "unitPrice": 25327,
                "taxRate": 0,
                "discount": 0,
                "total": 75981
          },
          {
                "itemName": "Hardware 68",
                "sku": "HW-9635",
                "quantity": 3,
                "unitPrice": 46415,
                "taxRate": 0,
                "discount": 0,
                "total": 139245
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10078",
    customerId: "CST-00029",
    customer: "Noah Moore",
    platform: "wooCommerce",
    date: "2025-10-12",
    validUntil: "2025-11-11",
    statuses: ["Pending"],
    amount: 37098,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Noah Moore",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 54",
                "sku": "SKU-4807",
                "quantity": 3,
                "unitPrice": 12366,
                "taxRate": 0,
                "discount": 0,
                "total": 37098
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10079",
    customerId: "CST-00014",
    customer: "Oliver Anderson",
    platform: "Website",
    date: "2025-02-14",
    validUntil: "2025-03-16",
    statuses: ["Expired"],
    amount: 29809,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Oliver Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 4",
                "sku": "CNS-2181",
                "quantity": 3,
                "unitPrice": 7359,
                "taxRate": 0,
                "discount": 0,
                "total": 22077
          },
          {
                "itemName": "Maintenance 74",
                "sku": "MNT-3294",
                "quantity": 2,
                "unitPrice": 3866,
                "taxRate": 0,
                "discount": 0,
                "total": 7732
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10080",
    customerId: "CST-00017",
    customer: "Mia Thomas",
    platform: "System",
    date: "2025-04-11",
    validUntil: "2025-05-11",
    statuses: ["Accepted"],
    amount: 41192,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Mia Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 51",
                "sku": "MNT-6934",
                "quantity": 4,
                "unitPrice": 3888,
                "taxRate": 0,
                "discount": 0,
                "total": 15552
          },
          {
                "itemName": "Service/Product 29",
                "sku": "SKU-4700",
                "quantity": 1,
                "unitPrice": 13307,
                "taxRate": 0,
                "discount": 0,
                "total": 13307
          },
          {
                "itemName": "Maintenance 67",
                "sku": "MNT-5646",
                "quantity": 3,
                "unitPrice": 4111,
                "taxRate": 0,
                "discount": 0,
                "total": 12333
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10081",
    customerId: "CST-00003",
    customer: "Olivia Williams",
    platform: "System",
    date: "2025-02-17",
    validUntil: "2025-03-19",
    statuses: ["Pending"],
    amount: 59692,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Olivia Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 57",
                "sku": "SKU-1419",
                "quantity": 4,
                "unitPrice": 7880,
                "taxRate": 0,
                "discount": 0,
                "total": 31520
          },
          {
                "itemName": "Maintenance 94",
                "sku": "MNT-3952",
                "quantity": 4,
                "unitPrice": 7043,
                "taxRate": 0,
                "discount": 0,
                "total": 28172
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10082",
    customerId: "CST-00022",
    customer: "Noah Miller",
    platform: "POS",
    date: "2025-11-29",
    validUntil: "2025-12-29",
    statuses: ["Expired"],
    amount: 74590,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Noah Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 57",
                "sku": "CNS-9477",
                "quantity": 5,
                "unitPrice": 14918,
                "taxRate": 0,
                "discount": 0,
                "total": 74590
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10083",
    customerId: "CST-00008",
    customer: "Elijah Anderson",
    platform: "Website",
    date: "2025-02-13",
    validUntil: "2025-03-15",
    statuses: ["Expired"],
    amount: 105206,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Elijah Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 5",
                "sku": "HW-7763",
                "quantity": 2,
                "unitPrice": 26919,
                "taxRate": 0,
                "discount": 0,
                "total": 53838
          },
          {
                "itemName": "Consultation 64",
                "sku": "CNS-3456",
                "quantity": 4,
                "unitPrice": 12842,
                "taxRate": 0,
                "discount": 0,
                "total": 51368
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10084",
    customerId: "CST-00007",
    customer: "Lucas Martinez",
    platform: "wooCommerce",
    date: "2025-09-19",
    validUntil: "2025-10-19",
    statuses: ["Accepted"],
    amount: 88948,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Lucas Martinez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 73",
                "sku": "MNT-3943",
                "quantity": 4,
                "unitPrice": 7242,
                "taxRate": 0,
                "discount": 0,
                "total": 28968
          },
          {
                "itemName": "Maintenance 60",
                "sku": "MNT-4395",
                "quantity": 3,
                "unitPrice": 6730,
                "taxRate": 0,
                "discount": 0,
                "total": 20190
          },
          {
                "itemName": "Maintenance 7",
                "sku": "MNT-7334",
                "quantity": 5,
                "unitPrice": 7958,
                "taxRate": 0,
                "discount": 0,
                "total": 39790
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10085",
    customerId: "CST-00025",
    customer: "Mia Garcia",
    platform: "System",
    date: "2025-07-10",
    validUntil: "2025-08-09",
    statuses: ["Expired"],
    amount: 406284,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Mia Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 62",
                "sku": "HW-9062",
                "quantity": 3,
                "unitPrice": 49268,
                "taxRate": 0,
                "discount": 0,
                "total": 147804
          },
          {
                "itemName": "Consultation 97",
                "sku": "CNS-3633",
                "quantity": 4,
                "unitPrice": 8825,
                "taxRate": 0,
                "discount": 0,
                "total": 35300
          },
          {
                "itemName": "Hardware 13",
                "sku": "HW-7117",
                "quantity": 5,
                "unitPrice": 44636,
                "taxRate": 0,
                "discount": 0,
                "total": 223180
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10086",
    customerId: "CST-00037",
    customer: "Lucas Garcia",
    platform: "System",
    date: "2025-03-01",
    validUntil: "2025-03-31",
    statuses: ["Accepted","Invoiced"],
    amount: 9876,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Lucas Garcia",
    invoice: "INV1767677528515665",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 70",
                "sku": "MNT-9520",
                "quantity": 2,
                "unitPrice": 4938,
                "taxRate": 0,
                "discount": 0,
                "total": 9876
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10087",
    customerId: "CST-00022",
    customer: "Noah Miller",
    platform: "System",
    date: "2025-03-05",
    validUntil: "2025-04-04",
    statuses: ["Pending"],
    amount: 347388,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Noah Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 87",
                "sku": "HW-1366",
                "quantity": 5,
                "unitPrice": 36928,
                "taxRate": 0,
                "discount": 0,
                "total": 184640
          },
          {
                "itemName": "Hardware 92",
                "sku": "HW-5685",
                "quantity": 4,
                "unitPrice": 40687,
                "taxRate": 0,
                "discount": 0,
                "total": 162748
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10088",
    customerId: "CST-00034",
    customer: "Henry Garcia",
    platform: "Website",
    date: "2025-05-30",
    validUntil: "2025-06-29",
    statuses: ["Accepted","Invoiced"],
    amount: 93999,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Henry Garcia",
    invoice: "INV1767677528515277",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 4",
                "sku": "HW-7288",
                "quantity": 2,
                "unitPrice": 18153,
                "taxRate": 0,
                "discount": 0,
                "total": 36306
          },
          {
                "itemName": "Service/Product 64",
                "sku": "SKU-5185",
                "quantity": 2,
                "unitPrice": 7110,
                "taxRate": 0,
                "discount": 0,
                "total": 14220
          },
          {
                "itemName": "Consultation 60",
                "sku": "CNS-8311",
                "quantity": 3,
                "unitPrice": 14491,
                "taxRate": 0,
                "discount": 0,
                "total": 43473
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10089",
    customerId: "CST-00003",
    customer: "Olivia Williams",
    platform: "System",
    date: "2025-06-30",
    validUntil: "2025-07-30",
    statuses: ["Expired"],
    amount: 10032,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Olivia Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 26",
                "sku": "SKU-3721",
                "quantity": 4,
                "unitPrice": 2508,
                "taxRate": 0,
                "discount": 0,
                "total": 10032
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10090",
    customerId: "CST-00003",
    customer: "Olivia Williams",
    platform: "POS",
    date: "2025-11-09",
    validUntil: "2025-12-09",
    statuses: ["Pending"],
    amount: 82366,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Olivia Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 99",
                "sku": "HW-9923",
                "quantity": 1,
                "unitPrice": 23732,
                "taxRate": 0,
                "discount": 0,
                "total": 23732
          },
          {
                "itemName": "Maintenance 10",
                "sku": "MNT-9574",
                "quantity": 3,
                "unitPrice": 3563,
                "taxRate": 0,
                "discount": 0,
                "total": 10689
          },
          {
                "itemName": "Consultation 69",
                "sku": "CNS-1760",
                "quantity": 5,
                "unitPrice": 9589,
                "taxRate": 0,
                "discount": 0,
                "total": 47945
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10091",
    customerId: "CST-00032",
    customer: "Oliver Thomas",
    platform: "POS",
    date: "2025-05-27",
    validUntil: "2025-06-26",
    statuses: ["Expired"],
    amount: 18129,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Oliver Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 3",
                "sku": "MNT-1818",
                "quantity": 3,
                "unitPrice": 6043,
                "taxRate": 0,
                "discount": 0,
                "total": 18129
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10092",
    customerId: "CST-00035",
    customer: "Charlotte Miller",
    platform: "wooCommerce",
    date: "2025-07-20",
    validUntil: "2025-08-19",
    statuses: ["Accepted"],
    amount: 108984,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Charlotte Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 81",
                "sku": "MNT-3839",
                "quantity": 1,
                "unitPrice": 4726,
                "taxRate": 0,
                "discount": 0,
                "total": 4726
          },
          {
                "itemName": "Maintenance 52",
                "sku": "MNT-5488",
                "quantity": 4,
                "unitPrice": 4481,
                "taxRate": 0,
                "discount": 0,
                "total": 17924
          },
          {
                "itemName": "Hardware 2",
                "sku": "HW-3176",
                "quantity": 3,
                "unitPrice": 28778,
                "taxRate": 0,
                "discount": 0,
                "total": 86334
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10093",
    customerId: "CST-00002",
    customer: "Henry Gonzalez",
    platform: "wooCommerce",
    date: "2025-03-22",
    validUntil: "2025-04-21",
    statuses: ["Pending"],
    amount: 113718,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Henry Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 70",
                "sku": "HW-8811",
                "quantity": 1,
                "unitPrice": 26103,
                "taxRate": 0,
                "discount": 0,
                "total": 26103
          },
          {
                "itemName": "Consultation 76",
                "sku": "CNS-5631",
                "quantity": 3,
                "unitPrice": 6369,
                "taxRate": 0,
                "discount": 0,
                "total": 19107
          },
          {
                "itemName": "Service/Product 23",
                "sku": "SKU-2081",
                "quantity": 4,
                "unitPrice": 17127,
                "taxRate": 0,
                "discount": 0,
                "total": 68508
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10094",
    customerId: "CST-00012",
    customer: "Liam Rodriguez",
    platform: "Website",
    date: "2025-10-19",
    validUntil: "2025-11-18",
    statuses: ["Accepted"],
    amount: 57575,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Liam Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 41",
                "sku": "CNS-8891",
                "quantity": 1,
                "unitPrice": 10468,
                "taxRate": 0,
                "discount": 0,
                "total": 10468
          },
          {
                "itemName": "Hardware 49",
                "sku": "HW-6202",
                "quantity": 1,
                "unitPrice": 47107,
                "taxRate": 0,
                "discount": 0,
                "total": 47107
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10095",
    customerId: "CST-00036",
    customer: "Lucas Wilson",
    platform: "wooCommerce",
    date: "2025-11-10",
    validUntil: "2025-12-10",
    statuses: ["Pending"],
    amount: 24691,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Lucas Wilson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 93",
                "sku": "CNS-3819",
                "quantity": 1,
                "unitPrice": 7550,
                "taxRate": 0,
                "discount": 0,
                "total": 7550
          },
          {
                "itemName": "Consultation 11",
                "sku": "CNS-7367",
                "quantity": 1,
                "unitPrice": 9565,
                "taxRate": 0,
                "discount": 0,
                "total": 9565
          },
          {
                "itemName": "Maintenance 32",
                "sku": "MNT-1449",
                "quantity": 1,
                "unitPrice": 7576,
                "taxRate": 0,
                "discount": 0,
                "total": 7576
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10096",
    customerId: "CST-00017",
    customer: "Mia Thomas",
    platform: "System",
    date: "2025-02-12",
    validUntil: "2025-03-14",
    statuses: ["Pending"],
    amount: 13790,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Mia Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 81",
                "sku": "CNS-3063",
                "quantity": 2,
                "unitPrice": 6895,
                "taxRate": 0,
                "discount": 0,
                "total": 13790
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10097",
    customerId: "CST-00011",
    customer: "Benjamin Smith",
    platform: "Website",
    date: "2025-11-29",
    validUntil: "2025-12-29",
    statuses: ["Declined"],
    amount: 111865,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Benjamin Smith",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 26",
                "sku": "CNS-6780",
                "quantity": 3,
                "unitPrice": 8687,
                "taxRate": 0,
                "discount": 0,
                "total": 26061
          },
          {
                "itemName": "Service/Product 25",
                "sku": "SKU-5803",
                "quantity": 3,
                "unitPrice": 9228,
                "taxRate": 0,
                "discount": 0,
                "total": 27684
          },
          {
                "itemName": "Service/Product 63",
                "sku": "SKU-7095",
                "quantity": 5,
                "unitPrice": 11624,
                "taxRate": 0,
                "discount": 0,
                "total": 58120
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10098",
    customerId: "CST-00026",
    customer: "Theodore Williams",
    platform: "POS",
    date: "2025-08-31",
    validUntil: "2025-09-30",
    statuses: ["Accepted","Invoiced"],
    amount: 11320,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Theodore Williams",
    invoice: "INV1767677528515724",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 41",
                "sku": "SKU-6713",
                "quantity": 1,
                "unitPrice": 11320,
                "taxRate": 0,
                "discount": 0,
                "total": 11320
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10099",
    customerId: "CST-00003",
    customer: "Olivia Williams",
    platform: "POS",
    date: "2025-08-16",
    validUntil: "2025-09-15",
    statuses: ["Pending"],
    amount: 29106,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Olivia Williams",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 93",
                "sku": "MNT-3708",
                "quantity": 1,
                "unitPrice": 5415,
                "taxRate": 0,
                "discount": 0,
                "total": 5415
          },
          {
                "itemName": "Maintenance 82",
                "sku": "MNT-9874",
                "quantity": 3,
                "unitPrice": 7897,
                "taxRate": 0,
                "discount": 0,
                "total": 23691
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10100",
    customerId: "CST-00020",
    customer: "Theodore Anderson",
    platform: "POS",
    date: "2025-07-15",
    validUntil: "2025-08-14",
    statuses: ["Declined"],
    amount: 30385,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Theodore Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 65",
                "sku": "CNS-7863",
                "quantity": 5,
                "unitPrice": 6077,
                "taxRate": 0,
                "discount": 0,
                "total": 30385
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10101",
    customerId: "CST-00006",
    customer: "Liam Gonzalez",
    platform: "Website",
    date: "2025-07-05",
    validUntil: "2025-08-04",
    statuses: ["Expired"],
    amount: 90382,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Liam Gonzalez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 9",
                "sku": "HW-1198",
                "quantity": 2,
                "unitPrice": 33958,
                "taxRate": 0,
                "discount": 0,
                "total": 67916
          },
          {
                "itemName": "Maintenance 55",
                "sku": "MNT-4731",
                "quantity": 2,
                "unitPrice": 6556,
                "taxRate": 0,
                "discount": 0,
                "total": 13112
          },
          {
                "itemName": "Maintenance 8",
                "sku": "MNT-6654",
                "quantity": 2,
                "unitPrice": 4677,
                "taxRate": 0,
                "discount": 0,
                "total": 9354
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10102",
    customerId: "CST-00023",
    customer: "Ava Williams",
    platform: "POS",
    date: "2025-08-06",
    validUntil: "2025-09-05",
    statuses: ["Accepted","Invoiced"],
    amount: 65870,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Ava Williams",
    invoice: "INV1767677528515673",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 63",
                "sku": "MNT-8964",
                "quantity": 2,
                "unitPrice": 2790,
                "taxRate": 0,
                "discount": 0,
                "total": 5580
          },
          {
                "itemName": "Service/Product 74",
                "sku": "SKU-1505",
                "quantity": 5,
                "unitPrice": 5187,
                "taxRate": 0,
                "discount": 0,
                "total": 25935
          },
          {
                "itemName": "Maintenance 61",
                "sku": "MNT-2231",
                "quantity": 5,
                "unitPrice": 6871,
                "taxRate": 0,
                "discount": 0,
                "total": 34355
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10103",
    customerId: "CST-00021",
    customer: "Noah Brown",
    platform: "System",
    date: "2025-03-01",
    validUntil: "2025-03-31",
    statuses: ["Pending"],
    amount: 63190,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Noah Brown",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 94",
                "sku": "CNS-2657",
                "quantity": 3,
                "unitPrice": 7133,
                "taxRate": 0,
                "discount": 0,
                "total": 21399
          },
          {
                "itemName": "Hardware 41",
                "sku": "HW-9472",
                "quantity": 1,
                "unitPrice": 41791,
                "taxRate": 0,
                "discount": 0,
                "total": 41791
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10104",
    customerId: "CST-00005",
    customer: "William Rodriguez",
    platform: "Website",
    date: "2025-01-12",
    validUntil: "2025-02-11",
    statuses: ["Declined"],
    amount: 13962,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for William Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Service/Product 79",
                "sku": "SKU-1660",
                "quantity": 1,
                "unitPrice": 13962,
                "taxRate": 0,
                "discount": 0,
                "total": 13962
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10105",
    customerId: "CST-00040",
    customer: "Evelyn Taylor",
    platform: "wooCommerce",
    date: "2025-06-29",
    validUntil: "2025-07-29",
    statuses: ["Expired"],
    amount: 63850,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Evelyn Taylor",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 60",
                "sku": "CNS-6216",
                "quantity": 5,
                "unitPrice": 12770,
                "taxRate": 0,
                "discount": 0,
                "total": 63850
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10106",
    customerId: "CST-00010",
    customer: "Emma Miller",
    platform: "System",
    date: "2025-10-05",
    validUntil: "2025-11-04",
    statuses: ["Accepted"],
    amount: 86635,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Emma Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 60",
                "sku": "CNS-2639",
                "quantity": 5,
                "unitPrice": 5005,
                "taxRate": 0,
                "discount": 0,
                "total": 25025
          },
          {
                "itemName": "Consultation 20",
                "sku": "CNS-3933",
                "quantity": 5,
                "unitPrice": 12322,
                "taxRate": 0,
                "discount": 0,
                "total": 61610
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10107",
    customerId: "CST-00017",
    customer: "Mia Thomas",
    platform: "POS",
    date: "2025-11-25",
    validUntil: "2025-12-25",
    statuses: ["Expired"],
    amount: 103244,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Mia Thomas",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 48",
                "sku": "CNS-3445",
                "quantity": 5,
                "unitPrice": 13843,
                "taxRate": 0,
                "discount": 0,
                "total": 69215
          },
          {
                "itemName": "Consultation 84",
                "sku": "CNS-7800",
                "quantity": 2,
                "unitPrice": 9642,
                "taxRate": 0,
                "discount": 0,
                "total": 19284
          },
          {
                "itemName": "Consultation 84",
                "sku": "CNS-9568",
                "quantity": 1,
                "unitPrice": 14745,
                "taxRate": 0,
                "discount": 0,
                "total": 14745
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10108",
    customerId: "CST-00011",
    customer: "Benjamin Smith",
    platform: "POS",
    date: "2025-11-26",
    validUntil: "2025-12-26",
    statuses: ["Declined"],
    amount: 89212,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Benjamin Smith",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 7",
                "sku": "CNS-7418",
                "quantity": 4,
                "unitPrice": 10171,
                "taxRate": 0,
                "discount": 0,
                "total": 40684
          },
          {
                "itemName": "Hardware 93",
                "sku": "HW-2307",
                "quantity": 3,
                "unitPrice": 16176,
                "taxRate": 0,
                "discount": 0,
                "total": 48528
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10109",
    customerId: "CST-00010",
    customer: "Emma Miller",
    platform: "Website",
    date: "2025-09-01",
    validUntil: "2025-10-01",
    statuses: ["Expired"],
    amount: 47787,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Emma Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 54",
                "sku": "CNS-3963",
                "quantity": 1,
                "unitPrice": 14783,
                "taxRate": 0,
                "discount": 0,
                "total": 14783
          },
          {
                "itemName": "Maintenance 17",
                "sku": "MNT-4198",
                "quantity": 3,
                "unitPrice": 2033,
                "taxRate": 0,
                "discount": 0,
                "total": 6099
          },
          {
                "itemName": "Consultation 1",
                "sku": "CNS-7480",
                "quantity": 5,
                "unitPrice": 5381,
                "taxRate": 0,
                "discount": 0,
                "total": 26905
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10110",
    customerId: "CST-00008",
    customer: "Elijah Anderson",
    platform: "POS",
    date: "2025-08-26",
    validUntil: "2025-09-25",
    statuses: ["Accepted","Invoiced"],
    amount: 199090,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Elijah Anderson",
    invoice: "INV1767677528515676",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 12",
                "sku": "HW-6018",
                "quantity": 1,
                "unitPrice": 34332,
                "taxRate": 0,
                "discount": 0,
                "total": 34332
          },
          {
                "itemName": "Hardware 24",
                "sku": "HW-7681",
                "quantity": 5,
                "unitPrice": 29516,
                "taxRate": 0,
                "discount": 0,
                "total": 147580
          },
          {
                "itemName": "Service/Product 7",
                "sku": "SKU-5131",
                "quantity": 1,
                "unitPrice": 17178,
                "taxRate": 0,
                "discount": 0,
                "total": 17178
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10111",
    customerId: "CST-00028",
    customer: "Amelia Johnson",
    platform: "Website",
    date: "2025-06-04",
    validUntil: "2025-07-04",
    statuses: ["Accepted"],
    amount: 11220,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Amelia Johnson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 44",
                "sku": "MNT-9529",
                "quantity": 3,
                "unitPrice": 3740,
                "taxRate": 0,
                "discount": 0,
                "total": 11220
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10112",
    customerId: "CST-00020",
    customer: "Theodore Anderson",
    platform: "POS",
    date: "2025-10-12",
    validUntil: "2025-11-11",
    statuses: ["Expired"],
    amount: 48408,
    currency: "BDT",
    salesPerson: "Michael Brown",
    createdBy: "System",
    note: "Generated quotation for Theodore Anderson",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 55",
                "sku": "MNT-4082",
                "quantity": 2,
                "unitPrice": 3766,
                "taxRate": 0,
                "discount": 0,
                "total": 7532
          },
          {
                "itemName": "Hardware 8",
                "sku": "HW-4024",
                "quantity": 4,
                "unitPrice": 10219,
                "taxRate": 0,
                "discount": 0,
                "total": 40876
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10113",
    customerId: "CST-00012",
    customer: "Liam Rodriguez",
    platform: "Website",
    date: "2025-12-13",
    validUntil: "2026-01-12",
    statuses: ["Pending"],
    amount: 30175,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Liam Rodriguez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 35",
                "sku": "HW-5568",
                "quantity": 1,
                "unitPrice": 30175,
                "taxRate": 0,
                "discount": 0,
                "total": 30175
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10114",
    customerId: "CST-00014",
    customer: "Oliver Anderson",
    platform: "wooCommerce",
    date: "2025-01-07",
    validUntil: "2025-02-06",
    statuses: ["Accepted","Invoiced"],
    amount: 11989,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Oliver Anderson",
    invoice: "INV1767677528515594",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 57",
                "sku": "MNT-1025",
                "quantity": 3,
                "unitPrice": 2331,
                "taxRate": 0,
                "discount": 0,
                "total": 6993
          },
          {
                "itemName": "Maintenance 83",
                "sku": "MNT-9357",
                "quantity": 2,
                "unitPrice": 2498,
                "taxRate": 0,
                "discount": 0,
                "total": 4996
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10115",
    customerId: "CST-00011",
    customer: "Benjamin Smith",
    platform: "System",
    date: "2026-01-01",
    validUntil: "2026-01-31",
    statuses: ["Accepted","Invoiced"],
    amount: 137004,
    currency: "BDT",
    salesPerson: "Jessica Taylor",
    createdBy: "System",
    note: "Generated quotation for Benjamin Smith",
    invoice: "INV1767677528515851",
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 80",
                "sku": "HW-4264",
                "quantity": 2,
                "unitPrice": 41446,
                "taxRate": 0,
                "discount": 0,
                "total": 82892
          },
          {
                "itemName": "Consultation 99",
                "sku": "CNS-2875",
                "quantity": 4,
                "unitPrice": 13528,
                "taxRate": 0,
                "discount": 0,
                "total": 54112
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10116",
    customerId: "CST-00027",
    customer: "Henry Brown",
    platform: "Website",
    date: "2025-06-16",
    validUntil: "2025-07-16",
    statuses: ["Accepted"],
    amount: 34838,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Henry Brown",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 99",
                "sku": "MNT-1266",
                "quantity": 4,
                "unitPrice": 3495,
                "taxRate": 0,
                "discount": 0,
                "total": 13980
          },
          {
                "itemName": "Service/Product 46",
                "sku": "SKU-1566",
                "quantity": 2,
                "unitPrice": 10429,
                "taxRate": 0,
                "discount": 0,
                "total": 20858
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10117",
    customerId: "CST-00040",
    customer: "Evelyn Taylor",
    platform: "System",
    date: "2025-10-20",
    validUntil: "2025-11-19",
    statuses: ["Accepted"],
    amount: 445466,
    currency: "BDT",
    salesPerson: "Sarah Wilson",
    createdBy: "System",
    note: "Generated quotation for Evelyn Taylor",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 82",
                "sku": "HW-1603",
                "quantity": 4,
                "unitPrice": 24429,
                "taxRate": 0,
                "discount": 0,
                "total": 97716
          },
          {
                "itemName": "Hardware 65",
                "sku": "HW-4226",
                "quantity": 4,
                "unitPrice": 39575,
                "taxRate": 0,
                "discount": 0,
                "total": 158300
          },
          {
                "itemName": "Hardware 83",
                "sku": "HW-4465",
                "quantity": 5,
                "unitPrice": 37890,
                "taxRate": 0,
                "discount": 0,
                "total": 189450
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10118",
    customerId: "CST-00001",
    customer: "Isabella Martinez",
    platform: "POS",
    date: "2025-01-13",
    validUntil: "2025-02-12",
    statuses: ["Pending"],
    amount: 180541,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Isabella Martinez",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Consultation 39",
                "sku": "CNS-7903",
                "quantity": 3,
                "unitPrice": 5633,
                "taxRate": 0,
                "discount": 0,
                "total": 16899
          },
          {
                "itemName": "Consultation 21",
                "sku": "CNS-5148",
                "quantity": 3,
                "unitPrice": 11159,
                "taxRate": 0,
                "discount": 0,
                "total": 33477
          },
          {
                "itemName": "Hardware 72",
                "sku": "HW-5914",
                "quantity": 5,
                "unitPrice": 26033,
                "taxRate": 0,
                "discount": 0,
                "total": 130165
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10119",
    customerId: "CST-00019",
    customer: "Mia Garcia",
    platform: "wooCommerce",
    date: "2025-01-10",
    validUntil: "2025-02-09",
    statuses: ["Pending"],
    amount: 106536,
    currency: "BDT",
    salesPerson: "Emily Davis",
    createdBy: "System",
    note: "Generated quotation for Mia Garcia",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Hardware 7",
                "sku": "HW-6629",
                "quantity": 4,
                "unitPrice": 10857,
                "taxRate": 0,
                "discount": 0,
                "total": 43428
          },
          {
                "itemName": "Service/Product 26",
                "sku": "SKU-8020",
                "quantity": 1,
                "unitPrice": 15579,
                "taxRate": 0,
                "discount": 0,
                "total": 15579
          },
          {
                "itemName": "Service/Product 78",
                "sku": "SKU-1997",
                "quantity": 3,
                "unitPrice": 15843,
                "taxRate": 0,
                "discount": 0,
                "total": 47529
          }
    ],
    attachments: [],
  },
  {
    id: "QUO-10120",
    customerId: "CST-00022",
    customer: "Noah Miller",
    platform: "System",
    date: "2025-03-09",
    validUntil: "2025-04-08",
    statuses: ["Pending"],
    amount: 45114,
    currency: "BDT",
    salesPerson: "David Miller",
    createdBy: "System",
    note: "Generated quotation for Noah Miller",
    invoice: null,
    get customerDetails() {
      return findCustomerById(this.customerId);
    },
    purchaseList: [
          {
                "itemName": "Maintenance 25",
                "sku": "MNT-7521",
                "quantity": 2,
                "unitPrice": 4809,
                "taxRate": 0,
                "discount": 0,
                "total": 9618
          },
          {
                "itemName": "Service/Product 98",
                "sku": "SKU-4847",
                "quantity": 3,
                "unitPrice": 11832,
                "taxRate": 0,
                "discount": 0,
                "total": 35496
          }
    ],
    attachments: [],
  },
];
