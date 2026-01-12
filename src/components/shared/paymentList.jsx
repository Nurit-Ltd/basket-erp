"use client";

import { useState } from "react";
import { initialPayments } from "@/data/initial-payments-data";

import {
  BankIcon,
  CalendarIcon,
  CreateNewPlusIcon,
  ShowLink,
} from "@/components/shared/svg";
import { Button } from "@/components/ui/button";

import Link from "next/link";
import ReceivePaymentModal from "./receivePaymentModal";
import ModalBase from "./modalBase";

export default function PaymentList({ itemBgColor = "bg-neutral-200" }) {
  const [payments, setPayments] = useState(initialPayments);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSavePayment = (paymentData) => {
    const newPayment = {
      id: String(payments.length + 1),
      payment_id: paymentData.paymentId,
      customer_name: "Ahsan Habib",
      customer_id: "CST5566221145",
      invoice_number: "INV55112233...54",
      amount: parseFloat(paymentData.amount),
      date: paymentData.date,
      deposit_to: paymentData.depositTo,
      reference: paymentData.reference,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setPayments([newPayment, ...payments]);
    setIsModalOpen(false);
  };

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
          <div
            key={payment.id}
            className={`rounded-sm ${itemBgColor} px-4 py-4`}
          >
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="group flex items-center gap-1">
                    <Button
                      variant="primaryLink"
                      icon={<ShowLink className="size-4" />}
                    >
                      {payment.payment_id}
                    </Button>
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
        variant="primaryOutline"
        icon={<CreateNewPlusIcon className="size-4" />}
        iconPosition="left"
        onClick={() => setIsModalOpen(true)}
        className="mt-2"
      >
        Receive Payment
      </Button>

      <ModalBase
        from="bottom"
        alignX="center"
        alignY="center"
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        maxWidth="max-w-xl"
      >
        {({ close }) => (
          <ReceivePaymentModal onClose={close} onSave={onSavePayment} />
        )}
      </ModalBase>
    </div>
  );
}
