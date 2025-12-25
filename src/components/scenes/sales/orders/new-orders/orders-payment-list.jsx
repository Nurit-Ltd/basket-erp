import {
  BankIcon,
  CalendarIcon,
  CreateNewPlusIcon,
  ShowLink,
} from "@/components/shared/svg";
import { Button } from "@/components/ui/button";

import Link from "next/link";

export default function OrdersPaymentList({ payments, onReceivePayment }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    return `$ ${amount}`;
  };

  return (
    <div className="">
      <div className="space-y-1">
        {payments.map((payment) => (
          <div key={payment.id} className="rounded-sm bg-neutral-200 px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="group flex items-center gap-1">
                    <Link
                      href="#"
                      className="group-hover:text-purple-1000 text-sm font-semibold text-purple-700 duration-500"
                    >
                      <span className="relative">
                        {payment.payment_id}
                        <span className="group-hover:bg-purple-1000 absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                      </span>
                    </Link>

                    <ShowLink className="group-hover:text-purple-1000 h-4 w-4 cursor-pointer text-purple-700 duration-500" />
                  </div>

                  <div className="text-neutral-700">
                    Reference : {payment.reference}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1">
                    <CalendarIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span className="text-neutral-1100">
                      {formatDate(payment.date)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <BankIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span className="text-neutral-1100">
                      {payment.deposit_to}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-neutral-1100 font-archivo text-xl font-semibold">
                {formatAmount(payment.amount)}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Button
        onClick={onReceivePayment}
        className="mt-2 inline-flex items-center gap-1 rounded-sm border border-purple-600 px-3 py-2 font-semibold text-purple-700 transition-colors hover:bg-purple-100"
      >
        <span>
          <CreateNewPlusIcon className="h-4 w-4 text-purple-700" />
        </span>
        <span className="relative">
          Receive Payment
          <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
        </span>
      </Button>
    </div>
  );
}
